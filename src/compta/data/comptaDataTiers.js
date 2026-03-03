// ========== DONNÉES TIERS (clients, fournisseurs, salariés) ==========

// --- Conditions de paiement (tiers) ---
export const CONDITIONS_PAIEMENT_TIERS = [
  { value: 'Paiement comptant', label: 'Paiement comptant' },
  { value: '30 jours', label: '30 jours' },
  { value: '60 jours', label: '60 jours' },
];

// --- Modes de paiement ---
export const MODES_PAIEMENT = [
  { value: 'Virement', label: 'Virement' },
  { value: 'Chèque', label: 'Chèque' },
  { value: 'Prélèvement', label: 'Prélèvement' },
];

// --- Types d'adresse facturation électronique ---
export const TYPES_ADRESSE_FACTURE = [
  { value: 'fr.siren', label: 'fr.siren' },
  { value: 'fr.siret', label: 'fr.siret' },
];

// --- Comptes clients ---
export const COMPTES_CLIENTS = [
  { value: '411000 – Clients', label: '411000 – Clients' },
];

export const COMPTES_ACOMPTE_CLIENTS = [
  { value: '419100 – Clients – Avances et acomptes reçus sur commandes', label: '419100 – Clients – Avances et acomptes reçus sur commandes' },
];

// --- Comptes fournisseurs ---
export const COMPTES_FOURNISSEURS = [
  { value: '401000 – Fournisseurs', label: '401000 – Fournisseurs' },
];

export const COMPTES_ACHAT_FOURNISSEURS = [
  { value: '601020 – Achats matières 20%', label: '601020 – Achats matières 20%' },
];

// --- Comptes salariés ---
export const COMPTES_SALARIES = [
  { value: '421000', label: '421000 – Personnel – Rémunérations dues' },
];

// --- Onglets formulaires ---
export const CLIENT_FORM_TABS = [
  { id: 'identification', label: 'Identification' },
  { id: 'contacts', label: 'Contacts' },
  { id: 'conditions-paiement', label: 'Conditions de paiement' },
  { id: 'adresses', label: 'Adresses' },
  { id: 'conditions-vente', label: 'Conditions de vente' },
];

export const FOURNISSEUR_FORM_TABS = [
  { id: 'identification', label: 'Identification' },
  { id: 'contacts', label: 'Contacts' },
  { id: 'conditions-paiement', label: 'Conditions de paiement' },
];

export const SALARIE_FORM_TABS = [
  { id: 'identification', label: 'Identification' },
  { id: 'contacts', label: 'Contacts' },
];

// --- Configuration pages Tiers (split list/detail) ---
export const TIERS_LIST_CONFIGS = {
  clients: {
    title: 'Clients', addLabel: 'Ajouter',
    actionsItems: [{ id: 'import-tiers', label: 'Importation des tiers' }],
  },
  fournisseurs: {
    title: 'Fournisseurs', addLabel: 'Ajouter',
    actionsItems: [{ id: 'import-tiers', label: 'Importation des tiers' }],
  },
  salaries: {
    title: 'Salariés', addLabel: 'Ajouter',
    actionsItems: [],
  },
};

// --- Données exemple salariés ---
export const SAMPLE_SALARIES = [
  { id: 1, name: 'AFECOM Afecom', code: '1' },
  { id: 2, name: 'Boumediane Sarah', code: '2' },
  { id: 3, name: 'MABIKA Christelle', code: '3' },
  { id: 4, name: 'POATY Elodie', code: '4' },
];
