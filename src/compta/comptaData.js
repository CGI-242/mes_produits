// ========== CONSTANTES DU MODULE COMPTABILITÉ ==========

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

// --- Dashboard : onglets ---
export const DASHBOARD_TABS = [
  { id: 'commencer', label: 'Pour commencer' },
  { id: 'comptabilite', label: 'Comptabilité' },
  { id: 'ventes-achats', label: 'Ventes et achats' },
];

// --- Dashboard : cartes action ---
export const DASHBOARD_CARDS = [
  {
    id: 'preferences',
    icon: 'gear',
    title: 'Préférences des documents',
    description: 'Personnalisez vos documents : logo, mise en page, style et mentions légales.',
    action: 'onOpenPreferences',
    buttonLabel: 'Configurer',
  },
  {
    id: 'facture',
    icon: 'document',
    title: 'Créer une facture de vente',
    description: 'Émettez votre première facture client avec tous les éléments obligatoires.',
    action: 'onOpenFacture',
    buttonLabel: 'Créer',
  },
  {
    id: 'paiements',
    icon: 'money',
    title: 'Paiements en ligne',
    description: 'Configurez vos moyens de paiement pour recevoir les règlements clients.',
    action: 'onOpenPaiements',
    buttonLabel: 'Configurer',
  },
  {
    id: 'connexion-bancaire',
    icon: 'link',
    title: 'Connexion bancaire',
    description: 'Connectez votre compte bancaire pour synchroniser vos transactions.',
    action: 'onOpenConnexionBancaire',
    buttonLabel: 'Connecter',
  },
  {
    id: 'declarations',
    icon: 'folder',
    title: 'Déclarations fiscales',
    description: 'Gérez vos déclarations de TVA et autres obligations fiscales.',
    action: 'onOpenDeclarations',
    buttonLabel: 'Gérer',
  },
  {
    id: 'plan-comptable',
    icon: 'list',
    title: 'Plan comptable',
    description: 'Consultez et personnalisez votre plan de comptes selon vos besoins.',
    action: null,
    buttonLabel: 'Consulter',
  },
];

// --- Préférences documents : sections accordion ---
export const PREFERENCES_SECTIONS = [
  { id: 'logo', label: 'Logo entreprise' },
  { id: 'mise-en-page', label: 'Mise en page' },
  { id: 'style', label: 'Style' },
  { id: 'corps', label: 'Corps' },
  { id: 'pied', label: 'Pied de page' },
];

// --- Préférences documents : sous-onglets corps ---
export const CORPS_SUBTABS = [
  { id: 'general', label: 'Général' },
  { id: 'facture', label: 'Facture' },
  { id: 'devis', label: 'Devis' },
  { id: 'avoir', label: 'Avoir' },
];

// --- Préférences documents : valeurs par défaut ---
export const DEFAULT_PREFERENCES = {
  logoFile: null,
  logoPosition: 'gauche',
  logoSize: 'moyen',
  headerPosition: 'standard',
  addressPosition: 'droite',
  fontFamily: 'Segoe UI',
  fontSize: '10',
  colorPrimary: '#00815d',
  colorSecondary: '#333333',
  backgroundImage: null,
  showNumero: true,
  showDate: true,
  showEcheance: true,
  showReference: false,
  showConditions: true,
  mentionsCorps: '',
  piedDePage1: '',
  piedDePage2: '',
};

// --- Préférences : options de police ---
export const FONT_OPTIONS = [
  { value: 'Segoe UI', label: 'Segoe UI' },
  { value: 'Arial', label: 'Arial' },
  { value: 'Helvetica', label: 'Helvetica' },
  { value: 'Times New Roman', label: 'Times New Roman' },
  { value: 'Georgia', label: 'Georgia' },
  { value: 'Courier New', label: 'Courier New' },
];

// --- Préférences : options radio ---
export const LOGO_SIZES = ['petit', 'moyen', 'grand'];
export const LOGO_POSITIONS = ['gauche', 'centre', 'droite'];
export const HEADER_POSITIONS = ['standard', 'compact', 'etendu'];
export const ADDRESS_POSITIONS = ['gauche', 'droite'];

// --- Facture : conditions de paiement ---
export const CONDITIONS_PAIEMENT = [
  { value: 'comptant', label: 'Comptant' },
  { value: '30 jours', label: '30 jours' },
  { value: '45 jours', label: '45 jours fin de mois' },
  { value: '60 jours', label: '60 jours' },
];

// --- Facture : taux de TVA ---
export const TAUX_TVA = [
  { value: '0', label: '0%' },
  { value: '5.5', label: '5,5%' },
  { value: '10', label: '10%' },
  { value: '20', label: '20%' },
];

// --- Connexion bancaire : types de compte ---
export const TYPES_COMPTE_BANCAIRE = [
  { value: 'courant', label: 'Compte courant' },
  { value: 'epargne', label: 'Compte épargne' },
  { value: 'caisse', label: 'Caisse' },
];

// --- Connexion bancaire : devises ---
export const DEVISES = [
  { value: 'EUR', label: 'EUR - Euro' },
  { value: 'USD', label: 'USD - Dollar américain' },
  { value: 'GBP', label: 'GBP - Livre sterling' },
  { value: 'XAF', label: 'XAF - Franc CFA' },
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

// --- Facture : ligne vide ---
export const createEmptyLigne = () => ({
  id: Date.now(),
  designation: '',
  quantite: 1,
  prixUnitaire: 0,
  tva: 20,
  remise: 0,
});

// --- Facture : numéro auto ---
export const generateNumeroFacture = () => {
  const now = new Date();
  const year = now.getFullYear();
  return `FA-${year}-0001`;
};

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
