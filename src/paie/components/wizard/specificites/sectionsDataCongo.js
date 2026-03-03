// Sections specificites pour le Congo

const SECTIONS_CONGO = [
  {
    title: 'Parametres Generaux Societe',
    fields: [
      { key: 'effectif_31_12', label: 'Quel est votre effectif au 31/12/N-1 ?', type: 'number', default: 0 },
      { key: 'effectif_tous_etab', label: "Quel est l'effectif de votre entreprise tous etablissements confondus au 31/12/N-1 ?", type: 'number', default: 0 },
    ]
  },
  {
    title: 'Heures supplementaires - Majorations Congo',
    fields: [
      { key: 'taux_majoration_hs_41_48', label: 'Taux majoration heures supp. 41e a 48e heure', type: 'number', default: '10,000', unite: '%' },
      { key: 'taux_majoration_hs_49_plus', label: 'Taux majoration heures supp. au-dela de 48e heure', type: 'number', default: '25,000', unite: '%' },
      { key: 'taux_majoration_nuit', label: 'Taux majoration heures de nuit', type: 'number', default: '50,000', unite: '%' },
      { key: 'taux_majoration_dimanche', label: 'Taux majoration heures dimanche/jour ferie', type: 'number', default: '100,000', unite: '%' },
    ]
  },
  {
    title: 'Parametres CNSS',
    fields: [
      { key: 'plafond_pvid', label: 'Plafond mensuel PVID / FNC / ACPE', type: 'number', default: '1200000', unite: 'FCFA' },
      { key: 'plafond_af_at_camu', label: 'Plafond mensuel AF / AT / CAMU', type: 'number', default: '600000', unite: 'FCFA' },
      { key: 'smig_mensuel', label: 'SMIG mensuel', type: 'number', default: '70400', unite: 'FCFA' },
    ]
  },
];

export default SECTIONS_CONGO;
