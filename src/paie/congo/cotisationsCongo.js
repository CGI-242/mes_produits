// Cotisations sociales Congo-Brazzaville (taux 2026)

const COTISATIONS_CONGO = {
  cnss: {
    label: 'CNSS (Caisse Nationale de Securite Sociale)',
    branche_prestations_familiales: { patronal: 10.03, salarial: 0, plafond: 600000 },
    branche_retraite: { patronal: 8.00, salarial: 4.00, plafond: 1200000 },
    branche_risques_pro: { patronal: 2.25, salarial: 0, plafond: 600000 },
    fnc: { patronal: 2.00, salarial: 0, plafond: 1200000 },
  },
  camu: {
    label: 'CAMU (Couverture Assurance Maladie Universelle)',
    ramu: { patronal: 4.55, salarial: 2.27, plafond: 600000 },
  },
  acpe_fonea: {
    label: 'ACPE / FONEA (Agence Congolaise Pour l\'Emploi)',
    contribution: { patronal: 0.50, salarial: 0, plafond: 1200000 },
  },
  tus: {
    label: 'TUS (Taxe Unique sur les Salaires)',
    taux_global: 7.50,
    part_cnss: 5.475,
    part_etat: 2.025,
  },
  its: {
    label: 'ITS (Impot sur les Traitements et Salaires)',
    bareme: [
      { min: 0, max: 464000, taux: 0, forfait: 1200 },
      { min: 464001, max: 1000000, taux: 10 },
      { min: 1000001, max: 3000000, taux: 15 },
      { min: 3000001, max: 8000000, taux: 20 },
      { min: 8000001, max: Infinity, taux: 30 },
    ],
  },
  plafond_pvid_fnc_acpe: 1200000,
  plafond_af_at_camu: 600000,
  devise: 'XAF',
  smig_mensuel: 70400,
};

export function calculerCotisationsCongo(salaireBrut) {
  const plafondHaut = Math.min(salaireBrut, COTISATIONS_CONGO.plafond_pvid_fnc_acpe);
  const plafondBas = Math.min(salaireBrut, COTISATIONS_CONGO.plafond_af_at_camu);

  const lignes = [];

  // CNSS Prestations familiales
  lignes.push({
    code: 'CNSS_PF',
    libelle: 'CNSS - Prestations familiales',
    base: plafondBas,
    taux_sal: 0,
    taux_pat: COTISATIONS_CONGO.cnss.branche_prestations_familiales.patronal,
    montant_sal: 0,
    montant_pat: Math.round(plafondBas * COTISATIONS_CONGO.cnss.branche_prestations_familiales.patronal / 100),
  });

  // CNSS Retraite (PVID)
  lignes.push({
    code: 'CNSS_RET',
    libelle: 'CNSS - Pension vieillesse (PVID)',
    base: plafondHaut,
    taux_sal: COTISATIONS_CONGO.cnss.branche_retraite.salarial,
    taux_pat: COTISATIONS_CONGO.cnss.branche_retraite.patronal,
    montant_sal: Math.round(plafondHaut * COTISATIONS_CONGO.cnss.branche_retraite.salarial / 100),
    montant_pat: Math.round(plafondHaut * COTISATIONS_CONGO.cnss.branche_retraite.patronal / 100),
  });

  // CNSS Risques pro (AT)
  lignes.push({
    code: 'CNSS_AT',
    libelle: 'CNSS - Risques professionnels (AT)',
    base: plafondBas,
    taux_sal: 0,
    taux_pat: COTISATIONS_CONGO.cnss.branche_risques_pro.patronal,
    montant_sal: 0,
    montant_pat: Math.round(plafondBas * COTISATIONS_CONGO.cnss.branche_risques_pro.patronal / 100),
  });

  // FNC
  lignes.push({
    code: 'FNC',
    libelle: 'CNSS - Fonds National de Credit (FNC)',
    base: plafondHaut,
    taux_sal: 0,
    taux_pat: COTISATIONS_CONGO.cnss.fnc.patronal,
    montant_sal: 0,
    montant_pat: Math.round(plafondHaut * COTISATIONS_CONGO.cnss.fnc.patronal / 100),
  });

  // CAMU
  lignes.push({
    code: 'CAMU',
    libelle: 'CAMU - Assurance maladie universelle',
    base: plafondBas,
    taux_sal: COTISATIONS_CONGO.camu.ramu.salarial,
    taux_pat: COTISATIONS_CONGO.camu.ramu.patronal,
    montant_sal: Math.round(plafondBas * COTISATIONS_CONGO.camu.ramu.salarial / 100),
    montant_pat: Math.round(plafondBas * COTISATIONS_CONGO.camu.ramu.patronal / 100),
  });

  // ACPE / FONEA
  lignes.push({
    code: 'ACPE',
    libelle: 'ACPE / FONEA - Emploi',
    base: plafondHaut,
    taux_sal: 0,
    taux_pat: COTISATIONS_CONGO.acpe_fonea.contribution.patronal,
    montant_sal: 0,
    montant_pat: Math.round(plafondHaut * COTISATIONS_CONGO.acpe_fonea.contribution.patronal / 100),
  });

  const totalSal = lignes.reduce((s, l) => s + l.montant_sal, 0);
  const totalPat = lignes.reduce((s, l) => s + l.montant_pat, 0);

  return { lignes, totalSal, totalPat, devise: 'XAF' };
}

export default COTISATIONS_CONGO;
