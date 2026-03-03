// ========== DONNÉES CONFIGURATION ET PAGES ==========

// --- Configuration de pages ---
export const LIST_PAGE_CONFIGS = {
  devis: {
    title: 'Devis', createLabel: 'Créer', hasConfigDropdown: true,
    columns: ['Statut', 'Date du devis', 'Numéro de devis', 'Référence', 'Code client', 'Client', 'Total', 'Base imposable', 'Modifier', 'Supprimer'],
  },
  commandes: {
    title: 'Commandes', createLabel: 'Créer', hasConfigDropdown: true,
    columns: ['Statut', 'Date de commande', 'Numéro de comma...', 'Référence', 'Code client', 'Client', 'Total', 'Base imposable', 'Modifier', 'Supprimer'],
  },
  'bons-livraison': {
    title: 'Bon de livraison', createLabel: 'Créer', hasConfigDropdown: true,
    columns: ['Statut', 'Date du bon de livraison', 'Numéro du bon de livraison', 'Référence', 'Code client', 'Client', 'Total', 'Base imposable', 'Supprimer'],
  },
  'factures-vente': {
    title: 'Factures de vente', createLabel: 'Créer', hasConfigDropdown: true, hasBanner: true, hasDateFilters: true,
    columns: ['Statut', 'Date de la facture', 'Numéro de facture', 'Référence', 'Code client', 'Client', 'Total', 'Base imposable', 'Montant dû', 'Type', 'Modifier', 'Supprimer'],
  },
  'factures-recurrentes': {
    title: 'Factures récurrentes', subtitle: 'Gérez et suivez les factures récurrentes que vous créez pour vos clients.',
    createLabel: 'Créer', hasConfigDropdown: true,
    columns: ['Client', 'Périodicité', 'Date de début', 'Date de fin', 'Récurrences', 'Date de la prochaine facture', 'Total de la facture', 'Base imposable', 'Statut', 'Modifier', 'Actions'],
  },
  'factures-achat': {
    title: "Factures d'achat", subtitle: "Ajoutez vos factures d'achat dans votre comptabilité en téléchargeant un fichier PDF ou une image ou en les ajoutant manuellement.",
    hasDropZone: true,
    columns: ['Nom du fichier', 'Statut', 'Description', 'Fourniss...', 'Date de facture', 'Numéro de fact...', 'Total', 'Montant dû', "Date d'échéa...", 'Modifier', 'Actions'],
  },
  clients: {
    title: 'Clients', createLabel: 'Créer',
    columns: ['Code client', 'Raison sociale', 'Contact', 'E-mail', 'Téléphone', 'Ville', 'Solde', 'Modifier', 'Supprimer'],
  },
  fournisseurs: {
    title: 'Fournisseurs', createLabel: 'Créer',
    columns: ['Code fournisseur', 'Raison sociale', 'Contact', 'E-mail', 'Téléphone', 'Ville', 'Solde', 'Modifier', 'Supprimer'],
  },
  salaries: {
    title: 'Salariés', createLabel: 'Créer',
    columns: ['Code salarié', 'Nom', 'Prénom', 'E-mail', 'Téléphone', 'Poste', 'Modifier', 'Supprimer'],
  },
  'articles-list': {
    title: 'Articles', createLabel: 'Créer',
    columns: ['Code article', 'Désignation', 'Type', 'Prix de vente HT', '% TVA', 'Unité', 'Actif', 'Modifier', 'Supprimer'],
  },
  'prix-remises': {
    title: 'Prix et remises', createLabel: 'Créer',
    columns: ['Client', 'Article', 'Type de remise', 'Valeur', 'Date de début', 'Date de fin', 'Modifier', 'Supprimer'],
  },
  'mouvements-bancaires': {
    title: 'Mouvements bancaires',
    columns: ['Date', 'Libellé', 'Débit', 'Crédit', 'Solde', 'Rapproché', 'Actions'],
  },
  'banques-caisses-list': {
    title: 'Banques / Caisses', createLabel: 'Créer',
    columns: ['Intitulé', 'Type', 'Journal', 'Compte général', 'IBAN', 'Devise', 'Actif', 'Modifier', 'Supprimer'],
  },
  'saisie-ecritures': {
    title: 'Saisie des écritures', createLabel: 'Nouvelle écriture',
    columns: ['Date', 'Journal', 'N° pièce', 'Compte', 'Libellé', 'Débit', 'Crédit', 'Actions'],
  },
  'lettrage-tiers': {
    title: 'Lettrage - Tiers',
    columns: ['Date', 'N° pièce', 'Tiers', 'Libellé', 'Débit', 'Crédit', 'Lettre', 'Actions'],
  },
  'lettrage-comptes-generaux': {
    title: 'Lettrage - Comptes généraux',
    columns: ['Date', 'N° pièce', 'Compte', 'Libellé', 'Débit', 'Crédit', 'Lettre', 'Actions'],
  },
  'cloture-exercice': {
    title: "Clôture de l'exercice",
    columns: ['Exercice', 'Date de début', 'Date de fin', 'Statut', 'Actions'],
  },
  'cloture-periodique': {
    title: 'Clôture périodique',
    columns: ['Période', 'Date de début', 'Date de fin', 'Statut', 'Actions'],
  },
  fec: { title: 'FEC', columns: ['Exercice', 'Date de génération', 'Fichier', 'Statut', 'Actions'] },
  'fec-provisoire': { title: 'FEC provisoire', columns: ['Exercice', 'Date de génération', 'Fichier', 'Statut', 'Actions'] },
};

// --- Configuration dropdown items ---
export const CONFIG_DROPDOWN_ITEMS = [
  { id: 'ventes-et-achats', label: 'Ventes et achats' },
  { id: 'preferences-documents', label: 'Préférences de documents' },
  { id: 'articles-et-services', label: 'Articles et services' },
  { id: 'modeles-email', label: "Modèles d'e-mail" },
];

// --- États page sections ---
export const ETATS_SECTIONS = [
  { title: 'États financiers', items: [
    { id: 'bilan', label: 'Bilan', description: 'Générez un aperçu des actifs et passifs pour une période déterminée.' },
    { id: 'compte-resultat', label: 'Compte de résultat', description: "Générez une vue d'ensemble des revenus, des coûts et des dépenses encourus au cours d'un exercice ou d'une période de votre choix." },
  ]},
  { title: 'États de la comptabilité générale', items: [
    { id: 'journaux', label: 'Journaux', description: "Générez un aperçu des écritures saisies dans un ou plusieurs de vos journaux pour une période déterminée." },
    { id: 'grand-livre', label: 'Grand-livre', description: 'Générez un aperçu des mouvements sur vos comptes généraux pour une période déterminée.' },
    { id: 'balance-generale', label: 'Balance générale', description: 'Générez un aperçu des soldes de vos comptes généraux et comparez-les aux valeurs cumulées pour une période déterminée.' },
  ]},
  { title: 'États des tiers', items: [
    { id: 'grand-livre-tiers', label: 'Grand-livre des tiers', description: 'Générez un aperçu des mouvements sur les comptes généraux associés à des tiers pour une période déterminée.' },
    { id: 'balance-tiers', label: 'Balance des tiers', description: 'Générez un aperçu des soldes des comptes de tiers et comparez-les avec les valeurs cumulées pour une période déterminée.' },
    { id: 'echeancier', label: 'Échéancier', description: "Générez une vue d'ensemble des règlements en attente pour les clients et les fournisseurs et identifiez facilement les impayés." },
    { id: 'balance-agee', label: 'Balance âgée', description: "Générez une vue d'ensemble des règlements en attente pour les clients et les fournisseurs et déterminez les montants dus et leurs échéances." },
  ]},
  { title: 'Autres états', items: [
    { id: 'details-factures', label: 'Détails des factures', description: "Générez une vue d'ensemble du détail de vos écritures liées à vos factures et identifiez facilement toute information manquante." },
  ]},
  { title: 'Gestion des fichiers', items: [
    { id: 'gestion-fichiers', label: 'Gestion des fichiers', description: 'Importez et gérez les fichiers de votre entreprise.' },
  ]},
  { title: 'Exportations', items: [
    { id: 'export-expert-1', label: 'Exportation pour un expert-comptable', description: 'Préparez et téléchargez les données comptables de votre entreprise. Transmettez alors le fichier téléchargé à votre expert-comptable.' },
    { id: 'export-expert-2', label: 'Exportation pour un expert-comptable', description: 'Préparez et téléchargez les données de votre entreprise pour les exercices sélectionnés. Transmettez alors le fichier téléchargé à votre contrôleur fiscal.' },
  ]},
];

// --- Configuration page sections ---
export const CONFIGURATION_SECTIONS = [
  { title: 'Entreprise', items: [
    { id: 'gestion-entreprise', label: "Gestion de l'entreprise", description: "Configurez les informations principales de votre entreprise telles que ses contacts, ses obligations légales et les e-mails." },
    { id: 'numerotation-sequentielle', label: 'Numérotation séquentielle', description: 'Organisez vos écritures, vos documents de vente et vos tiers grâce à la numérotation séquentielle.' },
  ]},
  { title: 'Conformité réglementaire', items: [
    { id: 'verif-anti-fraude', label: 'Vérification anti-fraude des factures', description: '' },
    { id: 'facturation-electronique', label: 'Facturation électronique', description: 'Configurez la facturation électronique pour gérer vos factures en conformité avec la réglementation fiscale.' },
  ]},
  { title: 'Comptabilité', items: [
    { id: 'params-comptabilite', label: 'Paramètres de la comptabilité', description: 'Paramétrez les comptes par défaut pour vos clients et fournisseurs. Ainsi que les comptes de ventes, de TVA déductible et collectée qui vous permettront ensuite de configurer les taux de TVA.' },
    { id: 'plan-comptable', label: 'Plan comptable', description: 'Gérez vos comptes généraux et consultez les informations qui y sont associées.' },
    { id: 'config-journaux', label: 'Journaux', description: "Configurez les journaux dont vous aurez besoin pour enregistrer vos écritures." },
    { id: 'exercices', label: 'Exercices', description: 'Créez vos exercices et définissez leur durée.' },
    { id: 'taux-tva', label: 'Taux de TVA', description: 'Consultez les différents taux de TVA disponibles.' },
  ]},
  { title: 'Banque', items: [
    { id: 'automatisation-bancaire', label: 'Automatisation bancaire', description: 'Configurez des règles permettant de générer des suggestions pendant la réconciliation.' },
  ]},
  { title: 'Ventes et achats', items: [
    { id: 'config-ventes-achats', label: 'Ventes et achats', description: 'Configurez vos préfixes et vos préférences de flux de travail pour les documents de vente et d\'achat.' },
    { id: 'config-pref-documents', label: 'Préférences de documents', description: 'Personnalisez les informations figurant dans vos documents de vente.' },
    { id: 'config-articles-services', label: 'Articles et services', description: 'Gérez les groupes de taxes et les unités de mesures pour vos articles et services.' },
    { id: 'config-modeles-email', label: "Modèles d'e-mail", description: "Créez des modèles d'e-mail pour vos documents de vente et rappels." },
  ]},
  { title: 'Tiers', items: [
    { id: 'conditions-paiement', label: 'Conditions de paiement', description: 'Définissez les délais, les termes et modes de paiements pour vos clients et fournisseurs.' },
    { id: 'modes-paiement', label: 'Modes de paiement', description: "Déterminez les options de paiement associées à votre entreprise." },
  ]},
];
