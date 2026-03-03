// Rubriques Retraite et Prévoyance par catégorie
// Taux AGIRC-ARRCO 2024 : T1 = 3,1500/4,7200 - T2 = 8,6400/12,9500

export function getRubriques(ccCode) {
  const prefix = ccCode || '0787';
  return [
    {
      key: 'apprenti',
      label: `${prefix} Apprenti`,
      lignes: [
        { code: 'C50030', rubrique: 'Prévoyance Apprenti Totalité', tranche: '', sal: '0,0000', emp: '0,0000' },
        { code: 'C50030TA', rubrique: 'Prévoyance Apprenti TA', tranche: 'TA_PREV', sal: '0,0000', emp: '0,0000' },
        { code: 'C50030T2', rubrique: 'Prévoyance Apprenti T2', tranche: 'T2_PREV', sal: '0,0000', emp: '0,0000' },
        { code: 'C50030APP', rubrique: 'Prévoyance Apprenti Forfaitaire', tranche: '', sal: '0,0000', emp: '0,0000' },
        { code: 'C50030APPNS', rubrique: 'Prévoyance Apprenti forfaitaire (exo CSG/CRDS)', tranche: '', sal: '0,0000', emp: '0,0000', info: true },
        { code: 'C50030APPNSTOT', rubrique: 'Prévoyance Apprenti Totalité (exo CSG/CRDS)', tranche: '', sal: '0,0000', emp: '0,0000', info: true },
        { code: 'C51140', rubrique: 'Frais médicaux Apprenti', tranche: '', sal: '0,0000', emp: '0,0000' },
        { code: 'C70010PAPP', rubrique: 'Frais de santé (apprenti)', tranche: '', sal: '0,0000', emp: '0,0000' },
      ],
    },
    {
      key: 'cadres',
      label: `${prefix} Cadres`,
      lignes: [
        { code: 'C41050T1', rubrique: 'Retraite complémentaire T1', tranche: 'T1U', sal: '3,1500', emp: '4,7200' },
        { code: 'C41050T1ETP', rubrique: 'Retraite complémentaire T1 temps plein', tranche: '', sal: '3,1500', emp: '4,7200' },
        { code: 'C31010', rubrique: 'Retraite complémentaire T2', tranche: 'T2U', sal: '8,6400', emp: '12,9500' },
        { code: 'C31010ETP', rubrique: 'Retraite complémentaire T2 temps plein', tranche: '', sal: '8,6400', emp: '12,9500' },
        { code: 'C31090', rubrique: 'Retraite complémentaire TUC', tranche: 'TC', sal: '0,0000', emp: '0,0000' },
        { code: 'C31010TUB', rubrique: 'Retraite complémentaire TUB', tranche: 'TB', sal: '0,0000', emp: '0,0000' },
        { code: 'C50010', rubrique: 'Prévoyance Cadre Totalité', tranche: '', sal: '0,0000', emp: '0,0000' },
        { code: 'C50010TA', rubrique: 'Prévoyance Cadre TA', tranche: 'TA_PREV', sal: '0,0000', emp: '1,5000' },
        { code: 'C50010TANS', rubrique: 'Prévoyance Cadre TA (exo CSG/CRDS)', tranche: 'TA_PREV', sal: '0,0000', emp: '0,0000', info: true },
        { code: 'C50010TB', rubrique: 'Prévoyance Cadre TB', tranche: 'TB_PREV', sal: '0,0000', emp: '0,0000' },
        { code: 'C50010TBNS', rubrique: 'Prévoyance Cadre TB (exo CSG/CRDS)', tranche: 'TB_PREV', sal: '0,0000', emp: '0,0000', info: true },
        { code: 'C50010TC', rubrique: 'Prévoyance Cadre TC', tranche: 'TC_PREV', sal: '0,0000', emp: '0,0000' },
        { code: 'C50010TCNS', rubrique: 'Prévoyance Cadre TC (exo CSG/CRDS)', tranche: 'TC_PREV', sal: '0,0000', emp: '0,0000', info: true },
        { code: 'C70010PC', rubrique: 'Frais de santé (cadre)', tranche: '', sal: '0,0000', emp: '0,0000' },
      ],
    },
    {
      key: 'non_cadres',
      label: `${prefix} Non cadres`,
      lignes: [
        { code: 'C41010', rubrique: 'Retraite complémentaire T1', tranche: 'T1U', sal: '3,1500', emp: '4,7200' },
        { code: 'C41010ETP', rubrique: 'Retraite complémentaire T1 temps plein', tranche: '', sal: '3,1500', emp: '4,7200' },
        { code: 'C41030', rubrique: 'Retraite complémentaire T2', tranche: 'T2U', sal: '8,6400', emp: '12,9500' },
        { code: 'C41030ETP', rubrique: 'Retraite complémentaire T2 temps plein', tranche: '', sal: '8,6400', emp: '12,9500' },
        { code: 'C50020', rubrique: 'Prévoyance Non cadre Totalité', tranche: '', sal: '0,0000', emp: '0,0000' },
        { code: 'C50020TA', rubrique: 'Prévoyance Non cadre TA', tranche: 'TA_PREV', sal: '0,0000', emp: '0,0000' },
        { code: 'C50020TANS', rubrique: 'Prévoyance Non cadre TA (exo CSG/CRDS)', tranche: 'TA_PREV', sal: '0,0000', emp: '0,0000', info: true },
        { code: 'C50020TB', rubrique: 'Prévoyance Non cadre TB', tranche: 'TB_PREV', sal: '0,0000', emp: '0,0000' },
        { code: 'C50020TBNS', rubrique: 'Prévoyance Non cadre TB (exo CSG/CRDS)', tranche: 'TB_PREV', sal: '0,0000', emp: '0,0000', info: true },
        { code: 'C70010PNC', rubrique: 'Frais de santé (non cadre)', tranche: '', sal: '0,0000', emp: '0,0000' },
      ],
    },
  ];
}
