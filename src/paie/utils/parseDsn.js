// Parseur de fichiers DSN (Declaration Sociale Nominative)
// Format : S10.G00.01.003,'Valeur'

const DSN_FIELDS = {
  // Bloc S10 - Emetteur / Entreprise
  'S10.G00.00.001': 'logiciel_nom',
  'S10.G00.00.002': 'logiciel_editeur',
  'S10.G00.01.001': 'siren',
  'S10.G00.01.002': 'nic',
  'S10.G00.01.003': 'raison_sociale',
  'S10.G00.01.004': 'adresse_voie',
  'S10.G00.01.005': 'code_postal',
  'S10.G00.01.006': 'ville',
  'S10.G00.02.002': 'contact_nom',
  'S10.G00.02.004': 'contact_telephone',
  'S10.G00.02.005': 'contact_email',

  // Bloc S20 - Declaration
  'S20.G00.05.004': 'mois_declaration',
  'S20.G00.05.007': 'siret_declaration',

  // Bloc S21 - Etablissement
  'S21.G00.06.001': 'etab_siren',
  'S21.G00.06.002': 'etab_nic',

  // Bloc S21.G00.11 - Complement
  'S21.G00.11.001': 'etab_nic_complement',
  'S21.G00.11.003': 'convention_collective_idcc',
  'S21.G00.11.004': 'code_risque_at',

  // Bloc S21.G00.30 - Salarie
  'S21.G00.30.001': 'salarie_nir',
  'S21.G00.30.002': 'salarie_nom',
  'S21.G00.30.003': 'salarie_nom_usage',
  'S21.G00.30.004': 'salarie_prenom',
  'S21.G00.30.005': 'salarie_sexe',
  'S21.G00.30.006': 'salarie_date_naissance',
  'S21.G00.30.008': 'salarie_lieu_naissance',

  // Bloc S21.G00.40 - Contrat
  'S21.G00.40.001': 'contrat_date_debut',
  'S21.G00.40.002': 'contrat_statut',
  'S21.G00.40.003': 'contrat_statut_conventionnel',
  'S21.G00.40.004': 'contrat_code_pcs',
  'S21.G00.40.009': 'contrat_emploi',
  'S21.G00.40.012': 'contrat_horaire_mensuel',
  'S21.G00.40.019': 'contrat_salaire_base',

  // Bloc S21.G00.50 - Versement
  'S21.G00.50.001': 'versement_date',
  'S21.G00.50.002': 'versement_net_verse',
  'S21.G00.50.004': 'versement_net_a_payer',
};

function parseLine(line) {
  const trimmed = line.trim();
  if (!trimmed) return null;
  const commaIdx = trimmed.indexOf(',');
  if (commaIdx === -1) return null;
  const key = trimmed.substring(0, commaIdx);
  let value = trimmed.substring(commaIdx + 1);
  // Enlever les quotes
  if (value.startsWith("'") && value.endsWith("'")) {
    value = value.slice(1, -1);
  }
  return { key, value };
}

export function parseDsnContent(content) {
  const lines = content.split('\n');
  const rawEntries = [];

  for (const line of lines) {
    const parsed = parseLine(line);
    if (parsed) {
      rawEntries.push(parsed);
    }
  }

  // Extraire les infos etablissement
  const etablissement = {
    raison_sociale: '',
    siret: '',
    siren: '',
    nic: '',
    adresse_voie: '',
    code_postal: '',
    ville: '',
    contact_nom: '',
    contact_telephone: '',
    contact_email: '',
    convention_collective_idcc: '',
  };

  // Extraire les salaries
  const salaries = [];
  let currentSalarie = null;
  let currentContrat = null;

  for (const entry of rawEntries) {
    const fieldName = DSN_FIELDS[entry.key];

    // Bloc etablissement S10
    if (entry.key === 'S10.G00.01.001') etablissement.siren = entry.value;
    if (entry.key === 'S10.G00.01.002') etablissement.nic = entry.value;
    if (entry.key === 'S10.G00.01.003') etablissement.raison_sociale = entry.value;
    if (entry.key === 'S10.G00.01.004') etablissement.adresse_voie = entry.value;
    if (entry.key === 'S10.G00.01.005') etablissement.code_postal = entry.value;
    if (entry.key === 'S10.G00.01.006') etablissement.ville = entry.value;
    if (entry.key === 'S10.G00.02.002') etablissement.contact_nom = entry.value;
    if (entry.key === 'S10.G00.02.004') etablissement.contact_telephone = entry.value;
    if (entry.key === 'S10.G00.02.005') etablissement.contact_email = entry.value;
    if (entry.key === 'S21.G00.11.003') etablissement.convention_collective_idcc = entry.value;

    // Nouveau salarie
    if (entry.key === 'S21.G00.30.001') {
      if (currentSalarie) {
        if (currentContrat) currentSalarie.contrat = currentContrat;
        salaries.push(currentSalarie);
      }
      currentSalarie = { nir: entry.value };
      currentContrat = null;
    }
    if (currentSalarie) {
      if (entry.key === 'S21.G00.30.002') currentSalarie.nom = entry.value;
      if (entry.key === 'S21.G00.30.004') currentSalarie.prenom = entry.value;
      if (entry.key === 'S21.G00.30.005') currentSalarie.sexe = entry.value === '01' ? 'Homme' : 'Femme';
      if (entry.key === 'S21.G00.30.006') currentSalarie.date_naissance = entry.value;
    }

    // Contrat
    if (entry.key === 'S21.G00.40.001') {
      currentContrat = { date_debut: entry.value };
    }
    if (currentContrat) {
      if (entry.key === 'S21.G00.40.009') currentContrat.emploi = entry.value;
      if (entry.key === 'S21.G00.40.012') currentContrat.horaire_mensuel = entry.value;
      if (entry.key === 'S21.G00.40.019') currentContrat.salaire_base = entry.value;
    }

    // Versement
    if (currentSalarie && entry.key === 'S21.G00.50.002') {
      currentSalarie.net_verse = entry.value;
    }
  }

  // Dernier salarie
  if (currentSalarie) {
    if (currentContrat) currentSalarie.contrat = currentContrat;
    salaries.push(currentSalarie);
  }

  // Construire le SIRET
  etablissement.siret = etablissement.siren + etablissement.nic;

  return {
    etablissement,
    salaries,
    nbLignes: rawEntries.length,
  };
}

export function readDsnFile(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const result = parseDsnContent(e.target.result);
        resolve(result);
      } catch (err) {
        reject(new Error('Erreur lors du parsing du fichier DSN : ' + err.message));
      }
    };
    reader.onerror = () => reject(new Error('Impossible de lire le fichier'));
    reader.readAsText(file, 'UTF-8');
  });
}
