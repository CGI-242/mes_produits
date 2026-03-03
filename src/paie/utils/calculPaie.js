// Moteur de calcul commun Congo/France
import { calculerCotisationsCongo } from '../congo/cotisationsCongo';
import { calculerCotisationsFrance } from '../france/cotisationsFrance';

export function calculerBulletin({ salaireBase, heuresSup, tauxHoraireSup, primes, pays }) {
  const totalPrimes = (primes || []).reduce((s, p) => s + (p.montant || 0), 0);
  const montantHS = (heuresSup || 0) * (tauxHoraireSup || 0);
  const totalBrut = salaireBase + montantHS + totalPrimes;

  let cotisations;
  if (pays === 'congo') {
    cotisations = calculerCotisationsCongo(totalBrut);
  } else {
    cotisations = calculerCotisationsFrance(totalBrut);
  }

  const netAPayer = Math.round((totalBrut - cotisations.totalSal) * 100) / 100;

  return {
    salaire_base: salaireBase,
    primes: primes || [],
    heures_sup: heuresSup || 0,
    taux_horaire_sup: tauxHoraireSup || 0,
    total_brut: Math.round(totalBrut * 100) / 100,
    cotisations_salariales: cotisations.lignes.filter(l => l.montant_sal > 0),
    cotisations_patronales: cotisations.lignes.filter(l => l.montant_pat > 0),
    total_cotis_salariales: cotisations.totalSal,
    total_cotis_patronales: cotisations.totalPat,
    net_a_payer: netAPayer,
    devise: cotisations.devise,
  };
}

export function formaterMontant(montant, devise) {
  if (devise === 'XAF') {
    return new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'XAF', minimumFractionDigits: 0 }).format(montant);
  }
  return new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR' }).format(montant);
}
