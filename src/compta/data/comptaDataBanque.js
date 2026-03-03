// ========== DONNÉES BANQUES / CAISSES ==========

// --- Étapes mouvements bancaires ---
export const MOUVEMENTS_BANCAIRES_STEPS = [
  { icon: 'file-text', title: 'Connexion du compte bancaire', description: "Connectez votre compte bancaire pour importer automatiquement les mouvements dans l'onglet 'À réconcilier'. Cela vous donne une vue d'ensemble claire des paiements entrants et sortants." },
  { icon: 'edit', title: 'Vérification et réconciliation', description: "Nous vous proposerons des correspondances afin que vous puissiez confirmer si chaque mouvement correspond à une transaction enregistrée. Sélectionnez 'Réconcilier' pour confirmer, ou créez la transaction si nécessaire." },
  { icon: 'refresh', title: 'Sous contrôle', description: "Si aucune suggestion n'apparaît, recherchez dans votre comptabilité. Une fois que vous avez réconcilié ou créé une transaction, celle-ci est marquée comme réconciliée avec le nom du vérificateur. Vous pouvez toujours annuler une réconciliation si nécessaire." },
  { icon: 'clock', title: 'Des données fiables, de meilleures décisions', description: "La réconciliation assure une vision fiable des paiements et valide vos mouvements financiers. Des données plus cohérentes permettent des rapports plus précis et des décisions plus éclairées pour votre entreprise." },
];

// --- Onglets mouvements bancaires ---
export const MOUVEMENTS_BANCAIRES_TABS = [
  { id: 'a-reconcilier', label: 'À réconcilier', count: 0 },
  { id: 'reconciliees', label: 'Réconciliées', count: null },
  { id: 'ignorees', label: 'Ignorées', count: null },
];

// --- Colonnes mouvements bancaires ---
export const MOUVEMENTS_LEFT_COLUMNS = ['Date', 'Description', '', 'Montant', 'Suggestion'];
export const MOUVEMENTS_RIGHT_COLUMNS = ['Type', 'Tiers', 'Montant', 'Réconcilier Pro', 'Actions'];

// --- Colonnes automatisation bancaire ---
export const AUTOMATISATION_COLUMNS = ['État', 'Comptes bancaires', 'Nom', 'Conditions', 'Créée par', 'Modifier', 'Actions'];

// --- Règles d'automatisation exemple ---
export const SAMPLE_REGLES_BANCAIRES = [
  { id: 1, nom: 'Création d\'une opération pour les paiements par carte bancaire', conditions: 1, actif: true },
  { id: 2, nom: 'Création d\'une opération pour les remboursements de prêt', conditions: 1, actif: true },
  { id: 3, nom: 'Création d\'une opération pour les paiements de loyer', conditions: 1, actif: true },
  { id: 4, nom: 'Création d\'une opération pour les paiements de salaire', conditions: 1, actif: true },
  { id: 5, nom: 'Création d\'une opération pour les frais de tenue du compte', conditions: 1, actif: true },
  { id: 6, nom: 'Rapprochement par date exacte', conditions: 2, actif: true },
  { id: 7, nom: 'Rapprochement par montant exact', conditions: 2, actif: true },
  { id: 8, nom: 'Rapprochement exact du montant et de la date', conditions: 2, actif: true },
  { id: 9, nom: 'Rapprochement par nom commercial', conditions: 3, actif: true },
  { id: 10, nom: 'Rapprochement par numéro de facture', conditions: 3, actif: true },
];

// --- Actions de règle ---
export const REGLE_ACTIONS = [
  { value: 'correspondance', label: 'Proposer une correspondance avec une transaction existante' },
  { value: 'creation', label: 'Créer une nouvelle transaction' },
];

// --- Comptes bancaires/caisses exemple ---
export const SAMPLE_BANQUES_CAISSES = [
  { id: 1, type: 'bancaire', intitule: 'Compte bancaire par défaut', compteGeneral: '512110', solde: '0,00', devise: 'EUR', icon: 'money', iconColor: '#00815d' },
  { id: 2, type: 'caisse', intitule: 'Caisse par défaut', compteGeneral: '530000', solde: '0,00', devise: 'EUR', icon: 'gift', iconColor: '#8e44ad' },
];

// --- Banques pour connexion ---
export const BANQUES_CONNEXION = [
  { id: 'cic', nom: 'CIC Banque Privée', logo: 'CIC' },
  { id: 'sg', nom: 'Société Générale', logo: 'SG' },
  { id: 'sg-small', nom: 'Société Générale Small Enterprise', logo: 'SG' },
  { id: 'sg-medium', nom: 'Société Générale Medium Enterprise', logo: 'SG' },
  { id: 'cm', nom: 'Crédit Mutuel', logo: 'CM' },
  { id: 'bnp', nom: 'BNP Paribas', logo: 'BNP' },
  { id: 'bnp-ent', nom: 'BNP Paribas Entreprise', logo: 'BNP' },
  { id: 'qonto', nom: 'Qonto', logo: 'Q' },
  { id: 'lcl', nom: 'LCL', logo: 'LCL' },
  { id: 'bp', nom: 'Banque Populaire Rives', logo: 'BP' },
  { id: 'ca', nom: 'Crédit Agricole', logo: 'CA' },
  { id: 'la-banque-postale', nom: 'La Banque Postale', logo: 'LBP' },
];

// --- Types de prix ---
export const TYPES_AJUSTEMENT_PRIX = [
  { value: 'prix-fixe', label: 'Prix fixe' },
  { value: 'pourcentage', label: 'Pourcentage' },
  { value: 'montant', label: 'Montant' },
];

// --- Colonnes prix ---
export const PRIX_LIST_COLUMNS = ['Code prix', 'Nom', 'Date de début', 'Date de fin', 'Type d\'ajustement', 'Actif', 'Modifier', 'Supprimer'];
export const PRIX_FORM_COLUMNS = ['Code article / service', 'Nom', 'Unité de mesure', 'Actif', '', 'Prix fixe', 'Marges de quantités', 'Modifier', 'Supprimer'];

// --- Colonnes groupes de remises ---
export const GROUPES_REMISES_LIST_COLUMNS = ['Code', 'Nom', 'Date de début', 'Date de fin', 'Actif', 'Modifier', 'Supprimer'];
export const GROUPES_REMISES_FORM_COLUMNS = ['Code de l\'article ou du service', 'Nom', 'Unité de mesure', 'Actif', '', 'Remise', 'Marges de quantités', 'Modifier', 'Supprimer'];

// --- Comptes reports à nouveau ---
export const COMPTES_REPORTS = {
  journaux: [{ value: 'RAN', label: 'RAN' }],
  benefices: [{ value: '120000', label: '120000 - Résultat exercice (bénéfice)' }],
  perte: [{ value: '129000', label: '129000 - Résultat exercice (perte)' }],
  ouverture: [{ value: '890000', label: '890000 - Bilan d\'ouverture' }],
};

// --- Colonnes prévisualisation clôture ---
export const CLOTURE_PREVIEW_COLUMNS = ['Compte', 'Tiers', 'Débit', 'Crédit'];

// --- Statuts clôture périodique ---
export const STATUTS_CLOTURE_PERIODIQUE = {
  ouvert: { label: 'Ouvert', color: '#00815d' },
  'non-disponible': { label: 'Non disponible', color: '#999' },
  cloture: { label: 'Clôturé', color: '#e74c3c' },
};

// --- Colonnes FEC ---
export const FEC_COLUMNS = ['À générer', 'Exercice', 'Mois', '', ''];

// --- Colonnes FEC provisoire ---
export const FEC_PROVISOIRE_COLUMNS = ['', 'Période', 'Date de début', 'Statut', 'Actions'];
