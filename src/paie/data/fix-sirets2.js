#!/usr/bin/env node
/**
 * Corrections finales des faux positifs restants
 */

const fs = require('fs');
const https = require('https');
const path = require('path');

const JSON_PATH = path.join(__dirname, 'organismes-france.json');

function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

function fetchJSON(url) {
  return new Promise((resolve, reject) => {
    https.get(url, { headers: { 'User-Agent': 'Mozilla/5.0' } }, (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => {
        try { resolve(JSON.parse(data)); }
        catch (e) { reject(new Error(`Parse error`)); }
      });
    }).on('error', reject);
  });
}

async function searchFirst(query) {
  const encoded = encodeURIComponent(query);
  const url = `https://recherche-entreprises.api.gouv.fr/search?q=${encoded}&page=1&per_page=3`;
  try {
    const result = await fetchJSON(url);
    return result.results || [];
  } catch (e) { return []; }
}

function findByField(arr, field, value) {
  return arr.findIndex(e => e[field] === value);
}

async function main() {
  const data = JSON.parse(fs.readFileSync(JSON_PATH, 'utf-8'));

  // ==== Corrections faux positifs restants ====
  console.log('=== Corrections faux positifs ===');

  const cc = data.caisse_conges;
  const mut = data.mutuelle;
  const ass = data.assurance;

  // Caisse congés: CARCI-BTP (centre d'appels) utilisé pour des caisses régionales - vider
  for (const code of ['10', '12', '18', '20']) {
    const idx = findByField(cc, 'code_institution', code);
    if (idx >= 0 && cc[idx].siret === '81152136800019') {
      cc[idx].siret = '';
      console.log(`  Caisse ${code}: CARCI-BTP vidé`);
    }
  }

  // Caisse congés: CNC → SMABTP (faux)
  const cncIdx = findByField(cc, 'code_institution', '28');
  if (cncIdx >= 0 && cc[cncIdx].siret === '77568476402155') {
    cc[cncIdx].siret = '';
    console.log('  CNC: SMABTP faux positif vidé');
  }

  // Mutuelles: encore des faux positifs
  // MACIF MUTUALITE → SYNDICAT CGT (faux, encore)
  let idx = findByField(mut, 'raison_sociale', 'MACIF MUTUALITE');
  if (idx >= 0 && mut[idx].siret === '79907414100018') {
    mut[idx].siret = '';
    console.log('  MACIF MUTUALITE: syndicat CGT vidé');
  }
  // MUTUELLE EUROPE → CREDIT MUTUEL NORD EUROPE (faux)
  idx = findByField(mut, 'raison_sociale', 'MUTUELLE EUROPE');
  if (idx >= 0 && mut[idx].siret === '32034226400027') {
    mut[idx].siret = '';
    console.log('  MUTUELLE EUROPE: crédit mutuel vidé');
  }
  // MUTUELLE DE LA MARTINIQUE → CREDIT AGRICOLE (faux)
  idx = findByField(mut, 'raison_sociale', 'MUTUELLE DE LA MARTINIQUE');
  if (idx >= 0 && mut[idx].siret === '31397638300346') {
    mut[idx].siret = '';
    console.log('  MUTUELLE DE LA MARTINIQUE: crédit agricole vidé');
  }
  // MUTUELLE DU GROUPE SOCIETE GENERALE → SMABTP (faux)
  idx = findByField(mut, 'raison_sociale', 'MUTUELLE DU GROUPE SOCIETE GENERALE');
  if (idx >= 0 && mut[idx].siret === '77568476402155') {
    mut[idx].siret = '';
    console.log('  MUTUELLE SOCIETE GENERALE: SMABTP vidé');
  }
  // MUTUELLE AUDIENS → pas trouvée précédemment, laisser vide

  // Assurances: faux positifs
  // NATIXIS ASSURANCES → CSE (comité social) - faux
  idx = findByField(ass, 'code_institution', 'ANATI1');
  if (idx >= 0 && ass[idx].siret === '92148457200018') {
    ass[idx].siret = '';
    console.log('  NATIXIS ASSURANCES: CSE vidé');
  }
  // SMABTP → SMAVIE BTP (entité différente)
  idx = findByField(ass, 'code_institution', 'ASMAB1');
  if (idx >= 0 && ass[idx].siret === '77568477201184') {
    ass[idx].siret = '';
    console.log('  SMABTP assurance: SMAVIE BTP vidé');
  }
  // APRIL → APRIL MON ASSURANCE (filiale)
  idx = findByField(ass, 'code_institution', 'AAPRL1');
  if (idx >= 0 && ass[idx].siret === '35037925103609') {
    ass[idx].siret = '';
    console.log('  APRIL: filiale vidée');
  }
  // AVIVA VIE → ABEILLE VIE (c'est la même société renommée, OK on garde)

  // ==== Recherches ciblées complémentaires ====
  console.log('\n=== Recherches ciblées ===');

  // SMABTP (société d'assurance directe)
  let results = await searchFirst('SMABTP societe mutuelle assurance batiment travaux publics');
  await sleep(300);
  for (const r of results) {
    const name = (r.nom_complet || '').toUpperCase();
    if (name.includes('S.M.A.B.T.P') || name.includes('SMABTP')) {
      if (!name.includes('SMAVIE') && !name.includes('VIE')) {
        const siret = r.siege?.siret || '';
        if (siret) {
          idx = findByField(ass, 'code_institution', 'ASMAB1');
          if (idx >= 0) { ass[idx].siret = siret; console.log(`  SMABTP: ${siret}`); }
          break;
        }
      }
    }
  }

  // APRIL (la maison mère assurance)
  results = await searchFirst('APRIL technologies');
  await sleep(300);
  for (const r of results) {
    if ((r.nom_complet || '').toUpperCase().includes('APRIL')) {
      const siret = r.siege?.siret || '';
      if (siret && r.siren === '350379251') {
        idx = findByField(ass, 'code_institution', 'AAPRL1');
        if (idx >= 0) { ass[idx].siret = siret; console.log(`  APRIL: ${siret}`); }
        break;
      }
    }
  }

  // AG2R LA MONDIALE (l'entité assurance)
  results = await searchFirst('AG2R LA MONDIALE');
  await sleep(300);
  for (const r of results) {
    const name = (r.nom_complet || '').toUpperCase();
    if (name.includes('AG2R') && name.includes('MONDIALE') && !name.includes('CASH') && !name.includes('AMICALE')) {
      const siret = r.siege?.siret || '';
      if (siret) {
        idx = findByField(ass, 'code_institution', 'AAG2R1');
        if (idx >= 0) { ass[idx].siret = siret; console.log(`  AG2R LA MONDIALE: ${siret}`); }
        break;
      }
    }
  }

  // NATIXIS ASSURANCES
  results = await searchFirst('NATIXIS ASSURANCES SA');
  await sleep(300);
  for (const r of results) {
    const name = (r.nom_complet || '').toUpperCase();
    if (name.includes('NATIXIS') && name.includes('ASSURANCE')) {
      if (!name.includes('CSE') && !name.includes('COMITE')) {
        const siret = r.siege?.siret || '';
        if (siret) {
          idx = findByField(ass, 'code_institution', 'ANATI1');
          if (idx >= 0) { ass[idx].siret = siret; console.log(`  NATIXIS ASSURANCES: ${siret}`); }
          break;
        }
      }
    }
  }

  // Swiss Life Assurance et Patrimoine
  results = await searchFirst('swisslife assurance patrimoine');
  await sleep(300);
  for (const r of results) {
    const name = (r.nom_complet || '').toUpperCase();
    if (name.includes('SWISS') && name.includes('ASSURANCE')) {
      const siret = r.siege?.siret || '';
      if (siret) {
        idx = findByField(ass, 'code_institution', 'ASWLF1');
        if (idx >= 0) { ass[idx].siret = siret; console.log(`  SWISS LIFE ASSURANCE: ${siret}`); }
        break;
      }
    }
  }

  // Swiss Life Prévoyance et Santé
  results = await searchFirst('swiss life prevoyance sante');
  await sleep(300);
  for (const r of results) {
    const name = (r.nom_complet || '').toUpperCase();
    if (name.includes('SWISS') && name.includes('PREVOYANCE')) {
      const siret = r.siege?.siret || '';
      if (siret) {
        idx = findByField(ass, 'code_institution', 'ASWLF2');
        if (idx >= 0) { ass[idx].siret = siret; console.log(`  SWISS LIFE PREVOYANCE: ${siret}`); }
        break;
      }
    }
  }

  // Caisse congés: recherches spécifiques
  const ccSearches = [
    { code: '10', term: 'conges intemperies BTP centre ouest' },
    { code: '12', term: 'conges intemperies BTP rhone alpes' },
    { code: '14', term: 'conges intemperies BTP nord' },
    { code: '16', term: 'conges intemperies BTP bourgogne' },
    { code: '18', term: 'conges intemperies BTP centre' },
    { code: '20', term: 'conges intemperies BTP sud ouest' },
    { code: '22', term: 'conges intemperies BTP normandie' },
    { code: '24', term: 'conges intemperies BTP pays loire' },
    { code: '28', term: 'CNC caisse nationale cooperatives BTP' },
    { code: '30', term: 'conges intemperies BTP picardie' },
    { code: '32', term: 'conges intemperies BTP bretagne' },
    { code: '36', term: 'conges BTP guadeloupe' },
    { code: '38', term: 'conges BTP mayotte' },
  ];

  for (const s of ccSearches) {
    const cidx = findByField(cc, 'code_institution', s.code);
    if (cidx < 0 || cc[cidx].siret) continue;

    console.log(`  Caisse ${s.code}: "${s.term}"...`);
    results = await searchFirst(s.term);
    await sleep(300);

    for (const r of results) {
      const name = (r.nom_complet || '').toLowerCase();
      if (name.includes('cong') || name.includes('intemperies') || name.includes('cibtp') ||
          name.includes('caisse nationale') || name.includes('cooperat')) {
        // Exclude CARCI-BTP (centre d'appels)
        if (r.siren === '811521368') continue;
        const siret = r.siege?.siret || '';
        if (siret) {
          cc[cidx].siret = siret;
          console.log(`  ✓ ${r.nom_complet} → ${siret}`);
          break;
        }
      }
    }
  }

  // Mutuelles recherches ciblées
  const mutSearches = [
    { raison: 'MACIF MUTUALITE', term: 'macif mutualite siren' },
    { raison: 'MUTUELLE DU GROUPE SOCIETE GENERALE', term: 'mutuelle groupe societe generale' },
    { raison: 'MUTUELLE DE LA MARTINIQUE', term: 'mutuelle de la martinique fort de france' },
    { raison: 'MUTUELLE EUROPE', term: 'mutuelle europe strasbourg' },
    { raison: 'MUTUELLE AUDIENS', term: 'audiens mutuelle sante' },
    { raison: 'MGC - MUTUELLE GENERALE DES CHEMINOTS', term: 'MGC cheminots mutuelle' },
    { raison: 'MSA MUTUELLE (MUTUELLE SANTE AGRICOLE)', term: 'mutuelle sante agricole MSA' },
    { raison: 'MIF - MUTUELLE INTERPROFESSIONNELLE DE FRANCE', term: 'MIF mutuelle interprofessionnelle france' },
    { raison: 'PRO BTP SANTE', term: 'pro BTP sante prevoyance' },
  ];

  for (const s of mutSearches) {
    idx = findByField(mut, 'raison_sociale', s.raison);
    if (idx < 0 || mut[idx].siret) continue;

    console.log(`  Mutuelle "${s.raison}": "${s.term}"...`);
    results = await searchFirst(s.term);
    await sleep(300);

    if (results.length > 0) {
      // For these, we'll just check first result more carefully
      for (const r of results) {
        const name = (r.nom_complet || '').toLowerCase();
        const searchLower = s.raison.toLowerCase().replace(/\(.*?\)/g, '').replace(/\s+-\s+/g, ' ');
        const words = searchLower.split(/\s+/).filter(w => w.length > 3);
        const matchCount = words.filter(w => name.includes(w)).length;

        // Skip clearly wrong matches
        if (name.includes('syndicat') || name.includes('credit agricole') ||
            name.includes('credit mutuel') || name.includes('s.m.a.b.t.p')) continue;

        if (matchCount >= 2) {
          const siret = r.siege?.siret || '';
          if (siret) {
            mut[idx].siret = siret;
            console.log(`  ✓ ${r.nom_complet} → ${siret}`);
            break;
          }
        }
      }
    }
  }

  // Save
  console.log('\n=== Sauvegarde ===');
  fs.writeFileSync(JSON_PATH, JSON.stringify(data, null, 2) + '\n');
  console.log('Fichier sauvegardé.');

  // Stats finales
  console.log('\n=== Stats finales ===');
  for (const key of Object.keys(data)) {
    const section = data[key];
    if (!Array.isArray(section)) continue;
    const total = section.length;
    const withSiret = section.filter(e => e.siret && e.siret.length >= 9).length;
    const empty = total - withSiret;
    console.log(`  ${key}: ${withSiret}/${total} avec SIRET (${Math.round(100*withSiret/total)}%) — ${empty} manquants`);
  }
}

main().catch(console.error);
