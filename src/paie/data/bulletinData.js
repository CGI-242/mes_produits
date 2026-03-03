/* ========================================
   DONNEES BULLETIN DU SALARIE - Motua+
   Constantes pour le composant BulletinSalarie
   ======================================== */

// Elements de remuneration (tableau droite)
export const ELEMENTS_REMUNERATION = [
  { id: 'rappel_salaire', label: 'Rappel de salaire', hasHelp: true, defaultValue: '0,00' },
  { id: 'prime_nuit', label: 'Prime travailleur de nuit', hasHelp: false, defaultValue: '0,00' },
  { id: 'assiette_minimum', label: 'Assiette minimum (assiette minimum de cotisations)', hasHelp: true, defaultValue: '0,000' },
  { id: 'minimum_conventionnel', label: 'Minimum conventionnel (SMC temps plein)', hasHelp: true, defaultValue: '0,000' },
  { id: 'prime_exceptionnelle', label: 'Prime exceptionnelle', hasHelp: true, defaultValue: '0,00' },
  { id: 'prime_production', label: 'Prime de production', hasHelp: true, defaultValue: '0,00' },
  { id: 'prime_13e_mois', label: 'Prime de treizième mois mensuelle', hasHelp: true, defaultValue: '0,00' },
  { id: 'acompte_salaire', label: 'Acompte sur salaire', hasHelp: false, defaultValue: '0,00' },
  { id: 'nb_titres_restaurant', label: 'Nombre de titres restaurant', hasHelp: false, defaultValue: '0' },
  { id: 'indemnite_transport', label: 'Indemnité transport', hasHelp: false, defaultValue: '0,00' },
];

// Valeurs de reference (Info remuneration temps plein)
export const VALEURS_REFERENCE = [
  { id: 'smic_mensuel', label: 'SMIC Mensuel Temps plein (151h67)', hasHelp: true, defaultValue: '1823,07', unite: 'EUR' },
  { id: 'smc_mensuel', label: 'Salaire Minimum Conventionnel (SMC) Temps plein (151h67)', hasHelp: true, defaultValue: '0,00', unite: 'EUR' },
  { id: 'gar_theorique', label: 'Garantie Annuelle de Rémunération théorique conventionnelle', hasHelp: true, defaultValue: '0,00', unite: 'EUR' },
  { id: 'gmr_theorique', label: 'Garantie Mensuelle de Rémunération théorique conventionnelle', hasHelp: true, defaultValue: '0,00', unite: 'EUR' },
];

// Egalite Femmes/Hommes
export const EGALITE_FH_FIELDS = [
  { id: 'equiv_tp_remuneration', label: 'Équivalent temps plein mois par mois pour calcul de la rémunération en temps plein', type: 'text', defaultValue: '1,000' },
  { id: 'equiv_tp_effectifs', label: 'Équivalent temps plein mois par mois pour condition de prise en compte dans les effectifs', type: 'text', defaultValue: '1,000' },
  { id: 'augmentation_individuelle', label: 'Augmentation Individuelle', type: 'select', defaultValue: 'Non', options: ['Non', 'Oui'] },
  { id: 'augmentation_collective', label: 'Augmentation Collective', type: 'select', defaultValue: 'Non', options: ['Non', 'Oui'] },
  { id: 'promotion', label: 'Promotion', type: 'select', defaultValue: 'Non', options: ['Non', 'Oui'] },
  { id: 'retour_conge_maternite', label: 'Retour de congé maternité / adoption', type: 'select', defaultValue: 'Non', options: ['Non', 'Oui'] },
];

// Lignes de bulletin - Vue clarifiee
export const LIGNES_BULLETIN_CLARIFIEE = [
  { code: '', libelle: '', base: '', tauxSal: '', montantSal: '', tauxPat: '', montantPat: '', isSeparator: true },
  { code: '', libelle: 'Total Brut', base: '', tauxSal: '', montantSal: '', tauxPat: '', montantPat: '', isTotal: true },
  { code: '', libelle: '', base: '', tauxSal: '', montantSal: '', tauxPat: '', montantPat: '', isSeparator: true },
  { code: '', libelle: 'Total des cotisations et contributions sociales', base: '', tauxSal: '', montantSal: '', tauxPat: '', montantPat: '', isTotal: true },
  { code: 'N99130', libelle: 'Montant Net social', base: '', tauxSal: '', montantSal: '', tauxPat: '', montantPat: '' },
  { code: 'N99120', libelle: 'Net à payer avant impôt', base: '', tauxSal: '', montantSal: '', tauxPat: '', montantPat: '' },
  { code: '', libelle: 'Montant net imposable', base: '', tauxSal: '', montantSal: '', tauxPat: '', montantPat: '' },
  { code: '', libelle: 'Montant net des heures compl/suppl exonérées', base: '', tauxSal: '', montantSal: '', tauxPat: '', montantPat: '' },
  { code: 'N91100', libelle: "Impôt sur le revenu prélevé à la source (taux d'imposition calculé selon barème)", base: '', tauxSal: '', montantSal: '', tauxPat: '', montantPat: '' },
];

// Lignes de bulletin - Vue detaillee (with section headers in CAPS)
export const LIGNES_BULLETIN_DETAILLEE = [
  { libelle: 'BRUT', isSection: true },
  { libelle: 'TOTAL BRUT', montantSal: '0,00', isTotal: true },
  { isSeparator: true },
  { libelle: 'COTISATIONS ET CONTRIBUTIONS SOCIALES OBLIGATOIRES', isSection: true },
  { libelle: 'TOTAL COTISATIONS ET CONTRIBUTIONS SOCIALES OBLIGATOIRES', montantSal: '0,00', montantPat: '0,00', isTotal: true },
  { isSeparator: true },
  { libelle: 'MONTANT NET SOCIAL', montantSal: '0,00', isTotal: true },
  { isSeparator: true },
  { libelle: 'MONTANT NET A PAYER AVANT IMPOT SUR LE REVENU', montantSal: '0,00', isTotal: true },
  { isSeparator: true },
  { libelle: 'IMPOT SUR LE REVENU', isSection: true },
  { code: 'P100', libelle: 'Montant net imposable', cumulAnnuel: '0,00' },
  { code: 'P200', libelle: 'Montant net des HC/HS/RTT exonérées', cumulAnnuel: '0,00' },
  { libelle: 'IMPOT SUR LE REVENU PRELEVE A LA SOURCE', isSection: true },
  { code: 'N91100', libelle: "Impôt sur le revenu prélevé à la source (taux d'imposition calculé selon barème)", tauxSal: '0,0000', montantSal: '0,00' },
  { libelle: 'TOTAL IMPOT SUR LE REVENU PRELEVE A LA SOURCE', montantSal: '0,00', cumulAnnuel: '0,00', isTotal: true },
  { libelle: 'MONTANT NET A PAYER (en Euros)', montantSal: '0,00', isTotal: true },
  { libelle: 'TOTAL VERSE PAR L\'EMPLOYEUR', montantSal: '0,00', montantPat: '0,00', isTotal: true },
];

// Avertissements bulletin
export const AVERTISSEMENTS_BULLETIN = [
  'Nous vous conseillons de renseigner les congés antérieurs de votre salarié',
  'La base des cotisations ne peut pas être inférieure au montant de la rémunération minimale légale (le Smic) ou conventionnelle (le SMC) si celui-ci est plus favorable. En complément à cette vérification de l\'assiette, paramétrez votre comparatif Salaire / SMIC / SMC depuis le menu Dossier - Personnalisation - Garantie de rémunération - Comparatif Salaire /SMIC /SMC.',
];

// Erreurs controle (modale d'avertissement)
export const ERREURS_CONTROLE_ETABLISSEMENT = [
  'Taux de la cotisation Accident du Travail',
  'Organisme de recouvrement des cotisations de Sécurité Sociale',
  'Organisme de recouvrement des cotisations de retraite',
];

// Modes de paiement
export const MODES_PAIEMENT = ['Virement', 'Chèque', 'Espèces'];

// Boutons d'action du bulletin
export const BULLETIN_ACTION_BUTTONS = [
  { id: 'modifier', label: 'Modifier', variant: 'solid' },
  { id: 'calculer', label: 'Calculer', variant: 'outline' },
  { id: 'imprimer', label: 'Imprimer', variant: 'outline' },
  { id: 'vue-clarifiee', label: 'Vue clarifiée', variant: 'outline' },
  { id: 'vue-detaillee', label: 'Vue détaillée', variant: 'outline' },
  { id: 'fiche-individuelle', label: 'Fiche individuelle', variant: 'outline' },
];

// Toolbar icons for bulletin
export const BULLETIN_TOOLBAR_ICONS = [
  { icon: 'people', tooltip: 'Préparation multi-salariés' },
  { icon: 'list', tooltip: 'Accéder à la liste des salariés' },
  { icon: 'user', tooltip: 'Fiche salarié' },
  { icon: 'settings', tooltip: 'Paramétrage' },
  { icon: 'calendar', tooltip: 'Saisie des absences' },
  { icon: 'clock', tooltip: 'Saisie des éléments' },
  { icon: 'arrow-right', tooltip: 'Sortie du salarié' },
];
