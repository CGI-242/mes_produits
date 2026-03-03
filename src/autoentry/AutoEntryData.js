// ========== CONSTANTES DU MODULE AUTOMATISATION ==========

// --- Configuration cabinet AFECOM ---
export const COMPANY_CONFIG = {
  nom: 'Cabinet AFECOM',
  email: 'audit@afecom.pro',
  pays: 'France',
  devise: 'EUR',
  formatDate: 'DD/MM/YYYY',
  siret: '891 234 567 00012',
  tvaIntra: 'FR 56 891234567',
  adresse: '18 Rue de la Paix',
  codePostal: '75002',
  ville: 'Paris',
};

// --- Boîtes aux lettres ---
export const MAILBOXES = [
  { id: 'achats', label: 'Achats', email: 'achats-afecom@mail.autoentry.com', description: 'Factures fournisseurs et achats' },
  { id: 'ventes', label: 'Ventes', email: 'ventes-afecom@mail.autoentry.com', description: 'Factures de vente émises' },
  { id: 'depenses', label: 'Dépenses', email: 'depenses-afecom@mail.autoentry.com', description: 'Tickets et notes de frais' },
  { id: 'releves_fournisseurs', label: 'Relevés fournisseurs', email: 'releves-afecom@mail.autoentry.com', description: 'Relevés de compte fournisseurs' },
];

// --- Types de flux ---
export const FLUX_TYPES = {
  achats: {
    id: 'achats',
    label: 'Achats',
    icon: 'folder',
    color: '#3498db',
    description: 'Factures et documents d\'achat',
    subPages: ['boite_reception', 'activites', 'archives', 'rejets', 'utilisateurs'],
  },
  releves_fournisseurs: {
    id: 'releves_fournisseurs',
    label: 'Relevés fournisseurs',
    icon: 'document',
    color: '#e67e22',
    description: 'Relevés de comptes fournisseurs',
    subPages: ['boite_reception', 'activites', 'archives', 'rejets', 'utilisateurs'],
  },
  events: {
    id: 'events',
    label: 'Événements',
    icon: 'calendar',
    color: '#9b59b6',
    description: 'Événements comptables',
    subPages: ['boite_reception', 'activites', 'archives', 'rejets', 'utilisateurs'],
  },
  releves_bancaires: {
    id: 'releves_bancaires',
    label: 'Relevés bancaires',
    icon: 'money',
    color: '#27ae60',
    description: 'Relevés de comptes bancaires',
    subPages: ['boite_reception', 'activites', 'rejets', 'utilisateurs'],
  },
  notes_frais: {
    id: 'notes_frais',
    label: 'Notes de frais',
    icon: 'clip',
    color: '#e74c3c',
    description: 'Notes de frais et dépenses',
    subPages: ['depenses', 'notes_frais', 'revision', 'activites', 'archives', 'rejets', 'utilisateurs'],
  },
  gestion_fichiers: {
    id: 'gestion_fichiers',
    label: 'Gestion fichiers',
    icon: 'folder',
    color: '#34495e',
    description: 'Organisation des fichiers',
    subPages: ['dossier_racine', 'flux_bancaire', 'flux_fournisseurs', 'corbeille'],
  },
};

// --- Labels des sous-pages ---
export const SUB_PAGE_LABELS = {
  boite_reception: 'Boîte de réception',
  activites: 'Activités',
  archives: 'Archives',
  rejets: 'Rejets',
  utilisateurs: 'Utilisateurs',
  depenses: 'Dépenses',
  notes_frais: 'Notes de frais',
  revision: 'Révision',
  dossier_racine: 'Dossier racine',
  flux_bancaire: 'Flux bancaire',
  flux_fournisseurs: 'Flux fournisseurs',
  corbeille: 'Corbeille',
};

// --- Sidebar : 3 onglets ---
export const SIDEBAR_TABS = [
  { id: 'dossiers', label: 'Dossiers', icon: 'folder' },
  { id: 'utilisateurs', label: 'Utilisateurs', icon: 'people' },
  { id: 'activites', label: 'Activités', icon: 'list' },
];

// --- Menu sidebar Dossiers ---
export const DOSSIERS_MENU = [
  { id: 'dashboard', label: 'Tableau de bord', icon: 'list' },
  { id: 'achats', label: 'Achats', icon: 'folder', hasSubmenu: true },
  { id: 'releves_fournisseurs', label: 'Relevés fournisseurs', icon: 'document', hasSubmenu: true },
  { id: 'events', label: 'Événements', icon: 'calendar', hasSubmenu: true },
  { id: 'releves_bancaires', label: 'Relevés bancaires', icon: 'money', hasSubmenu: true },
  { id: 'notes_frais', label: 'Notes de frais', icon: 'clip', hasSubmenu: true },
  { id: 'gestion_fichiers', label: 'Gestion fichiers', icon: 'folder', hasSubmenu: true },
  { id: 'parametres', label: 'Paramètres', icon: 'gear' },
];

// --- Onglets Paramètres ---
export const PARAMETRES_TABS = [
  { id: 'infos', label: 'Informations entreprise' },
  { id: 'comptable', label: 'Paramètres comptables' },
  { id: 'notifications', label: 'Notifications' },
  { id: 'boites', label: 'Boîtes aux lettres' },
  { id: 'preferences', label: 'Préférences' },
  { id: 'fichiers', label: 'Gestion des fichiers' },
];

// --- Onglets Activités ---
export const ACTIVITES_TABS = [
  { id: 'fichiers_telecharger', label: 'Fichiers à télécharger' },
  { id: 'elements_traites', label: 'Éléments traités' },
];

// --- Filtres activités ---
export const ACTIVITES_FILTRES = {
  periodes: [
    { value: 'today', label: "Aujourd'hui" },
    { value: 'week', label: 'Cette semaine' },
    { value: 'month', label: 'Ce mois' },
    { value: '3months', label: '3 derniers mois' },
    { value: 'year', label: 'Cette année' },
    { value: 'custom', label: 'Personnalisé' },
  ],
  types: [
    { value: 'all', label: 'Tous les types' },
    { value: 'facture', label: 'Factures' },
    { value: 'avoir', label: 'Avoirs' },
    { value: 'releve', label: 'Relevés' },
    { value: 'note_frais', label: 'Notes de frais' },
    { value: 'autre', label: 'Autres' },
  ],
  statuts: [
    { value: 'all', label: 'Tous' },
    { value: 'en_attente', label: 'En attente' },
    { value: 'traite', label: 'Traité' },
    { value: 'rejete', label: 'Rejeté' },
    { value: 'archive', label: 'Archivé' },
  ],
};

// --- Rôles utilisateurs ---
export const ROLES_UTILISATEUR = [
  { value: 'admin', label: 'Administrateur' },
  { value: 'comptable', label: 'Comptable' },
  { value: 'collaborateur', label: 'Collaborateur' },
  { value: 'consultant', label: 'Consultant (lecture seule)' },
];

// --- Catégories de documents ---
export const CATEGORIES_DOCUMENT = [
  { value: 'facture_achat', label: 'Facture d\'achat' },
  { value: 'facture_vente', label: 'Facture de vente' },
  { value: 'avoir', label: 'Avoir' },
  { value: 'note_frais', label: 'Note de frais' },
  { value: 'releve_bancaire', label: 'Relevé bancaire' },
  { value: 'releve_fournisseur', label: 'Relevé fournisseur' },
  { value: 'autre', label: 'Autre document' },
];

// --- Devises supportées ---
export const DEVISES = [
  { value: 'EUR', label: 'EUR - Euro', symbole: '€' },
  { value: 'USD', label: 'USD - Dollar', symbole: '$' },
  { value: 'GBP', label: 'GBP - Livre', symbole: '£' },
  { value: 'XAF', label: 'XAF - Franc CFA', symbole: 'FCFA' },
];

// --- Données exemple : documents en boîte de réception ---
export const SAMPLE_DOCUMENTS = [
  {
    id: 1,
    nom: 'Facture_OVH_Janvier.pdf',
    fournisseur: 'OVHcloud',
    montant: 89.90,
    date: '15/01/2026',
    statut: 'en_attente',
    categorie: 'facture_achat',
    source: 'email',
  },
  {
    id: 2,
    nom: 'Facture_EDF_Dec2025.pdf',
    fournisseur: 'EDF Entreprises',
    montant: 342.56,
    date: '02/01/2026',
    statut: 'en_attente',
    categorie: 'facture_achat',
    source: 'upload',
  },
  {
    id: 3,
    nom: 'Releve_BNP_Janvier.pdf',
    fournisseur: 'BNP Paribas',
    montant: null,
    date: '31/01/2026',
    statut: 'en_attente',
    categorie: 'releve_bancaire',
    source: 'email',
  },
  {
    id: 4,
    nom: 'NDF_Deplacement_Lyon.jpg',
    fournisseur: 'Note de frais - Transport',
    montant: 156.80,
    date: '20/01/2026',
    statut: 'traite',
    categorie: 'note_frais',
    source: 'mobile',
  },
  {
    id: 5,
    nom: 'Facture_Amazon_Business.pdf',
    fournisseur: 'Amazon Business',
    montant: 67.42,
    date: '10/01/2026',
    statut: 'rejete',
    categorie: 'facture_achat',
    source: 'email',
  },
];

// --- Données exemple : utilisateurs ---
export const SAMPLE_UTILISATEURS = [
  {
    id: 1,
    nom: 'Dupont',
    prenom: 'Marie',
    email: 'marie.dupont@afecom.pro',
    role: 'admin',
    dateAjout: '01/09/2025',
    dernierAcces: '18/02/2026',
    actif: true,
  },
  {
    id: 2,
    nom: 'Martin',
    prenom: 'Pierre',
    email: 'pierre.martin@afecom.pro',
    role: 'comptable',
    dateAjout: '15/10/2025',
    dernierAcces: '17/02/2026',
    actif: true,
  },
  {
    id: 3,
    nom: 'Bernard',
    prenom: 'Sophie',
    email: 'sophie.bernard@afecom.pro',
    role: 'collaborateur',
    dateAjout: '01/12/2025',
    dernierAcces: '15/02/2026',
    actif: true,
  },
];

// --- Données exemple : activités récentes ---
export const SAMPLE_ACTIVITES = [
  {
    id: 1,
    type: 'upload',
    description: 'Facture_OVH_Janvier.pdf téléchargé',
    utilisateur: 'Marie Dupont',
    date: '18/02/2026 09:32',
    statut: 'traite',
  },
  {
    id: 2,
    type: 'extraction',
    description: 'Extraction automatique réussie - Facture EDF',
    utilisateur: 'Système',
    date: '18/02/2026 09:15',
    statut: 'traite',
  },
  {
    id: 3,
    type: 'rejet',
    description: 'Facture Amazon illisible - rejetée',
    utilisateur: 'Système',
    date: '17/02/2026 16:45',
    statut: 'rejete',
  },
  {
    id: 4,
    type: 'archive',
    description: 'Lot janvier 2026 archivé',
    utilisateur: 'Pierre Martin',
    date: '17/02/2026 14:20',
    statut: 'archive',
  },
  {
    id: 5,
    type: 'validation',
    description: 'Note de frais déplacement Lyon validée',
    utilisateur: 'Marie Dupont',
    date: '17/02/2026 11:00',
    statut: 'traite',
  },
];

// --- Paramètres comptables par défaut ---
export const DEFAULT_PARAMETRES_COMPTABLES = {
  planComptable: 'PCG 2025',
  journalAchat: 'HA',
  journalVente: 'VE',
  journalBanque: 'BQ',
  journalOD: 'OD',
  compteCharges: '6',
  compteProduits: '7',
  compteTVADeductible: '44566',
  compteTVACollectee: '44571',
  compteFournisseurs: '401',
  compteClients: '411',
  exerciceDebut: '01/01/2026',
  exerciceFin: '31/12/2026',
};

// --- Préférences par défaut ---
export const DEFAULT_PREFERENCES = {
  langueOCR: 'fra',
  extractionAuto: true,
  categorizationAuto: true,
  notifEmail: true,
  notifApp: true,
  archivageAuto: false,
  delaiArchivage: 90,
  formatExport: 'pdf',
  qualiteOCR: 'haute',
};

// --- Paramètres notifications ---
export const NOTIFICATIONS_CONFIG = [
  { id: 'nouveau_document', label: 'Nouveau document reçu', email: true, app: true },
  { id: 'extraction_terminee', label: 'Extraction terminée', email: false, app: true },
  { id: 'document_rejete', label: 'Document rejeté', email: true, app: true },
  { id: 'archivage', label: 'Archivage automatique', email: false, app: false },
  { id: 'rappel_validation', label: 'Rappel de validation', email: true, app: true },
  { id: 'erreur_systeme', label: 'Erreur système', email: true, app: true },
];

// --- Formats de fichiers acceptés ---
export const FORMATS_ACCEPTES = [
  '.pdf', '.jpg', '.jpeg', '.png', '.tiff', '.bmp', '.gif',
];

// --- Taille max upload ---
export const MAX_UPLOAD_SIZE_MB = 25;

// --- Helper : formatage montant ---
export const formatMontant = (val) => {
  if (val === null || val === undefined) return '—';
  return val.toLocaleString('fr-FR', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + ' €';
};

// --- Helper : formatage date ---
export const formatDate = (dateStr) => {
  if (!dateStr) return '—';
  return dateStr;
};

// --- Helper : badge statut ---
export const getStatutBadge = (statut) => {
  const badges = {
    en_attente: { label: 'En attente', color: '#f39c12', bg: '#fef5e7' },
    traite: { label: 'Traité', color: '#27ae60', bg: '#eafaf1' },
    rejete: { label: 'Rejeté', color: '#e74c3c', bg: '#fdedec' },
    archive: { label: 'Archivé', color: '#7f8c8d', bg: '#f2f3f4' },
    en_cours: { label: 'En cours', color: '#3498db', bg: '#ebf5fb' },
  };
  return badges[statut] || badges.en_attente;
};

// --- Helper : icône source ---
export const getSourceIcon = (source) => {
  const icons = {
    email: 'envelope',
    upload: 'export',
    mobile: 'phone',
    scan: 'camera',
    api: 'link',
  };
  return icons[source] || 'document';
};

// --- Helper : salutation ---
export const getGreeting = () => {
  const hour = new Date().getHours();
  if (hour < 12) return 'Bonjour';
  if (hour < 18) return 'Bon après-midi';
  return 'Bonsoir';
};

// --- Stats dashboard ---
export const getDashboardStats = (documents) => {
  const total = documents.length;
  const enAttente = documents.filter(d => d.statut === 'en_attente').length;
  const traites = documents.filter(d => d.statut === 'traite').length;
  const rejetes = documents.filter(d => d.statut === 'rejete').length;
  return { total, enAttente, traites, rejetes };
};
