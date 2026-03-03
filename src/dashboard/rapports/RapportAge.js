import React from 'react';

function RapportAge({ employes }) {
  const tranches = [
    { label: 'moins de 18 ans', min: 0, max: 17 },
    { label: 'de 18 \u00e0 25 ans', min: 18, max: 25 },
    { label: 'de 26 \u00e0 34 ans', min: 26, max: 34 },
    { label: 'de 35 \u00e0 44 ans', min: 35, max: 44 },
    { label: 'de 45 \u00e0 54 ans', min: 45, max: 54 },
    { label: 'plus de 55 ans', min: 55, max: 200 },
  ];
  const maintenant = new Date();
  const comptages = tranches.map(() => 0);
  (employes || []).forEach(e => {
    if (e.date_naissance) {
      const age = Math.floor((maintenant - new Date(e.date_naissance)) / (1000 * 365.25 * 24 * 60 * 60));
      tranches.forEach((t, i) => { if (age >= t.min && age <= t.max) comptages[i]++; });
    }
  });
  const max = Math.max(...comptages, 1);
  const chartH = 200;
  const barW = 60;
  const chartW = tranches.length * (barW + 30) + 60;

  return (
    <div className="rapport-contenu">
      <h2 className="rapport-titre">&Acirc;ge</h2>
      <p className="rapport-sous-titre">R&eacute;partition par tranche d'&acirc;ge</p>

      <div className="rapport-filtres">
        <select className="rapport-filtre-btn"><option>Toutes les p&eacute;riodes</option></select>
        <select className="rapport-filtre-btn"><option>Toutes les &eacute;quipes</option></select>
        <select className="rapport-filtre-btn"><option>Tous les emplacements</option></select>
      </div>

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
          {comptages.map((v, i) => {
            const h = (v / max) * (chartH - 20);
            const x = 50 + i * (barW + 30);
            return (
              <g key={i}>
                <rect x={x} y={chartH - h} width={barW} height={h} fill="#1a3a4a" rx="2" />
                <text x={x + barW / 2} y={chartH + 18} textAnchor="middle" fontSize="10" fill="#888">{tranches[i].label}</text>
              </g>
            );
          })}
        </svg>
        <div className="rapport-chart-legende" style={{ justifyContent: 'center' }}>
          <span><span className="rapport-legende-dot" style={{ background: '#1a3a4a' }}></span> Employees</span>
        </div>
      </div>
    </div>
  );
}

export default RapportAge;
