#!/usr/bin/env node
/**
 * Script pour vérifier et compléter les SIRET des organismes
 * via l'API publique recherche-entreprises.api.gouv.fr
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
    if (result.results && result.results.length > 0) {
      return result.results[0];
    }
    return null;
  } catch (e) {
    console.error(`  Erreur API pour "${query}": ${e.message}`);
    return null;
  }
}

async function verifySiret(siret) {
  if (!siret || siret.length < 9) return null;
  const siren = siret.substring(0, 9);
  const url = `https://recherche-entreprises.api.gouv.fr/search?q=${siren}&page=1&per_page=1`;
  try {
    const result = await fetchJSON(url);
    if (result.results && result.results.length > 0) {
      const r = result.results[0];
      if (r.siren === siren) return r;
    }
    return null;
  } catch (e) {
    return null;
  }
}

function getSiretFromResult(result) {
  if (!result) return '';
  // Try siege social first
  if (result.siege && result.siege.siret) return result.siege.siret;
  // Try matching_etablissements
  if (result.matching_etablissements && result.matching_etablissements.length > 0) {
    return result.matching_etablissements[0].siret || '';
  }
  return result.siren ? result.siren + '00000' : '';
}

async function processSection(data, sectionKey, options = {}) {
  const section = data[sectionKey];
  if (!section || section.length === 0) {
    console.log(`\n=== Section ${sectionKey}: vide, ignorée ===`);
    return 0;
  }

  console.log(`\n=== Section ${sectionKey}: ${section.length} entrées ===`);
  let updated = 0;
  let verified = 0;
  let failed = 0;

  for (let i = 0; i < section.length; i++) {
    const entry = section[i];
    const label = entry.raison_sociale || entry.code_institution || `#${i}`;

    // Check if SIRET needs verification
    const needsSearch = !entry.siret || entry.siret === '' ||
      (options.verifyExisting && entry.siret.length === 9) ||
      (options.verifyAll);

    if (!needsSearch) {
      // Verify existing SIRET is real
      if (options.verifyExisting && entry.siret.length === 14) {
        const check = await verifySiret(entry.siret);
        if (check) {
          verified++;
        } else {
          console.log(`  ⚠ SIRET non vérifié: ${entry.siret} - ${label}`);
        }
        await sleep(200);
      }
      continue;
    }

    // Search by raison_sociale
    const searchTerms = entry.raison_sociale
      .replace(/\(.*?\)/g, '')
      .replace(/Groupe\s+/i, '')
      .replace(/\s+ex-.*$/i, '')
      .replace(/\s+-\s+/g, ' ')
      .trim();

    console.log(`  Recherche: "${searchTerms}"...`);
    const result = await searchEnterprise(searchTerms);
    await sleep(250); // Rate limiting

    if (result) {
      const newSiret = getSiretFromResult(result);
      const officialName = result.nom_complet || result.nom_raison_sociale || '';

      // Verify it's a reasonable match
      const searchLower = searchTerms.toLowerCase();
      const nameLower = officialName.toLowerCase();
      const words = searchLower.split(/\s+/).filter(w => w.length > 3);
      const matchScore = words.filter(w => nameLower.includes(w)).length / Math.max(words.length, 1);

      if (matchScore >= 0.3 || searchTerms.length <= 8) {
        if (newSiret && newSiret.length >= 9) {
          const finalSiret = newSiret.length === 14 ? newSiret : (result.siege?.siret || newSiret);
          console.log(`  ✓ Trouvé: ${officialName} → SIRET: ${finalSiret}`);
          section[i].siret = finalSiret;
          updated++;
        } else {
          console.log(`  ✗ Résultat sans SIRET: ${officialName}`);
          failed++;
        }
      } else {
        console.log(`  ✗ Pas de correspondance: "${officialName}" (score: ${matchScore.toFixed(2)})`);
        failed++;
      }
    } else {
      console.log(`  ✗ Aucun résultat pour: ${searchTerms}`);
      failed++;
    }
  }

  console.log(`  Résumé ${sectionKey}: ${updated} mis à jour, ${verified} vérifiés, ${failed} non trouvés`);
  return updated;
}

async function cleanMutuelles(data) {
  console.log('\n=== Nettoyage mutuelles: suppression des SIREN suspects ===');
  const mutuelles = data.mutuelle;
  if (!mutuelles) return;

  // Remove test entry
  const testIdx = mutuelles.findIndex(m => m.raison_sociale === 'MUTUELLE DE TEST');
  if (testIdx >= 0) {
    console.log('  Suppression: MUTUELLE DE TEST');
    mutuelles.splice(testIdx, 1);
  }

  // Check for suspicious sequential SIRETs
  let suspicious = 0;
  for (const m of mutuelles) {
    if (m.siret && m.siret.length === 9) {
      const num = parseInt(m.siret);
      // Check if it follows the suspicious sequential pattern (304xxx, 305xxx, 306xxx, 307xxx, 308xxx, 309xxx, 310xxx)
      if (num >= 304334000 && num <= 311000000) {
        // These are likely fabricated - clear them
        console.log(`  SIREN suspect vidé: ${m.siret} - ${m.raison_sociale}`);
        m.siret = '';
        suspicious++;
      }
    }
  }
  console.log(`  ${suspicious} SIREN suspects vidés`);
}

async function main() {
  console.log('Chargement du fichier...');
  const data = JSON.parse(fs.readFileSync(JSON_PATH, 'utf-8'));

  // 1. Clean mutuelles first (remove test entry, clear suspicious SIRETs)
  await cleanMutuelles(data);

  // 2. Process sections that need SIRET completion
  let totalUpdated = 0;

  // Retraite - just fill in the 2-3 missing ones
  totalUpdated += await processSection(data, 'retraite', {});

  // Prévoyance - fill missing SIRETs
  totalUpdated += await processSection(data, 'prevoyance', {});

  // Assurance - all SIRETs are empty
  totalUpdated += await processSection(data, 'assurance', {});

  // Mutuelle - many were cleared, need to refill
  totalUpdated += await processSection(data, 'mutuelle', {});

  // Caisse congés - all empty except AUDIENS
  totalUpdated += await processSection(data, 'caisse_conges', {});

  // Save
  console.log(`\n=== Sauvegarde: ${totalUpdated} SIRET mis à jour ===`);
  fs.writeFileSync(JSON_PATH, JSON.stringify(data, null, 2) + '\n');
  console.log('Fichier sauvegardé avec succès.');
}

main().catch(console.error);
