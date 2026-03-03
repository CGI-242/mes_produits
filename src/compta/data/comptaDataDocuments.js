// ========== DONNÉES DOCUMENTS (préférences, aperçu, facture) ==========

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
  { id: 'avoir', label: 'Avoir' },
  { id: 'bon-livraison', label: 'Bon de livraison' },
  { id: 'commande', label: 'Commande' },
  { id: 'devis', label: 'Devis' },
];

// --- Types de document pour l'aperçu ---
export const DOCUMENT_TYPES = [
  { id: 'facture', label: 'Facture', prefix: 'FA', titre: 'Facture' },
  { id: 'avoir', label: 'Avoir', prefix: 'AV', titre: 'Avoir' },
  { id: 'bon-livraison', label: 'Bon de livraison', prefix: 'BL', titre: 'Bon de livraison' },
  { id: 'commande', label: 'Commande', prefix: 'CMD', titre: 'Bon de commande' },
  { id: 'devis', label: 'Devis', prefix: 'DV', titre: 'Devis' },
];

// --- Infos cabinet ---
export const CABINET_INFO = {
  nom: 'Cabinet DELOT', adresse: '24 Boulevard des Capucines',
  codePostal: '75009', ville: 'Paris', siret: '842 567 321 00045',
  tvaIntra: 'FR 78 842567321', telephone: '01 42 68 93 15', email: 'contact@cabinet-delot.fr',
};

// --- Données exemple par type ---
export const PREVIEW_DATA = {
  facture: {
    numero: 'FA-2026-0042',
    client: { nom: 'SAS Groupe Martin', adresse: '15 Rue de Rivoli', ville: '75001 Paris' },
    lignes: [
      { designation: 'Mission de conseil stratégique', qte: 1, pu: '3 500,00', total: '3 500,00' },
      { designation: 'Audit financier annuel', qte: 1, pu: '2 800,00', total: '2 800,00' },
    ],
    totalHT: '6 300,00', totalTVA: '1 260,00', totalTTC: '7 560,00', tauxTVA: '20%',
  },
  avoir: {
    numero: 'AV-2026-0008',
    client: { nom: 'SAS Groupe Martin', adresse: '15 Rue de Rivoli', ville: '75001 Paris' },
    referenceOrigine: 'FA-2026-0038',
    lignes: [{ designation: 'Remise commerciale exceptionnelle', qte: 1, pu: '-500,00', total: '-500,00' }],
    totalHT: '-500,00', totalTVA: '-100,00', totalTTC: '-600,00', tauxTVA: '20%',
  },
  'bon-livraison': {
    numero: 'BL-2026-0015',
    client: { nom: 'EURL Dupont & Fils', adresse: '8 Avenue Montaigne', ville: '69002 Lyon' },
    lignes: [
      { designation: 'Classeurs comptables A4 (lot de 10)', qte: 5, pu: '', total: '' },
      { designation: 'Ramettes papier 80g (carton)', qte: 3, pu: '', total: '' },
      { designation: 'Tampons encreurs personnalisés', qte: 2, pu: '', total: '' },
    ],
    totalHT: null, totalTVA: null, totalTTC: null, tauxTVA: null,
  },
  commande: {
    numero: 'CMD-2026-0023',
    client: { nom: 'SARL Tech Solutions', adresse: '42 Rue du Commerce', ville: '33000 Bordeaux' },
    lignes: [
      { designation: 'Licence logiciel comptabilité (1 an)', qte: 1, pu: '1 200,00', total: '1 200,00' },
      { designation: 'Formation utilisateurs (2 jours)', qte: 1, pu: '1 600,00', total: '1 600,00' },
    ],
    totalHT: '2 800,00', totalTVA: '560,00', totalTTC: '3 360,00', tauxTVA: '20%',
  },
  devis: {
    numero: 'DV-2026-0031',
    client: { nom: 'Association Les Jardins', adresse: '5 Place de la République', ville: '44000 Nantes' },
    validite: '30 jours',
    lignes: [
      { designation: 'Tenue comptable mensuelle', qte: 12, pu: '350,00', total: '4 200,00' },
      { designation: 'Établissement bilan annuel', qte: 1, pu: '1 500,00', total: '1 500,00' },
      { designation: 'Déclarations fiscales', qte: 4, pu: '200,00', total: '800,00' },
    ],
    totalHT: '6 500,00', totalTVA: '1 300,00', totalTTC: '7 800,00', tauxTVA: '20%',
  },
};

// --- Valeurs par défaut préférences ---
export const DEFAULT_PREFERENCES = {
  logoFile: null, logoPosition: 'gauche', logoSize: 'moyen',
  headerPosition: 'standard', addressPosition: 'droite',
  fontFamily: 'Segoe UI', fontSize: '10',
  colorPrimary: '#00815d', colorSecondary: '#333333',
  backgroundImage: null,
  showNumero: true, showDate: true, showEcheance: true, showReference: false, showConditions: true,
  mentionsCorps: '', piedDePage1: '', piedDePage2: '',
};

// --- Options de police ---
export const FONT_OPTIONS = [
  { value: 'Segoe UI', label: 'Segoe UI' }, { value: 'Arial', label: 'Arial' },
  { value: 'Helvetica', label: 'Helvetica' }, { value: 'Times New Roman', label: 'Times New Roman' },
  { value: 'Georgia', label: 'Georgia' }, { value: 'Courier New', label: 'Courier New' },
];

// --- Options radio ---
export const LOGO_SIZES = ['petit', 'moyen', 'grand'];
export const LOGO_POSITIONS = ['gauche', 'centre', 'droite'];
export const HEADER_POSITIONS = ['standard', 'compact', 'etendu'];
export const ADDRESS_POSITIONS = ['gauche', 'droite'];

// --- Conditions de paiement (facture) ---
export const CONDITIONS_PAIEMENT = [
  { value: 'comptant', label: 'Comptant' },
  { value: '30 jours', label: '30 jours' },
  { value: '45 jours', label: '45 jours fin de mois' },
  { value: '60 jours', label: '60 jours' },
];

// --- Ligne vide facture ---
export const createEmptyLigne = () => ({
  id: Date.now(), designation: '', quantite: 1, prixUnitaire: 0, tva: 20, remise: 0,
});

// --- Email templates ---
export const EMAIL_TEMPLATES = [
  { id: 'new-quote', name: 'New quote', description: 'Nouveau devis' },
  { id: 'send-quote-reminders', name: 'Send quote reminders', description: 'Rappel de devis' },
  { id: 'new-order', name: 'New order', description: 'Nouvelle commande' },
  { id: 'new-delivery-note', name: 'New delivery note', description: 'Nouveau bon de livraison' },
  { id: 'new-invoice', name: 'New invoice', description: 'Nouvelle facture' },
  { id: 'recurring-invoices-templates', name: 'Recurring invoices templates', description: 'Facture récurrente' },
  { id: 'send-invoice-reminders', name: 'Send invoice reminders', description: 'Rappel de paiement' },
  { id: 'send-invoice-reminders-2', name: 'Send invoice reminders', description: 'Rappel de facture à venir' },
];

// --- Unités de mesure ---
export const UNITES_MESURE = [
  { nom: 'Gramme', abreviation: 'g', categorie: 'Articles', decimales: 2, active: true },
  { nom: 'Heure', abreviation: 'h', categorie: 'Services', decimales: 2, active: true },
  { nom: 'Jour', abreviation: 'jours', categorie: 'Services', decimales: 1, active: true },
  { nom: 'Kilogramme', abreviation: 'kg', categorie: 'Articles', decimales: 2, active: true },
  { nom: 'Kilomètre', abreviation: 'km', categorie: 'Articles', decimales: 2, active: true },
  { nom: 'Litre', abreviation: 'L', categorie: 'Articles', decimales: 2, active: true },
  { nom: 'Mois', abreviation: 'mois', categorie: 'Services', decimales: 1, active: true },
  { nom: 'Mètre', abreviation: 'm', categorie: 'Articles', decimales: 2, active: true },
  { nom: 'Mètre carré', abreviation: 'm²', categorie: 'Articles', decimales: 2, active: true },
  { nom: 'Non précisé', abreviation: '', categorie: 'Articles et services', decimales: 0, active: true },
];
