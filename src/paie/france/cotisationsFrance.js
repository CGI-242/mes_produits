// Cotisations sociales France (taux 2026)

const COTISATIONS_FRANCE = {
  pmss_2026: 4005,
  pass_2026: 48060,
  smic_horaire_2026: 12.02,
  smic_mensuel_151_67: 1823.07,
  devise: 'EUR',

  securite_sociale: {
    maladie: { salarial: 0, patronal: 13.00, plafond: null },
    vieillesse_plafonnee: { salarial: 6.90, patronal: 8.55, plafond: 'PMSS' },
    vieillesse_deplafonnee: { salarial: 0.40, patronal: 2.11, plafond: null },
    allocations_familiales: { salarial: 0, patronal: 5.25, plafond: null },
    at_mp: { salarial: 0, patronal: 1.54, plafond: null }, // taux variable par etablissement
  },

  chomage: {
    chomage: { salarial: 0, patronal: 4.05, plafond: '4xPMSS' },
    ags: { salarial: 0, patronal: 0.25, plafond: '4xPMSS' },
  },

  retraite_complementaire: {
    tranche1: { salarial: 3.15, patronal: 4.72, plafond: 'PMSS' },
    tranche2: { salarial: 8.64, patronal: 12.95, plafond: '8xPMSS' },
    ceg_t1: { salarial: 0.86, patronal: 1.29, plafond: 'PMSS' },
    ceg_t2: { salarial: 1.08, patronal: 1.62, plafond: '8xPMSS' },
    cet: { salarial: 0.14, patronal: 0.21, plafond: '8xPMSS' },
    apec: { salarial: 0.024, patronal: 0.036, plafond: '4xPMSS' },
  },

  csg_crds: {
    csg_deductible: 6.80,
    csg_non_deductible: 2.40,
    crds: 0.50,
    taux_abattement: 1.75,
  },

  autres: {
    fnal_moins50: { salarial: 0, patronal: 0.10, plafond: 'PMSS' },
    fnal_plus50: { salarial: 0, patronal: 0.50, plafond: null },
    formation_pro: { salarial: 0, patronal: 0.55, plafond: null }, // <11 sal
    formation_pro_11: { salarial: 0, patronal: 1.00, plafond: null }, // >=11 sal
    taxe_apprentissage: { salarial: 0, patronal: 0.68, plafond: null },
    contribution_dialogue_social: { salarial: 0, patronal: 0.016, plafond: null },
    versement_transport: { salarial: 0, patronal: 0, plafond: null }, // variable par zone
    contribution_autonomie: { salarial: 0, patronal: 0.30, plafond: null },
  },
};

export function calculerCotisationsFrance(salaireBrut, pmss) {
  const p = pmss || COTISATIONS_FRANCE.pmss_2026;
  const basePlafonnee = Math.min(salaireBrut, p);
  const baseTranche2 = Math.max(0, Math.min(salaireBrut, 8 * p) - p);
  const base4pmss = Math.min(salaireBrut, 4 * p);
  const base8pmss = Math.min(salaireBrut, 8 * p);
  const baseCSG = salaireBrut * (1 - COTISATIONS_FRANCE.csg_crds.taux_abattement / 100) * 0.9825;

  const lignes = [];
  const add = (code, libelle, base, ts, tp) => {
    lignes.push({
      code, libelle, base: Math.round(base * 100) / 100,
      taux_sal: ts, taux_pat: tp,
      montant_sal: Math.round(base * ts) / 100,
      montant_pat: Math.round(base * tp) / 100,
    });
  };

  // Securite sociale
  add('SS_MAL', 'Maladie', salaireBrut, 0, 13.00);
  add('SS_VP', 'Vieillesse plafonnee', basePlafonnee, 6.90, 8.55);
  add('SS_VD', 'Vieillesse deplafonnee', salaireBrut, 0.40, 2.11);
  add('SS_AF', 'Allocations familiales', salaireBrut, 0, 5.25);
  add('SS_AT', 'AT/MP', salaireBrut, 0, 1.54);

  // Chomage
  add('CHO', 'Assurance chomage', base4pmss, 0, 4.05);
  add('AGS', 'AGS', base4pmss, 0, 0.25);

  // Retraite complementaire
  add('RC_T1', 'Retraite compl. T1', basePlafonnee, 3.15, 4.72);
  if (baseTranche2 > 0) {
    add('RC_T2', 'Retraite compl. T2', baseTranche2, 8.64, 12.95);
  }
  add('CEG_T1', 'CEG T1', basePlafonnee, 0.86, 1.29);
  if (baseTranche2 > 0) {
    add('CEG_T2', 'CEG T2', baseTranche2, 1.08, 1.62);
  }
  add('CET', 'CET', base8pmss, 0.14, 0.21);
  add('APEC', 'APEC', base4pmss, 0.024, 0.036);

  // CSG/CRDS
  add('CSG_D', 'CSG deductible', baseCSG, 6.80, 0);
  add('CSG_ND', 'CSG non deductible', baseCSG, 2.40, 0);
  add('CRDS', 'CRDS', baseCSG, 0.50, 0);

  // Autres
  add('FNAL', 'FNAL', basePlafonnee, 0, 0.10);
  add('FPC', 'Formation professionnelle', salaireBrut, 0, 0.55);
  add('TA', 'Taxe apprentissage', salaireBrut, 0, 0.68);
  add('CDS', 'Dialogue social', salaireBrut, 0, 0.016);
  add('CA', 'Contribution autonomie', salaireBrut, 0, 0.30);

  const totalSal = lignes.reduce((s, l) => s + l.montant_sal, 0);
  const totalPat = lignes.reduce((s, l) => s + l.montant_pat, 0);

  return { lignes, totalSal: Math.round(totalSal * 100) / 100, totalPat: Math.round(totalPat * 100) / 100, devise: 'EUR' };
}

export default COTISATIONS_FRANCE;
