#!/usr/bin/env node
/**
 * Script de correction des faux positifs et recherches complémentaires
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
        catch (e) { reject(new Error(`Parse error: ${data.substring(0, 200)}`)); }
      });
    }).on('error', reject);
  });
}

async function searchEnterprise(query) {
  const encoded = encodeURIComponent(query);
  const url = `https://recherche-entreprises.api.gouv.fr/search?q=${encoded}&page=1&per_page=5`;
  try {
    const result = await fetchJSON(url);
    return result.results || [];
  } catch (e) {
    console.error(`  Erreur API pour "${query}": ${e.message}`);
    return [];
  }
}

function findEntry(section, field, value) {
  return section.findIndex(e => e[field] === value);
}

function setSiret(section, field, value, siret, label) {
  const idx = findEntry(section, field, value);
  if (idx >= 0) {
    section[idx].siret = siret;
    console.log(`  ✓ ${label || value}: ${siret}`);
  } else {
    console.log(`  ✗ Non trouvé: ${value}`);
  }
}

async function main() {
  console.log('Chargement du fichier...');
  const data = JSON.parse(fs.readFileSync(JSON_PATH, 'utf-8'));

  // ==== CORRECTIONS DES FAUX POSITIFS ====
  console.log('\n=== Corrections des faux positifs ===');

  // Prevoyance
  const prev = data.prevoyance;
  // CGPCE - trouvé mauvaise correspondance (EURL CONSULT GESTI)
  setSiret(prev, 'code_institution', 'P0915', '', 'CGPCE - faux positif vidé');
  // GNP - trouvé mauvaise correspondance
  setSiret(prev, 'code_institution', 'P0005', '', 'GNP - faux positif vidé');
  // MUTEX PREVOYANCE (P0946) - CENTRAL MUTEX PREVOYANCE est correct
  // On garde

  // Assurance
  const ass = data.assurance;
  // CNP ASSURANCES RETRAITE → AMICALE DES RETRAITES (faux)
  setSiret(ass, 'code_institution', 'ACNPA3', '', 'CNP ASSURANCES RETRAITE - faux positif vidé');
  // ACM VIE / ACM IARD → même ACM (44053655500012) - pourrait être correct mais vérifier
  // ALLIANZ PREVOYANCE → APAGA (association prévoyance agents Allianz, pas l'assureur)
  setSiret(ass, 'code_institution', 'AALLI4', '', 'ALLIANZ PREVOYANCE - faux positif vidé');
  // APRIL → PARFUMERIE ATHENAIS (complètement faux)
  setSiret(ass, 'code_institution', 'AAPRL1', '', 'APRIL - faux positif vidé');
  // AXA FRANCE PREVOYANCE → GIE AXA FRANCE (pas l'entité prévoyance)
  setSiret(ass, 'code_institution', 'AAXAF4', '', 'AXA FRANCE PREVOYANCE - faux positif vidé');
  // GROUPAMA GAN IARD → GROUPAMA SUPPORTS ET SERVICES (mauvais)
  setSiret(ass, 'code_institution', 'AGRPV2', '', 'GROUPAMA GAN IARD - faux positif vidé');
  // GROUPAMA GAN PREVOYANCE → GROUPAMA GAN VIE (même SIRET que VIE, pas spécifique)
  setSiret(ass, 'code_institution', 'AGRPV4', '', 'GROUPAMA GAN PREVOYANCE - faux positif vidé');
  // AG2R LA MONDIALE → AG2R LA MONDIALE CASH (entité de trésorerie, pas l'assureur)
  setSiret(ass, 'code_institution', 'AAG2R1', '', 'AG2R LA MONDIALE Assurance - faux positif vidé');
  // AG2R RETRAITE → AMICALE DES RETRAITES (faux)
  setSiret(ass, 'code_institution', 'AAG2R3', '', 'AG2R RETRAITE - faux positif vidé');
  // LOURMEL PREVOYANCE → CAISSE EPARGNE BRETAGNE (faux)
  setSiret(ass, 'code_institution', 'ALOUR2', '', 'LOURMEL PREVOYANCE - faux positif vidé');
  // EOVI MCD → COMITE D'ENTREPRISE (faux)
  setSiret(ass, 'code_institution', 'AEOVI1', '', 'EOVI MCD - faux positif vidé');
  // NATIXIS ASSURANCES → CSE NATIXIS (faux)
  setSiret(ass, 'code_institution', 'ANATI1', '', 'NATIXIS ASSURANCES - faux positif vidé');
  // SMABTP → GALIAN-SMABTP (pas SMABTP directement)
  setSiret(ass, 'code_institution', 'ASMAB1', '', 'SMABTP - faux positif vidé');
  // MACIF PREVOYANCE et MACIF SANTE → trouvé MACIF SANTE PREVOYANCE (OK, même entité)
  // MATMUT PREVOYANCE → MATMUT SANTE PREVOYANCE (OK, même entité)
  // MUTEX PREVOYANCE → CENTRAL MUTEX PREVOYANCE (assez correct)

  // Mutuelle
  const mut = data.mutuelle;
  // MACIF MUTUALITE → SYNDICAT CGT (complètement faux)
  setSiret(mut, 'raison_sociale', 'MACIF MUTUALITE', '', 'MACIF MUTUALITE - faux positif vidé');
  // MUTUELLE EUROPE → CREDIT MUTUEL NORD EUROPE (faux)
  setSiret(mut, 'raison_sociale', 'MUTUELLE EUROPE', '', 'MUTUELLE EUROPE - faux positif vidé');
  // MUTUELLE DE LA MARTINIQUE → CREDIT AGRICOLE MUTUEL (faux)
  setSiret(mut, 'raison_sociale', 'MUTUELLE DE LA MARTINIQUE', '', 'MUTUELLE DE LA MARTINIQUE - faux positif vidé');
  // PRO BTP SANTE → FONDS DE DOTATION (faux)
  setSiret(mut, 'raison_sociale', 'PRO BTP SANTE', '', 'PRO BTP SANTE - faux positif vidé');
  // MUTUELLE DU GROUPE SOCIETE GENERALE → SMABTP (faux)
  setSiret(mut, 'raison_sociale', 'MUTUELLE DU GROUPE SOCIETE GENERALE', '', 'MUT SOCIETE GENERALE - faux positif vidé');
  // MNFCT → trouvé MNFCT PREVENTION (filiale, pas la mutuelle mère)
  setSiret(mut, 'raison_sociale', 'MNFCT - MUTUELLE NATIONALE DES FONCTIONNAIRES DES COLLECTIVITES TERRITORIALES', '', 'MNFCT - faux positif vidé');

  // ==== RECHERCHES COMPLÉMENTAIRES ====
  console.log('\n=== Recherches complémentaires ===');

  // Caisse de congés - rechercher avec "CIBTP" et "conges intemperies"
  const cc = data.caisse_conges;

  const caisseSearches = [
    { code: '02', terms: ['CIBTP ile de france', 'conges intemperies BTP ile france'] },
    { code: '04', terms: ['CIBTP nord ouest', 'conges intemperies BTP nord ouest'] },
    { code: '06', terms: ['CIBTP grand est', 'conges intemperies BTP grand est'] },
    { code: '08', terms: ['CIBTP grand ouest', 'conges intemperies BTP grand ouest'] },
    { code: '10', terms: ['CIBTP centre ouest', 'conges intemperies BTP centre ouest'] },
    { code: '12', terms: ['CIBTP rhone alpes', 'conges intemperies BTP rhone alpes auvergne'] },
    { code: '14', terms: ['CIBTP nord', 'conges intemperies BTP nord pas de calais'] },
    { code: '15', terms: ['CIBTP mediterranee', 'conges intemperies BTP mediterranee'] },
    { code: '16', terms: ['CIBTP bourgogne', 'conges intemperies BTP bourgogne franche comte'] },
    { code: '18', terms: ['CIBTP centre', 'conges intemperies BTP centre'] },
    { code: '20', terms: ['CIBTP sud ouest', 'conges intemperies BTP sud ouest'] },
    { code: '22', terms: ['CIBTP normandie', 'conges intemperies BTP normandie'] },
    { code: '24', terms: ['CIBTP pays loire', 'conges intemperies BTP pays de la loire'] },
    { code: '26', terms: ['CNETP', 'caisse nationale entrepreneurs travaux publics'] },
    { code: '28', terms: ['caisse nationale cooperatives BTP'] },
    { code: '30', terms: ['CIBTP picardie', 'conges intemperies BTP picardie champagne'] },
    { code: '32', terms: ['CIBTP bretagne', 'conges intemperies BTP bretagne'] },
    { code: '35', terms: ['conges BTP martinique', 'conges BTP antilles'] },
    { code: '36', terms: ['conges BTP guadeloupe'] },
    { code: '37', terms: ['conges BTP guyane'] },
    { code: '38', terms: ['conges BTP mayotte'] },
  ];

  for (const caisse of caisseSearches) {
    const idx = findEntry(cc, 'code_institution', caisse.code);
    if (idx < 0 || cc[idx].siret) continue;

    let found = false;
    for (const term of caisse.terms) {
      console.log(`  Recherche caisse ${caisse.code}: "${term}"...`);
      const results = await searchEnterprise(term);
      await sleep(300);

      for (const r of results) {
        const name = (r.nom_complet || '').toLowerCase();
        if (name.includes('cong') || name.includes('cibtp') || name.includes('intemperies') ||
            name.includes('cnetp') || name.includes('travaux publics') || name.includes('cooperat')) {
          const siret = r.siege?.siret || '';
          if (siret) {
            console.log(`  ✓ Trouvé: ${r.nom_complet} → ${siret}`);
            cc[idx].siret = siret;
            found = true;
            break;
          }
        }
      }
      if (found) break;
    }
    if (!found) {
      console.log(`  ✗ Caisse ${caisse.code}: aucun résultat pertinent`);
    }
  }

  // Recherches complémentaires pour mutuelles non trouvées
  console.log('\n=== Recherches mutuelles complémentaires ===');

  const mutSearches = [
    { raison: 'MACIF MUTUALITE', terms: ['MACIF mutualite'] },
    { raison: 'PRO BTP SANTE', terms: ['pro btp groupe paritaire sante'] },
    { raison: 'MUTUELLE DU GROUPE SOCIETE GENERALE', terms: ['mutuelle societe generale'] },
    { raison: 'MUTUELLE DE LA MARTINIQUE', terms: ['mutuelle martinique'] },
    { raison: 'MUTUELLE EUROPE', terms: ['mutuelle europe'] },
    { raison: 'MGC - MUTUELLE GENERALE DES CHEMINOTS', terms: ['mutuelle generale cheminots MGC'] },
    { raison: 'MGP - MUTUELLE GENERALE DE LA POLICE', terms: ['mutuelle generale police'] },
    { raison: 'MCD - MUTUELLE CIVILE DE LA DEFENSE', terms: ['mutuelle civile defense'] },
    { raison: 'MIF - MUTUELLE INTERPROFESSIONNELLE DE FRANCE', terms: ['MIF mutuelle'] },
    { raison: 'MCVPAP - MUTUELLE COMPLEMENTAIRE DE LA VILLE DE PARIS', terms: ['MCVPAP mutuelle paris'] },
    { raison: 'MSA MUTUELLE (MUTUELLE SANTE AGRICOLE)', terms: ['mutuelle sante agricole'] },
    { raison: 'SPHERIA VAL DE FRANCE MUTUELLE', terms: ['spheria val de france'] },
    { raison: 'MNFCT - MUTUELLE NATIONALE DES FONCTIONNAIRES DES COLLECTIVITES TERRITORIALES', terms: ['MNFCT mutuelle'] },
    { raison: 'MNM - MUTUELLE NATIONALE MILITAIRE', terms: ['mutuelle nationale militaire'] },
    { raison: 'VITTAVI MUTUELLE', terms: ['vittavi'] },
    { raison: 'MMJ - MUTUELLE DU MINISTERE DE LA JUSTICE', terms: ['mutuelle ministere justice'] },
    { raison: 'MUTUELLE AUDIENS', terms: ['audiens mutuelle'] },
    { raison: 'MAEE - MUTUELLE DES AFFAIRES ETRANGERES ET EUROPEENNES', terms: ['MAEE mutuelle affaires etrangeres'] },
  ];

  for (const search of mutSearches) {
    const idx = findEntry(mut, 'raison_sociale', search.raison);
    if (idx < 0) continue;

    for (const term of search.terms) {
      console.log(`  Recherche mutuelle: "${term}"...`);
      const results = await searchEnterprise(term);
      await sleep(300);

      if (results.length > 0) {
        const name = (results[0].nom_complet || '').toLowerCase();
        const termLower = term.toLowerCase();
        const words = termLower.split(/\s+/).filter(w => w.length > 2);
        const matchCount = words.filter(w => name.includes(w)).length;

        if (matchCount >= 2 || (words.length <= 2 && matchCount >= 1)) {
          const siret = results[0].siege?.siret || '';
          if (siret) {
            console.log(`  ✓ Trouvé: ${results[0].nom_complet} → ${siret}`);
            mut[idx].siret = siret;
            break;
          }
        } else {
          console.log(`  ✗ Pas de correspondance: ${results[0].nom_complet}`);
        }
      } else {
        console.log(`  ✗ Aucun résultat`);
      }
    }
  }

  // Recherches complémentaires pour assurances
  console.log('\n=== Recherches assurances complémentaires ===');
  const assSearches = [
    { code: 'AAG2R1', terms: ['AG2R LA MONDIALE assurance'] },
    { code: 'AAPRL1', terms: ['APRIL assurance SA'] },
    { code: 'ASMAB1', terms: ['SMABTP assurance batiment'] },
    { code: 'ANATI1', terms: ['natixis assurances'] },
    { code: 'ASWLF1', terms: ['swiss life assurance patrimoine'] },
    { code: 'ASWLF2', terms: ['swiss life prevoyance sante'] },
    { code: 'AAXAP6', terms: ['AXA protection juridique'] },
    { code: 'AAVIV1', terms: ['aviva vie assurance', 'abeille vie'] },
  ];

  for (const search of assSearches) {
    const idx = findEntry(ass, 'code_institution', search.code);
    if (idx < 0) continue;

    for (const term of search.terms) {
      console.log(`  Recherche assurance ${search.code}: "${term}"...`);
      const results = await searchEnterprise(term);
      await sleep(300);

      if (results.length > 0) {
        const r = results[0];
        const name = (r.nom_complet || '').toLowerCase();
        const words = term.toLowerCase().split(/\s+/).filter(w => w.length > 2);
        const matchCount = words.filter(w => name.includes(w)).length;

        if (matchCount >= 2) {
          const siret = r.siege?.siret || '';
          if (siret) {
            console.log(`  ✓ Trouvé: ${r.nom_complet} → ${siret}`);
            ass[idx].siret = siret;
            break;
          }
        } else {
          console.log(`  ✗ Pas de correspondance: ${r.nom_complet}`);
        }
      }
    }
  }

  // Recherches prévoyance complémentaires
  console.log('\n=== Recherches prévoyance complémentaires ===');
  const prevSearches = [
    { code: 'P0955', terms: ['novalis prevoyance'] },
    { code: 'P0004', terms: ['IPSEC prevoyance'] },
    { code: 'P0006', terms: ['SIPRES prevoyance'] },
  ];

  for (const search of prevSearches) {
    const idx = findEntry(prev, 'code_institution', search.code);
    if (idx < 0) continue;

    for (const term of search.terms) {
      console.log(`  Recherche prévoyance ${search.code}: "${term}"...`);
      const results = await searchEnterprise(term);
      await sleep(300);

      if (results.length > 0) {
        const r = results[0];
        const name = (r.nom_complet || '').toLowerCase();
        const words = term.toLowerCase().split(/\s+/).filter(w => w.length > 2);
        const matchCount = words.filter(w => name.includes(w)).length;

        if (matchCount >= 1) {
          const siret = r.siege?.siret || '';
          if (siret) {
            console.log(`  ✓ Trouvé: ${r.nom_complet} → ${siret}`);
            prev[idx].siret = siret;
            break;
          }
        }
      }
    }
  }

  // Save
  console.log('\n=== Sauvegarde ===');
  fs.writeFileSync(JSON_PATH, JSON.stringify(data, null, 2) + '\n');
  console.log('Fichier sauvegardé avec succès.');

  // Stats
  for (const key of Object.keys(data)) {
    const section = data[key];
    if (!Array.isArray(section)) continue;
    const total = section.length;
    const withSiret = section.filter(e => e.siret && e.siret.length >= 9).length;
    console.log(`  ${key}: ${withSiret}/${total} avec SIRET (${Math.round(100*withSiret/total)}%)`);
  }
}

main().catch(console.error);
