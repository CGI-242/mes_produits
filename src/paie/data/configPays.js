// Configuration centralisee par pays pour le wizard etablissement

export const CONFIG_PAYS = {
  france: {
    // Organismes (pour EtabOrganismes)
    organismes: [
      { key: 'securite_sociale', label: 'Securite sociale', btnLabel: '+ Organismes de securite sociale' },
      { key: 'retraite', label: 'Retraite', btnLabel: '+ Organisme de retraite' },
      { key: 'prevoyance', label: 'Prevoyance', btnLabel: '+ Organisme de prevoyance' },
      { key: 'assurance', label: 'Assurance', btnLabel: '+ Organisme d\'assurance' },
      { key: 'mutuelle', label: 'Mutuelle', btnLabel: '+ Organisme de mutuelle' },
      { key: 'dgfip', label: 'DGFIP', btnLabel: '+ DGFIP' },
      { key: 'caisse_conges', label: 'Caisse de conges payes', btnLabel: '+ Caisse de conges' },
    ],
    // Sections parametres (pour EtabParametres)
    parametresSections: [
      { key: 'planning', label: 'Planning hebdomadaire', component: 'PlanningSection' },
      { key: 'dsn', label: 'DSN', component: 'DsnSection' },
      { key: 'paiement', label: 'Paiement', component: 'PaiementSection' },
      { key: 'formation', label: 'Formation professionnelle continue', component: 'FormationSection' },
      { key: 'taxe_apprentissage', label: "Taxe d'apprentissage", component: 'TaxeApprentissageSection' },
      { key: 'conges_payes', label: 'Mode declaratif des conges payes', component: 'CongesPayesSection' },
      { key: 'chomage_bonus_malus', label: 'Assurance chomage - Bonus/Malus', component: 'ChomageSection' },
    ],
    // Taux editables (pour EtabTaux)
    tauxSections: [
      { key: 'taux_at', label: 'Taux Accident du Travail', type: 'table_editable' },
      { key: 'taux_retraite_apprenti', label: 'Taux de retraite apprenti', type: 'table_fixe' },
    ],
    // Planning defaults
    planningDefaults: { heuresJour: '7', heuresSemaine: 35, heuresMois: 151.67 },
    // Etapes wizard visibles
    steps: ['identite', 'adresse', 'banques', 'contacts', 'organismes', 'param_organismes', 'taux', 'parametres', 'retraite', 'specificites', 'service_sante'],
    // Labels
    identifiantLabel: 'SIRET',
    identifiantPlaceholder: '14 chiffres',
  },
  congo: {
    organismes: [
      { key: 'cnss', label: 'CNSS', btnLabel: '+ Organisme CNSS' },
      { key: 'camu', label: 'CAMU (Assurance maladie)', btnLabel: '+ Organisme CAMU' },
      { key: 'acpe_fonea', label: 'ACPE / FONEA', btnLabel: '+ ACPE/FONEA' },
      { key: 'impots', label: 'Direction des Impots', btnLabel: '+ Direction Impots' },
    ],
    parametresSections: [
      { key: 'planning', label: 'Planning hebdomadaire', component: 'PlanningSection' },
      { key: 'paiement', label: 'Paiement', component: 'PaiementSection' },
    ],
    tauxSections: [
      { key: 'taux_cnss', label: 'Taux CNSS', type: 'table_fixe',
        lignes: [
          { element: 'PVID - Salarial', valeur: '4.00', unite: '%' },
          { element: 'PVID - Patronal', valeur: '8.00', unite: '%' },
          { element: 'Allocations familiales - Patronal', valeur: '10.03', unite: '%' },
          { element: 'Accident du Travail - Patronal', valeur: '2.25', unite: '%' },
          { element: 'FNC - Patronal', valeur: '2.00', unite: '%' },
        ] },
      { key: 'taux_camu', label: 'Taux CAMU', type: 'table_fixe',
        lignes: [
          { element: 'RAMU - Salarial', valeur: '2.27', unite: '%' },
          { element: 'RAMU - Patronal', valeur: '4.55', unite: '%' },
        ] },
      { key: 'taux_tus', label: 'TUS (Taxe Unique sur les Salaires)', type: 'table_fixe',
        lignes: [
          { element: 'Part CNSS', valeur: '5.475', unite: '%' },
          { element: 'Part Etat (Impots)', valeur: '2.025', unite: '%' },
        ] },
    ],
    planningDefaults: { heuresJour: '8', heuresSemaine: 40, heuresMois: 173.33 },
    // Etapes masquees pour Congo : service_sante
    steps: ['identite', 'adresse', 'banques', 'contacts', 'organismes', 'param_organismes', 'taux', 'parametres', 'retraite', 'specificites'],
    identifiantLabel: 'NUI',
    identifiantPlaceholder: 'Numero Unique d\'Identification',
  },
};

export default CONFIG_PAYS;
