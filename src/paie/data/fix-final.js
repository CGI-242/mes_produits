#!/usr/bin/env node
const fs = require('fs');
const https = require('https');
const path = require('path');

const JSON_PATH = path.join(__dirname, 'organismes-france.json');

function sleep(ms) { return new Promise(r => setTimeout(r, ms)); }

function fetchJSON(url) {
  return new Promise((resolve, reject) => {
    https.get(url, { headers: { 'User-Agent': 'Mozilla/5.0' } }, (res) => {
      let d = '';
      res.on('data', c => d += c);
      res.on('end', () => { try { resolve(JSON.parse(d)); } catch(e) { reject(e); } });
    }).on('error', reject);
  });
}

async function search(q) {
  try {
    const r = await fetchJSON(`https://recherche-entreprises.api.gouv.fr/search?q=${encodeURIComponent(q)}&page=1&per_page=5`);
    return r.results || [];
  } catch(e) { return []; }
}

function find(arr, field, val) { return arr.findIndex(e => e[field] === val); }

async function main() {
  const data = JSON.parse(fs.readFileSync(JSON_PATH, 'utf-8'));
  const cc = data.caisse_conges;
  const ass = data.assurance;
  const mut = data.mutuelle;

  console.log('=== Corrections finales ===');

  // Caisse 36 (Guadeloupe) = même organisme que 35 (Martinique) = Antilles+Guyane
  let idx = find(cc, 'code_institution', '36');
  if (idx >= 0 && !cc[idx].siret) {
    const idx35 = find(cc, 'code_institution', '35');
    if (idx35 >= 0 && cc[idx35].siret) {
      cc[idx].siret = cc[idx35].siret;
      console.log(`  Caisse 36 = même entité que 35: ${cc[idx].siret}`);
    }
  }

  // Recherches CIBTP spécifiques
  const caissesFixes = [
    { code: '16', terms: ['caisse conges intemperies bourgogne franche comte', 'CIBTP bourgogne franche comte'] },
    { code: '22', terms: ['caisse conges intemperies normandie BTP', 'CIBTP caisse normandie'] },
    { code: '24', terms: ['caisse conges intemperies pays de la loire BTP', 'CIBTP pays de la loire'] },
    { code: '28', terms: ['caisse nationale cooperatives BTP CNC', 'CNC BTP cooperatives'] },
    { code: '30', terms: ['caisse conges intemperies picardie', 'CIBTP picardie champagne ardenne'] },
    { code: '32', terms: ['caisse conges intemperies bretagne BTP', 'CIBTP bretagne'] },
    { code: '38', terms: ['conges BTP mayotte', 'conges intemperies mayotte'] },
  ];

  for (const c of caissesFixes) {
    idx = find(cc, 'code_institution', c.code);
    if (idx < 0 || cc[idx].siret) continue;

    for (const t of c.terms) {
      console.log(`  Caisse ${c.code}: "${t}"...`);
      const results = await search(t);
      await sleep(350);

      for (const r of results) {
        const name = (r.nom_complet || '').toLowerCase();
        if ((name.includes('cong') || name.includes('intemperies') || name.includes('cibtp') ||
             name.includes('cooperat') || name.includes('cnc')) &&
            r.siren !== '811521368') {
          const siret = r.siege?.siret || '';
          if (siret) {
            cc[idx].siret = siret;
            console.log(`  ✓ ${r.nom_complet} → ${siret}`);
            break;
          }
        }
      }
      if (cc[idx].siret) break;
    }
    if (!cc[idx].siret) console.log(`  ✗ Pas trouvé`);
  }

  // Assurances manquantes - recherches spécifiques par SIREN connu
  const assFixes = [
    // APRIL - la holding/SA d'assurance
    { code: 'AAPRL1', terms: ['APRIL SA lyon'] },
    // NATIXIS ASSURANCES
    { code: 'ANATI1', terms: ['NATIXIS ASSURANCES SA paris'] },
    // AXA France Prévoyance = AXA France Vie (même entité juridique pour l'activité prévoyance)
    // Groupama GAN - les sous-entités
    { code: 'AGRPV2', terms: ['groupama grand est assurance'] },
    // Pro BTP Prévoyance
    { code: 'APBTP2', terms: ['pro btp prevoyance'] },
    // LOURMEL
    { code: 'ALOUR2', terms: ['lourmel prevoyance mutuelle'] },
    // EOVI MCD
    { code: 'AEOVI1', terms: ['EOVI MCD mutuelle'] },
  ];

  for (const a of assFixes) {
    idx = find(ass, 'code_institution', a.code);
    if (idx < 0 || ass[idx].siret) continue;

    for (const t of a.terms) {
      console.log(`  Assurance ${a.code}: "${t}"...`);
      const results = await search(t);
      await sleep(350);

      for (const r of results) {
        const name = (r.nom_complet || '').toLowerCase();
        const searchLower = t.toLowerCase();
        const words = searchLower.split(/\s+/).filter(w => w.length > 2);
        const match = words.filter(w => name.includes(w)).length;

        if (match >= 2 && !name.includes('cse ') && !name.includes('comite') &&
            !name.includes('amicale') && !name.includes('syndicat')) {
          const siret = r.siege?.siret || '';
          if (siret) {
            ass[idx].siret = siret;
            console.log(`  ✓ ${r.nom_complet} → ${siret}`);
            break;
          }
        }
      }
      if (ass[idx].siret) break;
    }
  }

  // Mutuelles restantes
  const mutFixes = [
    { raison: 'MUTUELLE MILTIS', terms: ['mutuelle miltis'] },
    { raison: 'MACIF MUTUALITE', terms: ['macif mutualite societe'] },
    { raison: 'MUTUELLE AUDIENS', terms: ['audiens prevoyance mutuelle'] },
    { raison: 'MUTUELLE DU GROUPE SOCIETE GENERALE', terms: ['mutuelle BNP societe generale bancaire'] },
    { raison: 'MNSPF - MUTUELLE NATIONALE DES SAPEURS POMPIERS DE FRANCE', terms: ['MNSPF sapeurs pompiers france'] },
    { raison: 'PRO BTP SANTE', terms: ['GIE PRO BTP sante'] },
  ];

  for (const m of mutFixes) {
    idx = find(mut, 'raison_sociale', m.raison);
    if (idx < 0 || mut[idx].siret) continue;

    for (const t of m.terms) {
      console.log(`  Mutuelle "${m.raison}": "${t}"...`);
      const results = await search(t);
      await sleep(350);

      for (const r of results) {
        const name = (r.nom_complet || '').toLowerCase();
        if (name.includes('syndicat') || name.includes('credit') || name.includes('s.m.a.b.t.p')) continue;

        const words = t.toLowerCase().split(/\s+/).filter(w => w.length > 2);
        const match = words.filter(w => name.includes(w)).length;

        if (match >= 2) {
          const siret = r.siege?.siret || '';
          if (siret) {
            mut[idx].siret = siret;
            console.log(`  ✓ ${r.nom_complet} → ${siret}`);
            break;
          }
        }
      }
      if (mut[idx].siret) break;
    }
  }

  // Save
  fs.writeFileSync(JSON_PATH, JSON.stringify(data, null, 2) + '\n');
  console.log('\nFichier sauvegardé.');

  // Stats
  console.log('\n=== Stats finales ===');
  let totalAll = 0, siretAll = 0;
  for (const [key, section] of Object.entries(data)) {
    if (!Array.isArray(section)) continue;
    const t = section.length;
    const s = section.filter(e => e.siret && e.siret.length >= 9).length;
    totalAll += t; siretAll += s;
    console.log(`  ${key}: ${s}/${t} (${t > 0 ? Math.round(100*s/t) : 0}%)`);
  }
  console.log(`\n  TOTAL: ${siretAll}/${totalAll} avec SIRET (${Math.round(100*siretAll/totalAll)}%)`);
}

main().catch(console.error);
