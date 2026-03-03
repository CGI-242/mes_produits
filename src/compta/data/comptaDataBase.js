// ========== DONNÉES DE BASE DU MODULE COMPTABILITÉ ==========

// --- Sidebar ---
export const SIDEBAR_MENU_ITEMS = [
  { id: 'tableau-de-bord', label: 'Tableau de bord', icon: 'list' },
  { id: 'ventes', label: 'Ventes', icon: 'document', hasArrow: true },
  { id: 'factures-achat', label: "Factures d'achat", icon: 'folder' },
  { id: 'tiers', label: 'Tiers', icon: 'people', hasArrow: true },
  { id: 'articles', label: 'Articles', icon: 'gift', hasArrow: true },
  { id: 'banques-caisses', label: 'Banques / Caisses', icon: 'money' },
  { id: 'comptabilite', label: 'Comptabilité', icon: 'folder', hasArrow: true },
  { id: 'declaration-tva', label: 'Déclaration de TVA', icon: 'document' },
  { id: 'etats', label: 'États', icon: 'export' },
  { id: 'configuration', label: 'Configuration', icon: 'gear' },
];

// --- Sous-menus sidebar ---
export const SIDEBAR_SUBMENUS = {
  ventes: [
    { id: 'devis', label: 'Devis' },
    { id: 'commandes', label: 'Commandes' },
    { id: 'bons-livraison', label: 'Bons de livraison' },
    { id: 'factures-vente', label: 'Factures de vente' },
    { id: 'factures-recurrentes', label: 'Factures récurrentes' },
  ],
  tiers: [
    { id: 'clients', label: 'Clients' },
    { id: 'fournisseurs', label: 'Fournisseurs' },
    { id: 'salaries', label: 'Salariés' },
  ],
  articles: [
    { id: 'articles-list', label: 'Articles' },
    { id: 'prix-remises', label: 'Prix et remises' },
  ],
  'banques-caisses': [
    { id: 'mouvements-bancaires', label: 'Mouvements bancaires' },
    { id: 'banques-caisses-list', label: 'Banques / Caisses' },
  ],
  comptabilite: [
    { id: 'saisie-ecritures', label: 'Saisie des écritures' },
    { id: 'lettrage', label: 'Lettrage', hasArrow: true },
    { id: 'traitements', label: 'Traitements', hasArrow: true },
  ],
};

// --- Sous-sous-menus (Comptabilité) ---
export const SIDEBAR_NESTED_SUBMENUS = {
  lettrage: [
    { id: 'lettrage-tiers', label: 'Tiers' },
    { id: 'lettrage-comptes-generaux', label: 'Comptes généraux' },
  ],
  traitements: [
    { id: 'cloture-exercice', label: "Clôture de l'exercice" },
    { id: 'cloture-periodique', label: 'Clôture périodique' },
    { id: 'fec', label: 'FEC' },
    { id: 'fec-provisoire', label: 'FEC provisoire' },
  ],
};

// --- Dashboard : onglets ---
export const DASHBOARD_TABS = [
  { id: 'commencer', label: 'Pour commencer' },
  { id: 'comptabilite', label: 'Comptabilité' },
  { id: 'ventes-achats', label: 'Ventes et achats' },
];

// --- Dashboard : cartes action "Premiers pas" ---
export const DASHBOARD_CARDS = [
  { id: 'preferences', icon: 'gear', title: 'Préférences des documents', description: 'Personnalisez vos documents : logo, mise en page, style et mentions légales.', action: 'onOpenPreferences', buttonLabel: 'Configurer' },
  { id: 'facture', icon: 'document', title: 'Créer une facture de vente', description: 'Émettez votre première facture client avec tous les éléments obligatoires.', action: 'onOpenFacture', buttonLabel: 'Créer' },
  { id: 'paiements', icon: 'money', title: 'Paiements en ligne', description: 'Configurez vos moyens de paiement pour recevoir les règlements clients.', action: 'onOpenPaiements', buttonLabel: 'Configurer' },
  { id: 'connexion-bancaire', icon: 'link', title: 'Connexion bancaire', description: 'Connectez votre compte bancaire pour synchroniser vos transactions.', action: 'onOpenConnexionBancaire', buttonLabel: 'Connecter' },
  { id: 'declarations', icon: 'folder', title: 'Déclarations fiscales', description: 'Gérez vos déclarations de TVA et autres obligations fiscales.', action: 'onOpenDeclarations', buttonLabel: 'Gérer' },
  { id: 'plan-comptable', icon: 'list', title: 'Plan comptable', description: 'Consultez et personnalisez votre plan de comptes selon vos besoins.', action: null, buttonLabel: 'Consulter' },
];

// --- Dashboard : cartes documents (onglet Ventes et achats) ---
export const DOCUMENT_CARDS = [
  { id: 'facture', icon: 'document', title: 'Facture de vente', description: 'Créez et gérez vos factures clients.', action: 'onOpenFacture', buttonLabel: 'Nouvelle facture', color: '#00815d' },
  { id: 'avoir', icon: 'document', title: 'Avoir', description: 'Émettez un avoir pour corriger ou annuler une facture.', action: 'onOpenAvoir', buttonLabel: 'Nouvel avoir', color: '#e67e22' },
  { id: 'devis', icon: 'document', title: 'Devis', description: 'Proposez un devis détaillé à vos clients et prospects.', action: 'onOpenDevis', buttonLabel: 'Nouveau devis', color: '#00815d' },
  { id: 'bon-livraison', icon: 'export', title: 'Bon de livraison', description: 'Suivez les livraisons de marchandises à vos clients.', action: 'onOpenBonLivraison', buttonLabel: 'Nouveau BL', color: '#8e44ad' },
  { id: 'bon-commande', icon: 'folder', title: 'Bon de commande', description: 'Passez vos commandes fournisseurs avec un bon formel.', action: 'onOpenBonCommande', buttonLabel: 'Nouvelle commande', color: '#2c3e50' },
];

// --- Mois ---
export const TVA_MONTHS = [
  'Janvier', 'Février', 'Mars', 'Avril', 'Mai', 'Juin',
  'Juillet', 'Août', 'Septembre', 'Octobre', 'Novembre', 'Décembre',
];

export const MOIS = TVA_MONTHS;

// --- Exercices comptables ---
export const EXERCICES = [
  { value: '2026', label: '2026' },
  { value: '2025', label: '2025' },
];

// --- Devises ---
export const DEVISES = [
  { value: 'EUR', label: 'EUR - Euro' },
  { value: 'USD', label: 'USD - Dollar américain' },
  { value: 'GBP', label: 'GBP - Livre sterling' },
  { value: 'XAF', label: 'XAF - Franc CFA' },
];

// --- Taux de TVA ---
export const TAUX_TVA = [
  { value: '0', label: '0%' },
  { value: '5.5', label: '5,5%' },
  { value: '10', label: '10%' },
  { value: '20', label: '20%' },
];

// --- Pays ---
export const PAYS = [
  { value: 'FR - FR', label: 'FR - FR' },
  { value: 'BE - BE', label: 'BE - BE' },
  { value: 'CH - CH', label: 'CH - CH' },
];

// --- Langues ---
export const LANGUES = [
  { value: 'Français', label: 'Français' },
  { value: 'English', label: 'English' },
];

// --- Domaines d'activité ---
export const DOMAINES_ACTIVITE = [
  { value: 'Commerce', label: 'Commerce' },
  { value: 'Industrie', label: 'Industrie' },
  { value: 'Services', label: 'Services' },
];

export const DOMAINES_ACTIVITE_SALARIE = [
  { value: 'Administration', label: 'Administration' },
  { value: 'Commerce', label: 'Commerce' },
  { value: 'Production', label: 'Production' },
];

// --- Helper : formatage montant ---
export const formatMontant = (val) =>
  val.toLocaleString('fr-FR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

// --- Helper : salutation ---
export const getGreeting = () => {
  const hour = new Date().getHours();
  if (hour < 12) return 'Bonjour';
  if (hour < 18) return 'Bon après-midi';
  return 'Bonsoir';
};

// --- Numéro auto par type de document ---
export const generateNumeroDocument = (prefix = 'FA') => {
  const year = new Date().getFullYear();
  return `${prefix}-${year}-0001`;
};

export const generateNumeroFacture = () => generateNumeroDocument('FA');
