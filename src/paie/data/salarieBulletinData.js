/* ========================================
   DONNEES BULLETIN SALARIE - Motua+
   Constantes specifiques aux parametres du bulletin
   ======================================== */

// Elements du bulletin (donnees du salarie) - 11 toggles
export const ELEMENTS_BULLETIN_SALARIE = [
  { id: 'smic_conventionnel', label: 'Si le Salaire Minimum Conventionnel est inférieur au SMIC, voulez-vous appliquer le SMIC ?', hasHelp: true, defaultValue: false },
  { id: 'complementaire_sante', label: 'Ce salarié adhère à la complémentaire frais de santé', hasHelp: true, defaultValue: false },
  { id: 'versement_sante', label: 'Ce salarié bénéficie-t-il du versement santé ?', hasHelp: true, defaultValue: false },
  { id: 'allegement_general', label: "Le salarié bénéficie de l'allègement général (RGDJ ou RGCP) et/ou de l'exonération aide à domicile ?", hasHelp: true, defaultValue: true },
  { id: 'taux_abattement', label: "Taux d'abattement professionnel", hasHelp: true, type: 'percent', defaultValue: '0' },
  { id: 'dfs_indemnites', label: 'Appliquez la DFS avec les indemnités forfaitaires ?', hasHelp: true, defaultValue: false },
  { id: 'taxe_salaires', label: 'La taxe sur les salaires s\'applique-t-elle ?', hasHelp: true, defaultValue: false },
  { id: 'cits', label: 'Calculer la rémunération éligible au CITS ?', hasHelp: true, defaultValue: false },
  { id: 'multi_employeurs', label: 'Le salarié est-il multi employeurs ?', hasHelp: true, defaultValue: false },
  { id: 'base_heures_pied', label: 'Base des heures de pied du bulletin - Oui pour Heures ouvrées / Non pour Horaire salarié', hasHelp: true, defaultValue: false },
  { id: 'prime_anciennete', label: "Voulez-vous calculer une prime d'ancienneté pour ce salarié ?", hasHelp: true, defaultValue: true },
  { id: 'avantage_nourriture_apprenti', label: "Avantage nature nourriture inclus dans le salaire de base apprenti ?", hasHelp: true, defaultValue: true },
  { id: 'valorisation_taux_absences', label: "Valorisation du taux des absences : 'Oui' pour Heures moyennes, 'Non' pour Heures réelles", hasHelp: true, defaultValue: true },
  { id: 'prime_anciennete_heures_sup', label: "Le calcul de la prime d'ancienneté inclut-il les Hres Supp et Comp. (hors heures mensualisées) ?", hasHelp: true, defaultValue: false },
  { id: 'exo_assedic', label: "Exonération d'Assurance Chômage (ex : gérant)", hasHelp: false, type: 'text', defaultValue: '' },
  { id: 'cotiser_formation_cdd', label: "Ce salarié doit-il cotiser à la formation CFF-CDD ?", hasHelp: true, defaultValue: true },
  { id: 'taxe_apprentissage', label: "Appliquer la taxe d'apprentissage ?", hasHelp: true, defaultValue: true },
];

// Sections accordeons des parametres du bulletin
export const SECTIONS_BULLETIN = [
  {
    id: 'options_impression',
    label: "Options d'impression complémentaires",
    elements: [
      { id: 'exclure_net_social', label: "Le Montant Net social doit-il être exclu des bulletins de paye ?", hasHelp: true, defaultValue: false },
    ],
  },
  {
    id: 'cadre_forfait_jours',
    label: 'Cadre au forfait jours',
    elements: [
      { id: 'nb_jours_forfait', label: "Nombre de jours moyens pour la valorisation des absences pour les salariés au forfait jours", hasHelp: false, type: 'text', defaultValue: '21.667' },
      { id: 'valorisation_absences_forfait', label: "Valorisation des absences en jours moyens pour les salariés au forfait jours ?", hasHelp: true, defaultValue: false },
      { id: 'proratisation_plafond_forfait', label: "Proratisation du plafond de la sécurité sociale pour le cadre au forfait jours réduit ?", hasHelp: true, defaultValue: false },
    ],
  },
  {
    id: 'salarie_sans_duree',
    label: 'Salarié sans durée de travail au contrat',
    elements: [
      { id: 'ne_pas_afficher_duree', label: "Ne pas afficher la durée du travail sur le bulletin - Horaire théorique", hasHelp: true, defaultValue: false },
      { id: 'sans_notion_temps', label: "Salarié sans notion de temps de travail", hasHelp: true, defaultValue: false },
    ],
  },
  {
    id: 'reintegrations_fiscales',
    label: 'Réintégrations Fiscales',
    elements: [
      { id: 'calcul_reintegrations', label: "Calcul mensuel des réintégrations fiscales retraite et prévoyance (hors frais de santé) ?", hasHelp: true, defaultValue: false },
    ],
  },
  {
    id: 'prelevement_retenue_source',
    label: 'Prélèvement ou Retenue à la source',
    elements: [
      { id: 'date_depart_etranger', label: "Date de départ du salarié à l'Etranger", hasHelp: false, type: 'date', defaultValue: '' },
      { id: 'date_retour_france', label: "Date de retour du salarié en France", hasHelp: false, type: 'date', defaultValue: '' },
      { id: 'regime_frontalier', label: "Le salarié est-il soumis au régime frontalier ou une Convention Internationale (non soumis au RAS) ?", hasHelp: true, defaultValue: false },
      { id: 'afficher_base_retenue', label: "Afficher la base de la retenue à la source ?", hasHelp: false, defaultValue: false },
    ],
  },
  {
    id: 'infos_conventionnelles',
    label: 'Informations conventionnelles',
    elements: [
      { id: 'remunere_rendement', label: "Le salarié est-il rémunéré exclusivement au rendement ?", hasHelp: true, defaultValue: false },
      { id: 'remunere_commission', label: "Le salarié est-il rémunéré exclusivement à la commission ?", hasHelp: true, defaultValue: false },
      { id: 'majorations_salaires', label: "Voulez-vous calculer les majorations de salaires ?", hasHelp: true, defaultValue: true },
      { id: 'minorations_moins_18', label: "Voulez-vous calculer les minorations de salaires pour les moins de 18 ans ?", hasHelp: true, defaultValue: true },
      { id: 'complement_diff_gar', label: "Le complément différentiel Garantie Annuelle de Rém. est à verser en janvier de l'année suivante ?", hasHelp: true, defaultValue: false },
    ],
  },
  {
    id: 'temps_partiel_temps_plein',
    label: 'Informations temps partiel cotisant temps plein',
    elements: [
      { id: 'cotise_vieillesse_tp', label: "Ce salarié cotise sur la base d'un temps plein sur la vieillesse uniquement ?", hasHelp: true, defaultValue: false },
      { id: 'cotise_vieillesse_retraite_tp', label: "Ce salarié cotise sur la base d'un temps plein sur la vieillesse et la retraite complémentaire ?", hasHelp: true, defaultValue: false },
    ],
  },
  {
    id: 'conges_rtt',
    label: 'Congés payés / RTT',
    elements: [
      { id: 'indemnises_caisse_cp', label: "Les congés sont-ils indemnisés par une caisse de congés payés ?", hasHelp: true, defaultValue: false },
      { id: 'majoration_assiettes_caisse', label: "Appliquer la majoration sur les assiettes de cotisations liées à la Caisse de congés payés", hasHelp: false, defaultValue: false },
      { id: 'apprenti_chomage_intemperies', label: "Apprenti non déclaré pour les congés payés mais devant cotiser au chômage intempéries ?", hasHelp: false, defaultValue: false },
      { id: 'conges_horaire_non_identique', label: "Congés indemnisés par une caisse de congés payés avec horaire non identique chaque jour ?", hasHelp: false, defaultValue: false },
      { id: 'valoriser_absences_cp_heures', label: "Valoriser les absences congés payés en heures (hors secteur BTP) ?", hasHelp: false, defaultValue: false },
      { id: 'proratisation_cp_temps_partiel', label: "Salarié à temps partiel : Voulez-vous appliquer la proratisation pour l'acquisition des congés payés", hasHelp: false, defaultValue: false },
      { id: 'depend_cnetp', label: "Le salarié dépend de la CNETP", hasHelp: false, defaultValue: false },
      { id: 'avantage_logement_cp', label: "Indemnité de congés payés - Avantage en nature logement maintenu pendant les congés payés ?", hasHelp: false, defaultValue: false },
      { id: 'avantage_voiture_cp', label: "Indemnité de congés payés - Avantage en nature voiture maintenu pendant les congés payés ?", hasHelp: false, defaultValue: false },
      { id: 'avantage_nourriture_cp', label: "Indemnité de congés payés - Avantage en nature nourriture maintenu pendant les congés payés ?", hasHelp: false, defaultValue: false },
      { id: 'avantage_nitc_cp', label: "Indemnité de congés payés - Avantage en nature NITC maintenu pendant les congés payés ?", hasHelp: false, defaultValue: false },
      { id: 'avantage_autres_cp', label: "Indemnité de congés payés - Avantage en nature Autres maintenu pendant les congés payés ?", hasHelp: false, defaultValue: false },
      { id: 'nb_jours_rtt', label: "Nombre de jours de RTT acquis par année", hasHelp: false, type: 'text_unit', unit: 'jours', defaultValue: '0.000' },
    ],
  },
  {
    id: 'activite_partielle',
    label: "Paramètre Activité Partielle (AP) et Activité Partielle de Longue Durée (APLD)",
    elements: [
      { id: 'type_activite_partielle', label: "Type d'activité partielle ou d'activité partielle de longue durée à appliquer", hasHelp: false, type: 'text', defaultValue: '2' },
    ],
  },
  {
    id: 'msa',
    label: 'Paramètres - MSA',
    elements: [
      { id: 'cotisation_adefa', label: "Soumis à la cotisation ADEFA ?", hasHelp: false, defaultValue: false },
      { id: 'cotisation_arefa', label: "Soumis à la cotisation AREFA ?", hasHelp: false, defaultValue: false },
      { id: 'cotisation_aef_bourse', label: "Soumis à la cotisation AEF Bourse à l'emploi ?", hasHelp: false, defaultValue: false },
      { id: 'cotisation_aef_cesa_cuma', label: "Soumis à la cotisation AEF CESA Cultures-loisirs CUMA ?", hasHelp: false, defaultValue: false },
      { id: 'cotisation_aef_cesa', label: "Soumis à la cotisation AEF CESA Cultures-loisirs ?", hasHelp: false, defaultValue: false },
      { id: 'cotisation_aef_horticulture', label: "Soumis à la cotisation AEF CESA Cultures-loisirs Horticulture ?", hasHelp: false, defaultValue: false },
      { id: 'cotisation_anefa', label: "Soumis à la cotisation ANEFA ?", hasHelp: false, defaultValue: true },
      { id: 'cotisation_amci', label: "Soumis à la cotisation AMCI ?", hasHelp: false, defaultValue: false },
      { id: 'cotisation_fsia', label: "Soumis à la cotisation FSIA (Fonds de Solidarité pour l'Aptitude en Agriculture) ?", hasHelp: false, defaultValue: false },
    ],
  },
  {
    id: 'absences_heures_reelles',
    label: 'Gestion des absences en heures réelles',
    hasHelp: true,
    elements: [
      { id: 'calcul_absences_heures_reelles', label: "Activer le calcul des absences en heures réelles ? (planning fixe)", hasHelp: false, defaultValue: false },
      { id: 'taux_horaire_heures_reelles', label: "Calcul du taux horaire d'absence : 'Oui' Heures réelles ou 'Non' Heures moyennes ? (planning fixe)", hasHelp: false, defaultValue: false },
      { id: 'saisie_heures_reelles_variable', label: "Saisie manuelle des heures réelles des absences hors congés et arrêts de travail (planning variable)", hasHelp: false, defaultValue: false },
      { id: 'saisie_heures_arret_variable', label: "Saisie manuelle des heures réelles des absences de type arrêt de travail ? (planning variable)", hasHelp: false, defaultValue: false },
      { id: 'taux_horaire_variable', label: "Calcul du taux horaire d'absence en heures réelles ? (planning variable)", hasHelp: false, defaultValue: false },
    ],
  },
];
