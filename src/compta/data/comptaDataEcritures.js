// ========== DONNÉES ÉCRITURES ET COMPTABILITÉ ==========

// --- Journaux comptables ---
export const JOURNAUX = [
  { code: 'ACH', intitule: 'Achats', type: 'Achat' },
  { code: 'BQ', intitule: 'Banque', type: 'Trésorerie' },
  { code: 'CAI', intitule: 'Caisse', type: 'Trésorerie' },
  { code: 'OD', intitule: 'Opérations diverses', type: 'OD' },
  { code: 'PA', intitule: 'Paie', type: 'OD' },
  { code: 'RAN', intitule: 'Report à nouveau', type: 'OD' },
  { code: 'VTE', intitule: 'Ventes', type: 'Vente' },
];

// --- Comptes généraux ---
export const COMPTES_GENERAUX = [
  { code: '101000', intitule: 'Capital' },
  { code: '101100', intitule: 'Capital souscrit' },
  { code: '401000', intitule: 'Fournisseurs' },
  { code: '411000', intitule: 'Clients' },
  { code: '419100', intitule: 'Clients – Avances et acomptes reçus sur commandes' },
  { code: '421000', intitule: 'Personnel – Rémunérations dues' },
  { code: '512000', intitule: 'Banque' },
  { code: '530000', intitule: 'Caisse' },
  { code: '601020', intitule: 'Achats matières' },
  { code: '606100', intitule: 'Fournitures' },
  { code: '625100', intitule: 'Déplacements' },
];

// --- Types de journal ---
export const TYPES_JOURNAL = [
  { value: 'Achat', label: 'Achat' },
  { value: 'Vente', label: 'Vente' },
  { value: 'Trésorerie', label: 'Trésorerie' },
  { value: 'OD', label: 'OD' },
];

// --- Comptes de trésorerie (journal) ---
export const COMPTES_TRESORERIE = [
  { value: '512000', label: '512000 - Banque' },
  { value: '530000', label: '530000 - Caisse' },
];

// --- Connexion bancaire : types de compte ---
export const TYPES_COMPTE_BANCAIRE = [
  { value: 'courant', label: 'Compte courant' },
  { value: 'epargne', label: 'Compte épargne' },
  { value: 'caisse', label: 'Caisse' },
];

// --- Paiements en ligne : comptes bancaires ---
export const COMPTES_BANCAIRES = [
  { value: '', label: '— Sélectionner un compte —' },
  { value: 'principal', label: 'Compte principal' },
  { value: 'secondaire', label: 'Compte secondaire' },
];

// --- Déclarations fiscales : périodicités ---
export const PERIODICITES = [
  { value: 'Mensuelle', label: 'Mensuelle' },
  { value: 'Trimestrielle', label: 'Trimestrielle' },
  { value: 'Annuelle', label: 'Annuelle' },
];

// --- Données exemple écritures ---
export const SAMPLE_ECRITURES = [
  {
    id: 1, numero: 1, journal: 'OD', date: '18/02/2026', reference: '',
    dateDoc: '18/02/2026', statut: '', compte: '101000 - Capital', tiers: '',
    libelle: 'Capital', debit: '0,00', credit: '1 000,00', devise: 'EUR',
  },
  {
    id: 2, numero: null, journal: '', date: '', reference: '',
    dateDoc: '', statut: '', compte: '101100 - Capital souscri...', tiers: '',
    libelle: 'capital', debit: '1 000,00', credit: '0,00', devise: 'EUR',
  },
];

// --- Saisie écritures : colonnes ---
export const SAISIE_ECRITURES_COLUMNS = [
  'Numéro', 'Journal', 'Date', 'Référence', 'Date du docu...',
  'Statut', 'Compte', 'Tiers', 'Libellé', 'Débit', 'Crédit', 'Devi...', 'Modifier', 'Supprimer',
];

// --- Statuts lettrage ---
export const STATUTS_LETTRAGE = [
  { value: 'ecritures-non-lettrees', label: 'Ecritures non lettrées' },
  { value: 'ecritures-lettrees', label: 'Ecritures lettrées' },
  { value: 'toutes', label: 'Toutes les écritures' },
];

// --- Lettrage : colonnes ---
export const LETTRAGE_COLUMNS = [
  'Journal', 'Date', 'Numéro d...', 'Référence', 'Compte général',
  'Libellé', 'Lettrage', 'Débit', 'Crédit', 'Règlemen...', 'Voir',
];

// --- Modèle CSV comptes généraux ---
export const CSV_MODELE_COMPTES_GENERAUX = {
  separator: ';',
  headers: ['Code*', 'Name*', 'Level', 'Category', 'Nature', 'TaxCode', 'DatevAutomaticAccount', 'Deactivated'],
  descriptions: [
    '[Code] Obligatoire', '[Intitulé] Obligatoire',
    '[Type] Obligatoire pour la législation française uniquement lorsque la longueur du compte est de 4',
    '[Categorie]', '[Nature]', '[Code de taxe]', '[DATEV compte automatique]', '[En sommeil]',
  ],
  example: {
    Code: '70101002', Name: 'Ventes produits finis à 10%', Level: '5',
    Category: '2', Nature: '6', TaxCode: 'C0010', DatevAutomaticAccount: 'ON', Deactivated: 'OFF',
  },
};

// --- Ligne écriture vide ---
export const createEmptyLigneEcriture = (libelle = '') => ({
  compte: '', tiers: '', libelle, debit: '0,00', credit: '0,00',
});

// --- Taxe vide ---
export const createEmptyTaxe = () => ({
  taxe: '', montantNet: '0,00', pourcent: '0,00%', montantTva: '0,00', regime: '',
});
