/* ========================================
   DONNEES SAISIE DES ELEMENTS - Motua+
   Constantes pour la page Saisie des elements
   ======================================== */

// Icones de la barre d'outils
export const TOOLBAR_ICONS = [
  { name: 'people', title: 'Salariés' },
  { name: 'list', title: 'Liste' },
  { name: 'gear', title: 'Paramètres' },
  { name: 'person', title: 'Utilisateur' },
  { name: 'calendar', title: 'Calendrier' },
  { name: 'bell', title: 'Notifications' },
  { name: 'chevron-right', title: 'Suivant' },
];

// Boutons d'action
export const ACTION_BUTTONS = [
  { id: 'modifier', label: 'Modifier', variant: 'solid' },
  { id: 'calculer', label: 'Calculer', variant: 'outline' },
  { id: 'imprimer', label: 'Imprimer', variant: 'outline' },
  { id: 'vue_clarifiee', label: 'Vue clarifiée', variant: 'outline' },
  { id: 'vue_detaillee', label: 'Vue détaillée', variant: 'outline' },
  { id: 'fiche_individuelle', label: 'Fiche individuelle', variant: 'outline' },
];

// En-tetes du tableau des elements
export const TABLE_HEADERS = [
  { id: 'element', label: 'Élément', align: 'left' },
  { id: 'valeur', label: 'Valeur', align: 'right' },
  { id: 'unite', label: 'Unité', align: 'center' },
  { id: 'report', label: 'Report', align: 'center' },
  { id: 'valeur_initiale', label: 'Valeur initiale', align: 'right' },
];

// Periode par defaut
export const PERIODE_DEFAULTS = {
  du: '01/01/2026',
  au: '31/01/2026',
  paiementLe: '31/01/2026',
};

// Categories de saisie des elements (accordeons)
export const SAISIE_CATEGORIES = [
  {
    id: 'donnees_salarie',
    label: 'Données salarié Bulletin',
    hasHelp: false,
    elements: []
  },
  {
    id: 'assurance_chomage',
    label: 'Assurance chômage - Taux Bonus / Malus',
    hasHelp: true,
    elements: []
  },
  {
    id: 'parametrage_dsn',
    label: 'Paramétrage DSN',
    hasHelp: false,
    elements: []
  },
  {
    id: 'comparatif_salaire',
    label: 'Comparatif Salaire / SMC / SMIC',
    hasHelp: true,
    elements: []
  },
  {
    id: 'smc_assiette',
    label: 'SMC / Assiette minimum de cotisations',
    hasHelp: false,
    elements: []
  },
  {
    id: 'gar',
    label: 'Garantie Annuelle de Rémunération (GAR)',
    hasHelp: true,
    elements: []
  },
  {
    id: 'gmr',
    label: 'Garantie Mensuelle de Rémunération (GMR)',
    hasHelp: true,
    elements: []
  },
  {
    id: 'majoration_heures',
    label: "Majoration d'heures",
    hasHelp: true,
    elements: []
  },
  {
    id: 'heures_sup',
    label: 'Heures supplémentaires / complémentaires',
    hasHelp: false,
    elements: []
  },
  {
    id: 'heures_pied',
    label: 'Heures Pied de bulletin',
    hasHelp: false,
    elements: []
  },
  {
    id: 'conges_payes',
    label: 'Congés payés',
    hasHelp: true,
    elements: []
  },
  {
    id: 'rtt',
    label: 'RTT',
    hasHelp: false,
    elements: []
  },
  {
    id: 'indemnisation_absences',
    label: 'Indemnisation absences congés,...',
    hasHelp: false,
    elements: []
  },
  {
    id: 'gestion_absences_heures',
    label: 'Gestion des absences en heures réelles',
    hasHelp: true,
    elements: []
  },
  {
    id: 'maladie_ma',
    label: 'Maladie (MA) - Évaluation des IJSS et indemnisation des absences',
    hasHelp: false,
    elements: []
  },
  {
    id: 'maternite_mat',
    label: 'Maternité, paternité (MAT, PAT) - Évaluation des IJSS et indemnisation des absences',
    hasHelp: false,
    elements: []
  },
  {
    id: 'accident_travail_atv',
    label: 'Accident de travail (ATV) - Évaluation des IJSS et indemnisation des absences',
    hasHelp: false,
    elements: []
  },
  {
    id: 'accident_trajet_atj',
    label: 'Accident de trajet (ATJ) - Évaluation des IJSS et indemnisation des absences',
    hasHelp: false,
    elements: []
  },
  {
    id: 'maladie_pro_map',
    label: 'Maladie professionnelle (MAP) - Évaluation des IJSS et indemnisation des absences',
    hasHelp: false,
    elements: []
  },
  {
    id: 'temps_partiel_mtt',
    label: 'Temps partiel thérapeutique (MTT) - Évaluation des IJSS et indemnisation des absences',
    hasHelp: true,
    elements: []
  },
  {
    id: 'indemnisation_intemperies',
    label: 'Indemnisation intempéries',
    hasHelp: false,
    elements: []
  },
  {
    id: 'activite_partielle',
    label: 'Indemnisation Activité Partielle (AP) et Activité Partielle de Longue Durée (APLD)',
    hasHelp: true,
    elements: []
  },
  {
    id: 'primes_courantes',
    label: 'Primes courantes',
    hasHelp: false,
    elements: []
  },
  {
    id: 'primes_periodiques',
    label: 'Primes périodiques',
    hasHelp: false,
    elements: []
  },
  {
    id: 'primes_conventionnelles',
    label: 'Primes, majorations et indemnités conventionnelles',
    hasHelp: true,
    elements: []
  },
  {
    id: 'avantages_nature',
    label: 'Avantages en nature',
    hasHelp: true,
    elements: []
  },
  {
    id: 'cheques_vacances',
    label: 'Chèques Vacances',
    hasHelp: true,
    elements: []
  },
  {
    id: 'pension_invalidite',
    label: 'Pension d\'invalidité imposable / non imposable',
    hasHelp: true,
    elements: []
  },
  {
    id: 'cheques_cadeaux',
    label: 'Chèques cadeaux et bons d\'achat',
    hasHelp: false,
    elements: []
  },
  {
    id: 'avances_acomptes',
    label: 'Avances & Acomptes',
    hasHelp: false,
    elements: []
  },
  {
    id: 'frais_pro',
    label: 'Frais professionnels',
    hasHelp: false,
    elements: []
  },
  {
    id: 'repas',
    label: 'Repas',
    hasHelp: false,
    elements: []
  },
  {
    id: 'trajets',
    label: 'Trajets',
    hasHelp: true,
    elements: []
  },
  {
    id: 'transport',
    label: 'Transport',
    hasHelp: false,
    elements: []
  },
  {
    id: 'remboursement_transport_param',
    label: 'Remboursement Transport - Paramétrage',
    hasHelp: true,
    elements: []
  },
  {
    id: 'remboursement_transport_idf',
    label: 'Remboursement Transport - Île de France',
    hasHelp: false,
    elements: []
  },
  {
    id: 'remboursement_transport_bordeaux',
    label: 'Remboursement Transport - Bordeaux',
    hasHelp: false,
    elements: []
  },
  {
    id: 'remboursement_transport_lyon',
    label: 'Remboursement Transport - Lyon',
    hasHelp: false,
    elements: []
  },
  {
    id: 'frais_transport_fmd',
    label: 'Frais de transport personnel, forfait mobilités durables',
    hasHelp: true,
    elements: []
  },
  {
    id: 'grands_deplacements',
    label: "Grands déplacements (Nuit d'hôtel, découcher, ...)",
    hasHelp: false,
    elements: []
  },
  {
    id: 'teletravail',
    label: 'Télétravail',
    hasHelp: false,
    elements: []
  },
  {
    id: 'taxes_allegements',
    label: 'Taxes, allègements et exonérations',
    hasHelp: true,
    elements: []
  },
  {
    id: 'reduction_pompiers',
    label: 'Réduction sapeurs-pompiers volontaires',
    hasHelp: true,
    elements: []
  },
  {
    id: 'participation_interessement',
    label: 'Participation, Intéressement, Abondement',
    hasHelp: false,
    elements: []
  },
  {
    id: 'cp_rtt_perco',
    label: 'Congés payés/RTT sur PERCO (Plan épargne retraite collectif)',
    hasHelp: false,
    elements: []
  },
  {
    id: 'regularisations_cotisations',
    label: 'Régularisations cotisations',
    hasHelp: false,
    elements: []
  },
  {
    id: 'cpf',
    label: 'Compte personnel de formation',
    hasHelp: false,
    elements: []
  },
  {
    id: 'indemnites_km',
    label: 'Indemnités Kilométriques (barème fiscal)',
    hasHelp: true,
    elements: []
  },
  {
    id: 'reintegrations',
    label: 'Réintégrations Sociales et Fiscales',
    hasHelp: false,
    elements: []
  },
  {
    id: 'retraite_cotisation_definie',
    label: 'Retraite supplémentaire à cotisation définie',
    hasHelp: true,
    elements: []
  },
  {
    id: 'retraite_art83',
    label: 'Retraite supplémentaire (article 83)',
    hasHelp: true,
    elements: []
  },
  {
    id: 'complementaires_sante',
    label: 'Complémentaires Santé - Mutuelles obligatoires et facultatives',
    hasHelp: false,
    elements: []
  },
  {
    id: 'prelevement_source',
    label: 'Prélèvement à la source',
    hasHelp: false,
    elements: []
  },
  {
    id: 'depart_soumises',
    label: 'Départ du salarié (indemnités soumises à cotisations)',
    hasHelp: true,
    elements: [
      { id: 'ind_rupture_conv_non_imp', label: 'Indemnité de rupture conventionnelle non imposable et soumise à cotisations et CSG/CRDS', hasHelp: true, defaultValue: '0,00', unite: 'EUR' },
      { id: 'ind_rupture_conv_imp', label: 'Indemnité de rupture conventionnelle imposable et soumise à cotisations et CSG/CRDS', hasHelp: true, defaultValue: '0,00', unite: 'EUR' },
      { id: 'ind_rupture_conv_csg', label: 'Indemnités de rupture conventionnelle non imposables et soumises à CSG/CRDS uniquement', hasHelp: true, defaultValue: '0,00', unite: 'EUR' },
      { id: 'ind_forfait_conciliation_soumise', label: "Montant de l'indemnité forfaitaire de conciliation soumise à cotisations", hasHelp: false, defaultValue: '0,00', unite: 'EUR' },
      { id: 'ind_forfait_conciliation_non_imp', label: "Montant de l'indemnité forfaitaire de conciliation soumise à cotisations et non imposable", hasHelp: false, defaultValue: '0,00', unite: 'EUR' },
      { id: 'ind_rupture_conv_obsolete', label: 'NE PLUS UTILISER - Indemnités de rupture conventionnelle non imposables et soumises', hasHelp: true, defaultValue: '0,00', unite: 'EUR' },
    ]
  },
  {
    id: 'depart_non_soumises',
    label: 'Départ du salarié (indemnités non soumises à cotisations)',
    hasHelp: false,
    elements: []
  },
];
