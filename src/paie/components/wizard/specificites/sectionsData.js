const SECTIONS = [
  {
    title: 'Paramètres Généraux Société',
    fields: [
      { key: 'effectif_31_12', label: 'Quel est votre effectif au 31/12/N-1 ?', type: 'number', default: 0, aide: 'warn' },
      { key: 'effectif_tous_etab', label: "Quel est l'effectif de votre entreprise tous établissements confondus au 31/12/N-1 ?", type: 'number', default: 0 },
      { key: 'annee_depassement_11', label: "Année d'atteinte ou dépassement effectif 11 salariés", type: 'number', default: 0 },
      { key: 'annee_depassement_20', label: "Année d'atteinte ou dépassement effectif 20 salariés", type: 'number', default: 0 },
      { key: 'annee_depassement_50', label: "Année d'atteinte ou dépassement effectif 50 salariés", type: 'number', default: 0 },
      { key: 'versement_mobilite_taux', label: 'Versement mobilité - Taux contribution', type: 'number', default: '0,000', unite: '%' },
      { key: 'versement_mobilite_add', label: 'Versement mobilité additionnel - Taux contribution', type: 'number', default: '0,000', unite: '%' },
      { key: 'versement_mobilite_regional', label: 'Versement mobilité régional et rural - Taux contribution', type: 'number', default: '0,000', unite: '%' },
      { key: 'versement_mobilite_abattement', label: "Versement mobilité, mobilité additionnel et mobilité rural et régional - Taux d'abattement", type: 'number', default: '0,000', unite: '%' },
      { key: 'majoration_assiettes_cp', label: "Appliquer la majoration sur les assiettes de cotisations liées à la Caisse de congés payés", type: 'toggle', default: true },
      { key: 'valorisation_taux_absences_moyennes', label: "Valorisation du taux des absences : 'Oui' pour Heures moyennes, 'Non' pour Heures réelles", type: 'toggle', default: true },
      { key: 'forcer_taux_horaire_base', label: "Valorisation du taux des absences : Forcer le taux horaire d'absence au taux horaire de base ?", type: 'toggle', default: false },
      { key: 'taux_cotisation_cp', label: 'Taux de la cotisation congés payés', type: 'number', default: '0,000', unite: '%' },
      { key: 'employeur_cice', label: 'Employeur éligible au CICE ?', type: 'toggle', default: true },
      { key: 'secteur_alimentaire', label: "L'entreprise fait-elle partie du secteur alimentaire ?", type: 'toggle', default: false },
      { key: 'secteur_agricole', label: "Employeur du secteur agricole bénéficiant de l'allègement général étendu dès 01/01/19 ?", type: 'toggle', default: false },
      { key: 'conges_payes_supp', label: 'Congés payés supplémentaires', type: 'number', default: '0,000', unite: 'jours' },
      { key: 'date_zfu', label: "Date d'implantation de l'établissement en ZFU", type: 'date' },
      { key: 'effectif_zfu_5', label: "Effectif société < à 5 salariés à l'implantation en ZFU ?", type: 'toggle', default: false },
      { key: 'evaluation_ijss', label: 'Evaluation des IJSS pour les absences de type arrêts de travail ?', type: 'toggle', default: true },
      { key: 'adhesion_complementaire_sante', label: 'Adhésion des salariés à la complémentaire frais de santé ?', type: 'toggle', default: false },
      { key: 'classification', label: 'Quelle classification devez vous appliquer ?', type: 'number', default: 0 },
      { key: 'taxe_salaires', label: 'La taxe sur les salaires s\'applique t-elle ?', type: 'toggle', default: false },
      { key: 'jours_moyens_absences_forfait', label: 'Nombre de jours moyens pour la valorisation des absences pour les salariés au forfait jours', type: 'text', default: '=JrsMoyensAbsF' },
      { key: 'valorisation_absences_forfait_jours', label: 'Valorisation des absences en jours moyens pour les salariés au forfait jours ?', type: 'toggle', default: false },
      { key: 'proratisation_plafond_secu_forfait', label: 'Proratisation du plafond de la sécurité sociale pour le cadre au forfait jours réduit ?', type: 'toggle', default: false },
      { key: 'avantages_nature_hs', label: 'Avantages en nature inclus dans le calcul des heures supplémentaires et complémentaires ?', type: 'toggle', default: false },
      { key: 'inclure_compl_gar_gmr_hs', label: 'Souhaitez-vous inclure le compl. salaire conventionnel, GAR et GMR dans le calcul des HS/HC ?', type: 'toggle', default: true },
      { key: 'majorations_nuit_ferie_dimanche_hs', label: 'Majorations pour heure de nuit, jour férié et dimanche incluses dans le calcul des heures HS/HC ?', type: 'toggle', default: false },
    ]
  },
  {
    title: "Options d'impression complémentaire",
    fields: [
      { key: 'exclu_net_social_bulletin', label: 'Le Montant Net social doit-il être exclu des bulletins de paie ?', type: 'toggle', default: false },
      { key: 'reintegrer_csg_crds', label: 'Voulez-vous réintégrer dans le net à payer et le net social la CSG/CRDS sur les sommes placées ?', type: 'toggle', default: true },
    ]
  },
  {
    title: 'Paramètres société \u2013 Gestion des cachets ( Actif au 1er janvier 2024 )',
    fields: [
      { key: 'taux_cotisation_cp_spectacle', label: 'Taux de la cotisation congés payés du spectacle', type: 'number', default: '0,000', unite: '%' },
      { key: 'taux_formation_intermittents', label: 'Taux participation formation pour les intermittents du spectacle', type: 'number', default: '2,000', unite: '%' },
      { key: 'majoration_fnal_mobilite', label: "Appliquer la majoration sur l'assiette des cotisations FNAL et Mobilité ?", type: 'toggle', default: true },
      { key: 'nc_retraite_comp_t1_sal', label: 'Non Cadre - Retraite complémentaire T1 Taux salarial', type: 'number', default: '3,150', unite: '%' },
      { key: 'nc_retraite_comp_t1_pat', label: 'Non Cadre - Retraite complémentaire T1 Taux patronal', type: 'number', default: '4,720', unite: '%' },
      { key: 'nc_retraite_comp_t2_sal', label: 'Non Cadre - Retraite complémentaire T2 Taux salarial', type: 'number', default: '8,640', unite: '%' },
      { key: 'nc_retraite_comp_t2_pat', label: 'Non Cadre - Retraite complémentaire T2 Taux patronal', type: 'number', default: '12,950', unite: '%' },
      { key: 'cadre_retraite_comp_t1_sal', label: 'Cadre - Retraite complémentaire T1 Taux salarial', type: 'number', default: '3,150', unite: '%' },
      { key: 'cadre_retraite_comp_t1_pat', label: 'Cadre - Retraite complémentaire T1 Taux patronal', type: 'number', default: '4,720', unite: '%' },
      { key: 'cadre_retraite_comp_t2_sal', label: 'Cadre - Retraite complémentaire T2 Taux salarial', type: 'number', default: '8,640', unite: '%' },
      { key: 'cadre_retraite_comp_t2_pat', label: 'Cadre - Retraite complémentaire T2 Taux patronal', type: 'number', default: '12,950', unite: '%' },
    ]
  },
  {
    title: 'Paramètres Société - BTP et TP',
    fields: [
      { key: 'btp_fntp', label: 'BTP et Travaux publics - Soumis à la cotisation FNTP (Fédérale Travaux Publics) ?', type: 'toggle', default: false },
      { key: 'btp_ffb', label: 'BTP et Travaux publics - Soumis à la cotisation FFB (Fédérale Bâtiment) ?', type: 'toggle', default: true },
    ]
  },
  {
    title: 'Paramètres Société Temps de travail',
    fields: [
      { key: 'horaire_etablissement', label: 'Horaire établissement', type: 'number', default: '151,670', unite: 'heures' },
      { key: 'duree_forfait_jours', label: 'Durée annuelle du forfait jours', type: 'number', default: '218', unite: 'jours' },
      { key: 'duree_forfait_heures', label: 'Durée annuelle du forfait heures', type: 'number', default: '1 607,000', unite: 'heures' },
      { key: 'hs_mensualisees', label: 'Gérez-vous des heures supplémentaires mensualisées ?', type: 'toggle', default: false },
      { key: 'taux_majoration_hs', label: 'Taux Majoration des Heures supp. mensualisées', type: 'number', default: '25,000', unite: '%' },
      { key: 'base_heures_pied_bulletin', label: 'Base des heures de pied du bulletin - Oui pour Heures ouvrées / Non pour Horaire salarié', type: 'toggle', default: false },
    ]
  },
  {
    title: "Paramètres Société en zone d'exonération",
    fields: [
      { key: 'date_implantation_zrd', label: "Date d'implantation ou de création de la nouvelle activité en ZRD", type: 'date' },
    ]
  },
  {
    title: 'Paramètres Société Formulaire',
    fields: [
      { key: 'apprenti_bareme', label: 'Apprenti rémunéré au barème ( anciennement à la grille)', type: 'toggle', default: true },
      { key: 'professionnalisation_bareme', label: 'Professionnalisation rémunéré au barème (anciennement Salaire Grille)', type: 'toggle', default: true },
      { key: 'stage_gratification_minimale', label: 'Stage Gratification minimale', type: 'toggle', default: true },
      { key: 'mois_embauche_anciennete', label: "Mois d'embauche inclus dans l'ancienneté ?", type: 'toggle', default: false },
      { key: 'prime_anciennete_hs', label: "Le calcul de la prime d'ancienneté inclut-il les Hres Supp et Comp. (hors heures mensualisées) ?", type: 'toggle', default: false },
      { key: 'majorations_salaire_taux', label: 'Les majorations de salaire sont à inclure dans les taux des Hrs Supl/Compl, absences et congés ?', type: 'toggle', default: true },
      { key: 'mutuelle_montant_salarial', label: 'Mutuelle (montant salarial)', type: 'number', default: '0,00', unite: '\u20ac' },
      { key: 'mutuelle_montant_patronal', label: 'Mutuelle (montant patronal)', type: 'number', default: '0,00', unite: '\u20ac' },
      { key: 'titre_restaurant_sal', label: 'Titre restaurant (part salariale)', type: 'number', default: '0,000', unite: '\u20ac' },
      { key: 'titre_restaurant_pat', label: 'Titre restaurant (part patronale)', type: 'number', default: '0,000', unite: '\u20ac' },
      { key: 'nombre_titres_restaurant', label: 'Nombre de titres restaurant', type: 'number', default: 0 },
      { key: 'afficher_part_patronale_tr', label: 'Afficher la part patronale des titres restaurant sur le bulletin ?', type: 'toggle', default: false },
      { key: 'valeur_cheque_cadeau', label: "Valeur d'un chèque cadeau", type: 'number', default: '0,000', unite: '\u20ac' },
      { key: 'nombre_cheques_vacances', label: 'Nombre de chèques vacances', type: 'number', default: 0 },
      { key: 'valeur_cheque_vacances', label: "Valeur d'un chèque vacances", type: 'number', default: '0,000', unite: '\u20ac' },
      { key: 'avantage_nature_nourriture_apprenti', label: 'Avantage nature nourriture inclus dans le salaire de base apprenti ?', type: 'toggle', default: true },
      { key: 'calculer_majorations_salaires', label: 'Voulez vous calculer les majorations de salaires ?', type: 'toggle', default: true },
      { key: 'mois_versement_complement', label: "Mois de versement du complément d'appointements (1er versement)", type: 'number', default: 6 },
      { key: 'assurance_vehicules', label: "L'établissement a souscrit à une assurance pour l'utilisation des véhicules personnels des salariés", type: 'toggle', default: false },
      { key: 'pourcentage_remboursement_transport', label: 'Pourcentage patronal du remboursement transport public', type: 'number', default: '50.0000', unite: '%' },
    ]
  },
  {
    title: 'Paramètres Société - Absences, Congés Payés et RTT',
    fields: [
      { key: 'valoriser_cp_heures', label: 'Valoriser les absences congés payés en heures (hors secteur BTP) ?', type: 'toggle', default: false },
      { key: 'nb_jours_rtt', label: 'Nombre de jours de RTT acquis par année', type: 'number', default: '0,000', unite: 'jours' },
      { key: 'afficher_absence_rtt', label: "Souhaitez-vous afficher l'absence et l'indemnité RTT sur le bulletin ?", type: 'toggle', default: false },
      { key: 'maintien_salaire_evenement_familiaux', label: "Le salaire est-il maintenu en cas d'absences pour évènement familiaux (Calcul automatique) ?", type: 'toggle', default: true },
      { key: 'maintien_salaire_enfant_malade', label: "Le salaire est-il maintenu en cas d'absences pour enfant malade (Calcul automatique) ?", type: 'toggle', default: false },
    ]
  },
  {
    title: 'Paramètres Société - Activité Partielle (AP) et Activité Partielle de Longue Durée (APLD)',
    fields: [
      { key: 'type_ap', label: "Type d'activité partielle ou d'activité partielle de longue durée à appliquer", type: 'number', default: '2' },
      { key: 'taux_ap_secteurs_proteges', label: 'Taux pour calcul Indemnité activité partielle Secteurs protégés, personne vulnérable, garde enfant', type: 'number', default: '70,000', unite: '%' },
      { key: 'taux_ap_autres', label: 'Taux pour calcul Indemnité activité partielle Autres employeurs', type: 'number', default: '60,000', unite: '%' },
      { key: 'taux_apld_s1_s1bis_s2', label: 'Taux pour calcul Indemnité activité partielle longue durée (APLD) Secteurs S1 ; S1Bis et S2', type: 'number', default: '70,000', unite: '%' },
      { key: 'taux_apld_autres', label: 'Taux pour calcul indemnité activité partielle longue durée (APLD) Autres secteurs', type: 'number', default: '70,000', unite: '%' },
      { key: 'afficher_indemnite_ap_distincte', label: "Afficher l'indemnité complémentaire d'activité partielle sur une ligne distincte du bulletin ?", type: 'toggle', default: false },
      { key: 'ap_soumise_prevoyance', label: "L'indemnité d'activité partielle est elle soumise aux cotisations de prévoyance ?", type: 'toggle', default: false },
    ]
  },
  {
    title: 'Paramètres Société - MSA',
    fields: [
      { key: 'soumis_anefa', label: 'Soumis à la cotisation ANEFA ?', type: 'toggle', default: true },
      { key: 'soumis_adefa', label: 'Soumis à la cotisation ADEFA ?', type: 'toggle', default: false },
      { key: 'soumis_arefa', label: 'Soumis à la cotisation AREFA ?', type: 'toggle', default: false },
      { key: 'soumis_aef_bourse', label: "Soumis à la cotisation AEF Bourse à l'emploi ?", type: 'toggle', default: false },
      { key: 'soumis_aef_cesa_cuma', label: 'Soumis à la cotisation AEF CESA Cultures-loisirs CUMA ?', type: 'toggle', default: false },
      { key: 'soumis_aef_cesa', label: 'Soumis à la cotisation AEF CESA Cultures-loisirs ?', type: 'toggle', default: false },
      { key: 'soumis_aef_cesa_horti', label: 'Soumis à la cotisation AEF CESA Cultures-loisirs Horticulture ?', type: 'toggle', default: false },
      { key: 'soumis_amci', label: 'Soumis à la cotisation AMCI ?', type: 'toggle', default: false },
      { key: 'soumis_fsia', label: "Soumis à la cotisation FSIA (Fonds de Solidarité pour l'Inaptitude en Agriculture) ?", type: 'toggle', default: false },
      { key: 'taux_sal_anefa', label: 'Taux salarial cotisation ANEFA', type: 'number', default: '0,010', unite: '%' },
      { key: 'taux_pat_anefa', label: 'Taux patronal cotisation ANEFA', type: 'number', default: '0,010', unite: '%' },
      { key: 'taux_sal_adefa', label: 'Taux salarial cotisation ADEFA', type: 'number', default: '0,050', unite: '%' },
      { key: 'taux_pat_adefa', label: 'Taux patronal cotisation ADEFA', type: 'number', default: '0,050', unite: '%' },
      { key: 'taux_sal_arefa', label: 'Taux salarial cotisation AREFA', type: 'number', default: '0,020', unite: '%' },
      { key: 'taux_pat_arefa', label: 'Taux patronal cotisation AREFA', type: 'number', default: '0,020', unite: '%' },
      { key: 'taux_sal_aef_bourse', label: "Taux salarial cotisation AEF Bourse à l'emploi", type: 'number', default: '0,050', unite: '%' },
      { key: 'taux_pat_aef_bourse', label: "Taux patronal cotisation AEF Bourse à l'emploi", type: 'number', default: '0,050', unite: '%' },
      { key: 'taux_pat_aef_cesa_cuma', label: 'Taux patronal cotisation AEF CESA Cultures-loisirs CUMA', type: 'number', default: '0,400', unite: '%' },
      { key: 'taux_pat_aef_cesa', label: 'Taux patronal cotisation AEF CESA Cultures-loisirs', type: 'number', default: '0,500', unite: '%' },
      { key: 'taux_pat_aef_cesa_horti', label: 'Taux patronal cotisation AEF CESA Cultures-loisirs Horticulture', type: 'number', default: '0,300', unite: '%' },
      { key: 'taux_pat_amci', label: 'Taux patronal cotisation AMCI', type: 'number', default: '0,200', unite: '%' },
      { key: 'taux_pat_fsia', label: 'Taux patronal cotisation FSIA', type: 'number', default: '0,200', unite: '%' },
    ]
  },
  {
    title: "Taxe d'apprentissage et Formation professionnelle",
    fields: [
      { key: 'taux_formation_moins_11', label: 'Taux participation formation moins de 11 salariés (hors secteurs BTP)', type: 'number', default: '0.5500', unite: '%' },
      { key: 'taux_formation_11_plus', label: 'Taux participation formation 11 salariés et plus (hors secteurs BTP)', type: 'number', default: '1.0000', unite: '%' },
      { key: 'taux_formation_conventionnel', label: 'Taux participation formation conventionnel (hors secteur BTP)', type: 'number', default: '', unite: '%' },
      { key: 'taux_dialogue_social', label: 'Taux de la contribution Dialogue Social conventionnel', type: 'number', default: '', unite: '%' },
      { key: 'appliquer_taxe_apprentissage', label: "Appliquer la taxe d'apprentissage ?", type: 'toggle', default: true },
    ]
  },
  {
    title: 'Paramètres Société - Gestion des absences en heures réelles',
    fields: [
      { key: 'calcul_absences_heures_reelles_fixe', label: 'Activer le calcul des absences en heures réelles ? (planning fixe)', type: 'toggle', default: false },
      { key: 'taux_horaire_absence_heures_reelles_fixe', label: 'Calcul du taux horaire d\'absence : "Oui" Heures réelles ou "Non" Heures moyennes ? (planning fixe)', type: 'toggle', default: false },
      { key: 'saisie_manuelle_absences_hors_conges', label: 'Saisie manuelle des heures réelles des absences hors congés et arrêts de travail (planning variable)', type: 'toggle', default: false },
      { key: 'saisie_manuelle_absences_arret', label: 'Saisie manuelle des heures réelles des absences de type arrêt de travail ? (planning variable)', type: 'toggle', default: false },
      { key: 'calcul_taux_horaire_variable', label: "Calcul du taux horaire d'absence en heures réelles ? (planning variable)", type: 'toggle', default: false },
      { key: 'nb_heures_reelles_periode', label: "Nombre d'heures réelles pour la période de paie en cours (si horaire identique à tous les salariés)", type: 'number', default: '0,000', unite: 'heures' },
    ]
  },
  {
    title: 'Retraite complémentaire Base forfaitaire (CEE, Formateur occasionnel, Animateur sportif, JEP)',
    fields: [
      { key: 'bf_nc_t1_sal', label: 'Non Cadre - Retraite Complémentaire T1 Taux Salarial', type: 'number', default: '3,150', unite: '%' },
      { key: 'bf_nc_t1_pat', label: 'Non Cadre - Retraite Complémentaire T1 Taux Patronal', type: 'number', default: '4,720', unite: '%' },
      { key: 'bf_nc_t2_sal', label: 'Non Cadre - Retraite Complémentaire T2 Taux Salarial', type: 'number', default: '8,640', unite: '%' },
      { key: 'bf_nc_t2_pat', label: 'Non Cadre - Retraite Complémentaire T2 Taux Patronal', type: 'number', default: '12,950', unite: '%' },
      { key: 'bf_cadre_t1_sal', label: 'Cadre - Retraite Complémentaire T1 Taux Salarial', type: 'number', default: '3,150', unite: '%' },
      { key: 'bf_cadre_t1_pat', label: 'Cadre - Retraite Complémentaire T1 Taux Patronal', type: 'number', default: '4,720', unite: '%' },
      { key: 'bf_cadre_t2_sal', label: 'Cadre - Retraite Complémentaire T2 Taux Salarial', type: 'number', default: '8,640', unite: '%' },
      { key: 'bf_cadre_t2_pat', label: 'Cadre - Retraite Complémentaire T2 Taux Patronal', type: 'number', default: '12,950', unite: '%' },
    ]
  },
  {
    title: 'Paramètres Société \u2013 Métallurgie \u2013 Période transitoire',
    fields: [
      { key: 'taux_minoration_smc', label: 'Taux de minoration du SMC pendant la période transitoire', type: 'number', default: '0,000', unite: '%' },
    ]
  },
  {
    title: 'Réintégrations Fiscales',
    fields: [
      { key: 'calcul_reintegrations_fiscales', label: 'Calcul mensuel des réintégrations fiscales retraite et prévoyance (hors frais de santé) ?', type: 'toggle', default: false },
      { key: 'calcul_auto_reintegration_transport', label: 'Calcul automatique de la réintégration fiscale et sociale du remboursement transport', type: 'toggle', default: false },
    ]
  },
  {
    title: "Paramètres Société - Frais professionnels Repas (spécifiques à l'établissement)",
    fields: [
      { key: 'appliquer_valeurs_repas', label: "Appliquer les valeurs établissement pour les Repas à l'ensemble de vos salariés ?", type: 'toggle', default: false },
      { key: 'montant_repas_hors_locaux', label: 'Montant ind. forfaitaire par repas hors des locaux (chantier...)', type: 'number', default: '0,000', unite: '\u20ac' },
      { key: 'montant_repas_lieu_travail', label: 'Montant ind. forfaitaire par repas sur le lieu de travail (paniers de jour, de nuit...)', type: 'number', default: '0,000', unite: '\u20ac' },
      { key: 'montant_repas_restaurant', label: 'Montant ind. forfaitaire par repas au restaurant', type: 'number', default: '0,000', unite: '\u20ac' },
      { key: 'montant_prime_panier', label: 'Montant Prime de panier', type: 'number', default: '0,000', unite: '\u20ac' },
      { key: 'montant_prime_panier_nuit', label: 'Montant Prime de panier Nuit', type: 'number', default: '0,000', unite: '\u20ac' },
    ]
  },
  {
    title: "Paramètres Société - Frais professionnels Trajets (spécifiques à l'établissement)",
    fields: [
      { key: 'appliquer_valeurs_trajets', label: "Appliquer les valeurs établissement pour les Trajets à l'ensemble de vos salariés ?", type: 'toggle', default: false },
      { key: 'montant_trajet_zone_1', label: 'Montant par trajet Zone 1', type: 'number', default: '0,000', unite: '\u20ac' },
      { key: 'montant_trajet_zone_1b', label: 'Montant par trajet Zone 1b', type: 'number', default: '0,000', unite: '\u20ac' },
      { key: 'montant_trajet_zone_2', label: 'Montant par trajet Zone 2', type: 'number', default: '0,000', unite: '\u20ac' },
      { key: 'montant_trajet_zone_3', label: 'Montant par trajet Zone 3', type: 'number', default: '0,000', unite: '\u20ac' },
      { key: 'montant_trajet_zone_4', label: 'Montant par trajet Zone 4', type: 'number', default: '0,000', unite: '\u20ac' },
      { key: 'montant_trajet_zone_5', label: 'Montant par trajet Zone 5', type: 'number', default: '0,000', unite: '\u20ac' },
      { key: 'montant_trajet_zone_6', label: 'Montant par trajet Zone 6', type: 'number', default: '0,000', unite: '\u20ac' },
      { key: 'montant_trajet_zone_7', label: 'Montant par trajet Zone 7', type: 'number', default: '0,000', unite: '\u20ac' },
      { key: 'montant_trajet_zone_8', label: 'Montant par trajet Zone 8', type: 'number', default: '0,000', unite: '\u20ac' },
      { key: 'montant_trajet_zone_9', label: 'Montant par trajet Zone 9', type: 'number', default: '0,000', unite: '\u20ac' },
      { key: 'montant_trajet_zone_10', label: 'Montant par trajet Zone 10', type: 'number', default: '0,000', unite: '\u20ac' },
    ]
  },
  {
    title: "Paramètres Société - Frais professionnels Transports (spécifiques à l'établissement)",
    fields: [
      { key: 'appliquer_valeurs_transports', label: "Appliquer les valeurs établissement pour les Transports à l'ensemble de vos salariés ?", type: 'toggle', default: false },
      { key: 'montant_transport_zone_1', label: 'Montant ind. forfaitaire de transport Zone 1', type: 'number', default: '0,000', unite: '\u20ac' },
      { key: 'montant_transport_zone_1b', label: 'Montant ind. forfaitaire de transport Zone 1b', type: 'number', default: '0,000', unite: '\u20ac' },
      { key: 'montant_transport_zone_2', label: 'Montant ind. forfaitaire de transport Zone 2', type: 'number', default: '0,000', unite: '\u20ac' },
      { key: 'montant_transport_zone_3', label: 'Montant ind. forfaitaire de transport Zone 3', type: 'number', default: '0,000', unite: '\u20ac' },
      { key: 'montant_transport_zone_4', label: 'Montant ind. forfaitaire de transport Zone 4', type: 'number', default: '0,000', unite: '\u20ac' },
      { key: 'montant_transport_zone_5', label: 'Montant ind. forfaitaire de transport Zone 5', type: 'number', default: '0,000', unite: '\u20ac' },
      { key: 'montant_transport_zone_6', label: 'Montant ind. forfaitaire de transport Zone 6', type: 'number', default: '0,000', unite: '\u20ac' },
      { key: 'montant_transport_zone_7', label: 'Montant ind. forfaitaire de transport Zone 7', type: 'number', default: '0,000', unite: '\u20ac' },
    ]
  },
];

export default SECTIONS;
