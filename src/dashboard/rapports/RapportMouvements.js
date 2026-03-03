import React, { useState } from 'react';

function RapportMouvements({ employes }) {
  const [avanceOuvert, setAvanceOuvert] = useState(false);
  const liste = employes || [];
  const total = liste.length;

  // Calculer embauches par mois (12 derniers mois)
  const maintenant = new Date();
  const moisLabels = [];
  const embauches = [];
  const departs = [];
  for (let i = 11; i >= 0; i--) {
    const d = new Date(maintenant.getFullYear(), maintenant.getMonth() - i, 1);
    const moisNoms = ['January','February','March','April','May','June','July','August','September','October','November','December'];
    moisLabels.push(`${moisNoms[d.getMonth()]} ${d.getFullYear()}`);
    let emb = 0;
    liste.forEach(e => {
      if (e.date_entree) {
        const de = new Date(e.date_entree);
        if (de.getMonth() === d.getMonth() && de.getFullYear() === d.getFullYear()) emb++;
      }
    });
    embauches.push(emb);
    departs.push(0);
  }

  const max = Math.max(...embauches, ...departs, 2);
  const chartW = 700;
  const chartH = 250;
  const barW = 40;
  const gap = (chartW - 60) / moisLabels.length;

  return (
    <div className="rapport-contenu">
      <h2 className="rapport-titre">Mouvements des effectifs</h2>

      {/* Filtres */}
      <div className="rapport-filtres">
        <select className="rapport-filtre-btn">
          <option>12 derniers mois</option>
          <option>6 derniers mois</option>
          <option>3 derniers mois</option>
        </select>
        <select className="rapport-filtre-btn">
          <option>Tous les employ&eacute;s ({total})</option>
        </select>
        <select className="rapport-filtre-btn">
          <option>Toutes les &eacute;quipes</option>
        </select>
        <select className="rapport-filtre-btn">
          <option>Tous les emplacements</option>
        </select>
        <select className="rapport-filtre-btn">
          <option>Tous les postes</option>
        </select>
        <select className="rapport-filtre-btn">
          <option>Tous les genres</option>
        </select>
      </div>

      <div className="rapport-avance-toggle" onClick={() => setAvanceOuvert(!avanceOuvert)}>
        <span>Avanc&eacute;</span>
        <span className="rapport-chevron">{avanceOuvert ? '\u2039' : '\u203A'}</span>
      </div>

      {/* Bar Chart */}
      <div className="rapport-chart-box">
        <svg width="100%" height={chartH + 50} viewBox={`0 0 ${chartW} ${chartH + 50}`} preserveAspectRatio="xMidYMid meet">
          {[0, 0.5, 1].map((r, i) => {
            const y = chartH - r * (chartH - 20);
            return (
              <g key={i}>
                <line x1="30" y1={y} x2={chartW - 10} y2={y} stroke="#e8e8e8" strokeWidth="1" />
                <text x="5" y={y + 4} fontSize="11" fill="#888">{Math.round(r * max)}</text>
              </g>
            );
          })}
          {embauches.map((v, i) => {
            const h = max > 0 ? (v / max) * (chartH - 20) : 0;
            const x = 40 + i * gap + (gap - barW) / 2;
            return (
              <g key={i}>
                <rect x={x} y={chartH - h} width={barW} height={h} fill="#9ab830" rx="2" />
                <text x={x + barW / 2} y={chartH + 18} textAnchor="middle" fontSize="9" fill="#888">
                  {moisLabels[i].split(' ')[0].substring(0, 3)} {moisLabels[i].split(' ')[1]}
                </text>
              </g>
            );
          })}
        </svg>
        <div className="rapport-chart-legende">
          <span><span className="rapport-legende-dot" style={{ background: '#9ab830' }}></span> Embauches</span>
          <span><span className="rapport-legende-dot" style={{ background: '#d04050' }}></span> D&eacute;parts</span>
        </div>
      </div>
    </div>
  );
}

export default RapportMouvements;
