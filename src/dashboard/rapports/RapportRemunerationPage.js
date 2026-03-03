import React, { useState } from 'react';

function RapportRemunerationPage() {
  const [segments] = useState([{ id: 1, nom: 'Segment 1', critere: 'Tous' }]);

  const moisLabels = ['February','March','April','May','June','July','August','September','October','November','December','January','February'];
  const chartW = 800;
  const chartH = 180;

  return (
    <div className="rapport-contenu">
      <h2 className="rapport-titre">R&eacute;mun&eacute;ration</h2>

      {segments.map(seg => (
        <div key={seg.id} className="rapport-segment-box">
          <div className="rapport-segment-header">
            <span>
              <span className="rapport-segment-dot" style={{ background: '#6060a0' }}></span>
              <strong>{seg.nom}</strong>
            </span>
            <button className="rapport-btn-exporter">
              <span>&#128229;</span> Exporter
            </button>
          </div>
          <div className="rapport-segment-criteres">
            <strong>Crit&egrave;res</strong>
            <select className="rapport-filtre-select" style={{ marginLeft: 12 }}>
              <option>Tous</option>
            </select>
          </div>
        </div>
      ))}

      <button className="rapport-btn-ajouter-segment">
        + Ajouter un segment
      </button>

      {/* Chart */}
      <div className="rapport-chart-box">
        <svg width="100%" height={chartH + 40} viewBox={`0 0 ${chartW} ${chartH + 40}`} preserveAspectRatio="xMidYMid meet">
          <text x="5" y={chartH / 2} fontSize="10" fill="#888" transform={`rotate(-90, 12, ${chartH / 2})`} textAnchor="middle">R&eacute;mun&eacute;ration moyenne</text>
          {[0, 0.5, 1].map((r, i) => {
            const y = chartH - r * (chartH - 20);
            return (
              <g key={i}>
                <line x1="40" y1={y} x2={chartW - 10} y2={y} stroke="#e8e8e8" strokeWidth="1" />
                <text x="25" y={y + 4} fontSize="10" fill="#888">{Math.round(r * 4)}</text>
              </g>
            );
          })}
          {/* Line at 0 */}
          {moisLabels.map((_, i) => {
            const x = 50 + i * ((chartW - 70) / (moisLabels.length - 1));
            return (
              <g key={i}>
                <circle cx={x} cy={chartH} r="4" fill="#6060a0" stroke="white" strokeWidth="2" />
                <text x={x} y={chartH + 25} textAnchor="middle" fontSize="10" fill="#888">{moisLabels[i]}</text>
              </g>
            );
          })}
          <polyline
            points={moisLabels.map((_, i) => `${50 + i * ((chartW - 70) / (moisLabels.length - 1))},${chartH}`).join(' ')}
            fill="none" stroke="#6060a0" strokeWidth="2"
          />
        </svg>
        <div className="rapport-chart-legende">
          <span><span className="rapport-legende-dot" style={{ background: '#6060a0' }}></span> Segment 1 (0 employ&eacute;s)</span>
        </div>
      </div>

      <h3 className="rapport-sous-section-titre">R&eacute;mun&eacute;ration pour le segment</h3>
    </div>
  );
}

export default RapportRemunerationPage;
