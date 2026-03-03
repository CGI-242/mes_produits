import React from 'react';

function calculerStats(employes) {
  const maintenant = new Date();
  const moisActuel = maintenant.getMonth();
  const anneeActuelle = maintenant.getFullYear();
  const il30Jours = new Date(maintenant.getTime() - 30 * 24 * 60 * 60 * 1000);

  let embauches30j = 0;
  let embaucheMois = 0;
  let departs30j = 0;
  let departsMois = 0;
  let totalAge = 0;
  let nbAvecAge = 0;
  let totalAnciennete = 0;
  let hommes = 0;
  let femmes = 0;

  const moisNoms = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  const moisNom = moisNoms[moisActuel];

  (employes || []).forEach(e => {
    const dateEntree = e.date_entree ? new Date(e.date_entree) : null;
    if (dateEntree) {
      if (dateEntree >= il30Jours) embauches30j++;
      if (dateEntree.getMonth() === moisActuel && dateEntree.getFullYear() === anneeActuelle) embaucheMois++;
      const ancJours = Math.floor((maintenant - dateEntree) / (1000 * 60 * 60 * 24));
      totalAnciennete += ancJours;
    }
    if (e.date_naissance) {
      const dn = new Date(e.date_naissance);
      const age = Math.floor((maintenant - dn) / (1000 * 365.25 * 24 * 60 * 60));
      if (age > 0 && age < 120) { totalAge += age; nbAvecAge++; }
    }
    if (e.genre === 'Homme' || e.genre === 'M') hommes++;
    else if (e.genre === 'Femme' || e.genre === 'F') femmes++;
  });

  const effectif = (employes || []).length;
  const ageMoyen = nbAvecAge > 0 ? Math.round(totalAge / nbAvecAge) : 0;
  const ancMoyenneMois = effectif > 0 ? Math.round(totalAnciennete / effectif / 30) : 0;

  return {
    embauches30j, embaucheMois, departs30j, departsMois,
    effectif, ageMoyen, ancMoyenneMois, hommes, femmes, moisNom,
  };
}

// Simple bar chart SVG
function BarChartMouvements({ employes }) {
  const moisLabels = ['Feb 2025','Mar 2025','Apr 2025','May 2025','Jun 2025','Jul 2025','Aug 2025','Sep 2025','Oct 2025','Nov 2025','Dec 2025','Jan 2026'];
  const embauches = moisLabels.map(() => 0);
  const maintenant = new Date();

  (employes || []).forEach(e => {
    if (e.date_entree) {
      const d = new Date(e.date_entree);
      const diffMois = (maintenant.getFullYear() - d.getFullYear()) * 12 + (maintenant.getMonth() - d.getMonth());
      const idx = 11 - diffMois;
      if (idx >= 0 && idx < 12) embauches[idx]++;
    }
  });

  const max = Math.max(...embauches, 2);
  const barW = 40;
  const chartH = 180;
  const chartW = moisLabels.length * (barW + 10) + 40;

  return (
    <svg width="100%" height={chartH + 60} viewBox={`0 0 ${chartW} ${chartH + 60}`} style={{ overflow: 'visible' }}>
      {/* Grille */}
      {[0, 0.25, 0.5, 0.75, 1].map((r, i) => (
        <g key={i}>
          <line x1="30" y1={chartH - r * chartH} x2={chartW} y2={chartH - r * chartH} stroke="#e0e0e0" strokeWidth="1" />
          <text x="0" y={chartH - r * chartH + 4} fontSize="11" fill="#888">{Math.round(r * max)}</text>
        </g>
      ))}
      {/* Barres */}
      {embauches.map((v, i) => {
        const h = max > 0 ? (v / max) * chartH : 0;
        const x = 40 + i * (barW + 10);
        return (
          <g key={i}>
            <rect x={x} y={chartH - h} width={barW} height={h} fill="#1a3a4a" rx="2" />
            <text x={x + barW / 2} y={chartH + 20} textAnchor="middle" fontSize="9" fill="#888" transform={`rotate(-45, ${x + barW / 2}, ${chartH + 20})`}>
              {moisLabels[i]}
            </text>
          </g>
        );
      })}
      {/* Légende */}
      <circle cx={chartW / 2 - 60} cy={chartH + 50} r="5" fill="#1a3a4a" />
      <text x={chartW / 2 - 50} y={chartH + 54} fontSize="11" fill="#555">Embauches</text>
      <circle cx={chartW / 2 + 30} cy={chartH + 50} r="5" fill="#8ab4a0" />
      <text x={chartW / 2 + 40} y={chartH + 54} fontSize="11" fill="#555">D&eacute;parts</text>
    </svg>
  );
}

function RapportVueEnsemble({ employes }) {
  const stats = calculerStats(employes);

  const cartes = [
    { label: 'Embauches au cours des 30 derniers jours', valeur: stats.embauches30j, type: 'nombre' },
    { label: 'Rotation annuelle', valeur: '0%', sous: '\u25BC 0%', sousCouleur: '#00815d', detail: 'Il y a 1 an', type: 'pourcent' },
    { label: `Embauches en ${stats.moisNom.toLowerCase()}`, valeur: stats.embaucheMois, type: 'nombre' },
    { label: 'Rotation au cours des 12 derniers mois', valeur: '0%', type: 'pourcent' },
    { label: 'D\u00e9parts au cours des 30 derniers jours', valeur: stats.departs30j, type: 'nombre' },
    { label: 'Rotation mensuelle', valeur: '0%', sous: '\u25BC 0%', sousCouleur: '#00815d', detail: '1 mois', type: 'pourcent' },
    { label: `D\u00e9parts en ${stats.moisNom}`, valeur: stats.departsMois, type: 'nombre' },
    { label: 'Rotation de la premi\u00e8re ann\u00e9e', valeur: '0%', sous: '\u25BC 0%', sousCouleur: '#00815d', detail: 'Il y a 1 an', type: 'pourcent' },
    { label: `Rotation en ${new Date().getFullYear()}`, valeur: '0%', type: 'pourcent' },
    { label: 'R\u00e9tention actuelle', valeur: '0%', sous: '\u25BC 0%', sousCouleur: '#00815d', detail: 'Il y a 1 an', type: 'pourcent' },
  ];

  return (
    <div className="rapport-contenu">
      <h2 className="rapport-titre">Votre tableau de bord RH</h2>
      <p className="rapport-sous-titre">
        Les indicateurs cl&eacute;s de vos donn&eacute;es actuelles pour vous donner un aper&ccedil;u en temps r&eacute;el de votre entreprise
      </p>

      {/* KPI Grid */}
      <div className="rapport-kpi-grid">
        {cartes.map((c, i) => (
          <div key={i} className="rapport-kpi-carte">
            <div className="rapport-kpi-label">{c.label}</div>
            <div className="rapport-kpi-valeur">{c.valeur}</div>
            {c.sous && (
              <div className="rapport-kpi-sous">
                <span style={{ color: c.sousCouleur }}>{c.sous}</span>
                {c.detail && <span className="rapport-kpi-detail">{c.detail}</span>}
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Âge moyen + Mouvements */}
      <div className="rapport-kpi-grid">
        <div className="rapport-kpi-carte">
          <div className="rapport-kpi-label">&Acirc;ge moyen des employ&eacute;s</div>
          <div className="rapport-kpi-valeur">{stats.ageMoyen}</div>
        </div>
        <div className="rapport-kpi-carte rapport-kpi-carte-large">
          <div className="rapport-kpi-label" style={{ textDecoration: 'underline', cursor: 'pointer' }}>Mouvements des effectifs</div>
          <BarChartMouvements employes={employes} />
        </div>
      </div>

      {/* Ancienneté + Effectif */}
      <div className="rapport-kpi-grid">
        <div className="rapport-kpi-carte">
          <div className="rapport-kpi-label">Anciennet&eacute; moyenne</div>
          <div className="rapport-kpi-valeur">{stats.ancMoyenneMois} m</div>
        </div>
        <div className="rapport-kpi-carte">
          <div className="rapport-kpi-label-row">
            <span>Effectif</span>
            <span className="rapport-kpi-valeur-inline">{stats.effectif}</span>
            <span className="rapport-kpi-trend-up">&triangle; Inf%</span>
            <span className="rapport-kpi-detail">il y a 1 an</span>
          </div>
          <div className="rapport-genre-legende">
            <span className="rapport-genre-dot" style={{ background: '#1a3a4a' }}></span> Homme
            <span className="rapport-genre-dot" style={{ background: '#6eb5d0', marginLeft: 12 }}></span> Femme
          </div>
        </div>
      </div>

      {/* Profil d'âge */}
      <div className="rapport-carte-pleine">
        <div className="rapport-kpi-label">Profil d'&acirc;ge</div>
        <div className="rapport-chart-placeholder">
          <svg width="100%" height="200" viewBox="0 0 600 200">
            <line x1="30" y1="170" x2="580" y2="170" stroke="#e0e0e0" strokeWidth="1" />
            <text x="0" y="174" fontSize="11" fill="#888">0</text>
            {['moins de 18 ans', 'de 18 \u00e0 25 ans', 'de 26 \u00e0 34 ans', 'de 35 \u00e0 44 ans', 'de 45 \u00e0 54 ans', 'plus de 55 ans'].map((label, i) => (
              <text key={i} x={70 + i * 90} y={190} textAnchor="middle" fontSize="10" fill="#888">{label}</text>
            ))}
          </svg>
          <div className="rapport-genre-legende" style={{ justifyContent: 'center' }}>
            <span className="rapport-genre-dot" style={{ background: '#1a3a4a' }}></span> Employees
          </div>
        </div>
      </div>

      {/* Ventilation par âge par équipes */}
      <div className="rapport-carte-pleine">
        <div className="rapport-kpi-label">Ventilation par &acirc;ge par &eacute;quipes</div>
        <div className="rapport-chart-placeholder">
          <svg width="100%" height="200" viewBox="0 0 600 200">
            <line x1="30" y1="170" x2="580" y2="170" stroke="#e0e0e0" strokeWidth="1" />
            <text x="60" y="190" textAnchor="middle" fontSize="10" fill="#888">Employ&eacute;s sans &eacute;quipe</text>
          </svg>
          <div className="rapport-genre-legende" style={{ justifyContent: 'center', flexWrap: 'wrap', gap: 8 }}>
            {['moins de 18 ans', 'de 18 \u00e0 25 ans', 'de 26 \u00e0 34 ans', 'de 35 \u00e0 44', 'de 45 \u00e0 54 ans', 'plus de 55 ans'].map((l, i) => (
              <span key={i} style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                <span className="rapport-genre-dot" style={{ background: ['#1a3a4a','#c0d8e8','#a090c0','#608070','#406080','#0a2a3a'][i] }}></span>
                <span style={{ fontSize: 11 }}>{l}</span>
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default RapportVueEnsemble;
