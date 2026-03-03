import React, { useState } from 'react';

const COULEURS_AVATAR = ['#d4b8e0', '#f0c4c8', '#a8c5da', '#b8d8d0', '#f0d8a8', '#a8d8b8'];
function getCouleur(nom) {
  let s = 0;
  for (let i = 0; i < (nom || '').length; i++) s += nom.charCodeAt(i);
  return COULEURS_AVATAR[s % COULEURS_AVATAR.length];
}
function getInitiales(prenom, nom) {
  return `${(prenom || '').charAt(0)}${(nom || '').charAt(0)}`.toUpperCase();
}
function formaterDate(dateStr) {
  if (!dateStr) return '';
  const d = new Date(dateStr);
  return `${String(d.getDate()).padStart(2,'0')}/${String(d.getMonth()+1).padStart(2,'0')}/${d.getFullYear()}`;
}
function calculerDuree(dateStr) {
  if (!dateStr) return '';
  const debut = new Date(dateStr);
  const now = new Date();
  const jours = Math.floor((now - debut) / (1000*60*60*24));
  const mois = Math.floor(jours / 30);
  const j = jours % 30;
  if (mois > 0) return `${mois} mois ${j} jours`;
  return `${jours} jours`;
}

function RapportEffectif({ employes }) {
  const [filtres] = useState({
    periode: 'Toutes les p\u00e9riodes',
    situation: 'Tous les employ\u00e9s',
    equipe: 'Toutes les \u00e9quipes',
    emplacement: 'Tous les emplacements',
    poste: 'Tous les postes',
    genre: 'Tous les genres',
  });
  const [statut, setStatut] = useState('Tous');
  const [page, setPage] = useState(1);
  const parPage = 10;
  const liste = employes || [];
  const total = liste.length;
  const totalPages = Math.max(1, Math.ceil(total / parPage));
  const pageEmployes = liste.slice((page - 1) * parPage, page * parPage);

  // Simple line chart SVG
  const chartW = 800;
  const chartH = 200;
  const pointsData = [];
  if (liste.length > 0) {
    const sorted = [...liste].filter(e => e.date_entree).sort((a, b) => new Date(a.date_entree) - new Date(b.date_entree));
    let count = 0;
    sorted.forEach(e => {
      count++;
      const d = new Date(e.date_entree);
      pointsData.push({ date: d, count });
    });
    // Add current point
    pointsData.push({ date: new Date(), count });
  }

  const minDate = pointsData.length > 0 ? pointsData[0].date.getTime() : Date.now() - 30*24*60*60*1000;
  const maxDate = Date.now();
  const maxCount = pointsData.length > 0 ? Math.max(...pointsData.map(p => p.count), 1) : 8;
  const dateRange = maxDate - minDate || 1;

  const svgPoints = pointsData.map(p => {
    const x = 40 + ((p.date.getTime() - minDate) / dateRange) * (chartW - 60);
    const y = chartH - 20 - (p.count / (maxCount * 1.2)) * (chartH - 40);
    return `${x},${y}`;
  }).join(' ');

  const areaPoints = pointsData.length > 0
    ? `${40 + ((pointsData[0].date.getTime() - minDate) / dateRange) * (chartW - 60)},${chartH - 20} ${svgPoints} ${40 + ((pointsData[pointsData.length - 1].date.getTime() - minDate) / dateRange) * (chartW - 60)},${chartH - 20}`
    : '';

  return (
    <div className="rapport-contenu">
      <h2 className="rapport-titre">&Eacute;tat sur les effectifs</h2>
      <p className="rapport-sous-titre">Cet &eacute;tat affiche une liste de employ&eacute;s sur une p&eacute;riode s&eacute;lectionn&eacute;e.</p>

      {/* Filtres */}
      <div className="rapport-filtres">
        {Object.entries(filtres).map(([key, val]) => (
          <div key={key} className="rapport-filtre-item">
            <label className="rapport-filtre-label">{key === 'situation' ? "Situation d'emploi" : key.charAt(0).toUpperCase() + key.slice(1)}</label>
            <select className="rapport-filtre-select">
              <option>{val}{key === 'situation' ? ` (${total})` : ''}</option>
            </select>
          </div>
        ))}
      </div>

      <div className="rapport-avance-toggle">
        <span>Avanc&eacute;</span>
        <span className="rapport-chevron">&or;</span>
      </div>

      {/* Line Chart */}
      <div className="rapport-chart-box">
        <svg width="100%" height={chartH + 30} viewBox={`0 0 ${chartW} ${chartH + 30}`} preserveAspectRatio="xMidYMid meet">
          {/* Grid lines */}
          {[0, 0.25, 0.5, 0.75, 1].map((r, i) => {
            const y = chartH - 20 - r * (chartH - 40);
            return (
              <g key={i}>
                <line x1="40" y1={y} x2={chartW - 20} y2={y} stroke="#e8e8e8" strokeWidth="1" />
                <text x="5" y={y + 4} fontSize="11" fill="#888">{Math.round(r * maxCount * 1.2)}</text>
              </g>
            );
          })}
          <text x="5" y={chartH / 2} fontSize="11" fill="#888" transform={`rotate(-90, 12, ${chartH/2})`} textAnchor="middle">Employ&eacute;s</text>
          {/* Area */}
          {areaPoints && <polygon points={areaPoints} fill="rgba(180,210,200,0.3)" />}
          {/* Line */}
          {svgPoints && <polyline points={svgPoints} fill="none" stroke="#5a8a7a" strokeWidth="2" />}
          {/* Points */}
          {pointsData.map((p, i) => {
            const x = 40 + ((p.date.getTime() - minDate) / dateRange) * (chartW - 60);
            const y = chartH - 20 - (p.count / (maxCount * 1.2)) * (chartH - 40);
            return <circle key={i} cx={x} cy={y} r="4" fill="#5a8a7a" stroke="white" strokeWidth="2" />;
          })}
          {/* X labels */}
          {pointsData.filter((_, i) => i === 0 || i === pointsData.length - 1).map((p, i) => {
            const x = 40 + ((p.date.getTime() - minDate) / dateRange) * (chartW - 60);
            const mois = ['January','February','March','April','May','June','July','August','September','October','November','December'];
            return <text key={i} x={x} y={chartH + 5} textAnchor="middle" fontSize="11" fill="#888">{mois[p.date.getMonth()]} {p.date.getFullYear()}</text>;
          })}
        </svg>
        <div className="rapport-chart-legende">
          <span><span className="rapport-legende-dot" style={{ background: '#8ac5d5' }}></span> Tous</span>
          <span><span className="rapport-legende-dot" style={{ background: '#333' }}></span> Full-time</span>
          <span><span className="rapport-legende-dot" style={{ background: '#a0d890' }}></span> Part-time</span>
          <span><span className="rapport-legende-dot" style={{ background: '#e8a850' }}></span> Contract</span>
          <span><span className="rapport-legende-dot" style={{ background: '#9080c0' }}></span> Intern</span>
        </div>
      </div>

      {/* Statut + Export */}
      <div className="rapport-statut-row">
        <div>
          <strong>Statut</strong>
          <select className="rapport-filtre-select" style={{ marginLeft: 12 }} value={statut} onChange={e => setStatut(e.target.value)}>
            <option>Tous</option>
            <option>Actif</option>
          </select>
        </div>
        <button className="rapport-btn-exporter">
          <span>&#128229;</span> Tout exporter
        </button>
      </div>

      {/* Table */}
      <div className="rapport-tableau-wrap">
        <table className="rapport-tableau">
          <thead>
            <tr>
              <th>Employ&eacute;</th>
              <th>Poste</th>
              <th>&Eacute;quipe</th>
              <th>Date de d&eacute;but</th>
              <th>Date de r&eacute;siliation</th>
              <th>Dur&eacute;e de l'emploi</th>
            </tr>
          </thead>
          <tbody>
            {pageEmployes.map(e => (
              <tr key={e.id}>
                <td>
                  <div className="rapport-employe-cell">
                    <span className="rapport-employe-avatar" style={{ backgroundColor: getCouleur((e.prenom || '') + (e.nom || '')) }}>
                      {getInitiales(e.prenom, e.nom)}
                    </span>
                    <span>{e.prenom} {(e.nom || '').toUpperCase()}</span>
                  </div>
                </td>
                <td>{e.poste || ''}</td>
                <td>{e.equipe || ''}</td>
                <td>{formaterDate(e.date_entree)}</td>
                <td>{e.date_resiliation ? formaterDate(e.date_resiliation) : ''}</td>
                <td>{calculerDuree(e.date_entree)}</td>
              </tr>
            ))}
            {pageEmployes.length === 0 && (
              <tr><td colSpan="6" style={{ textAlign: 'center', padding: 30, color: '#888' }}>Aucun employ&eacute;</td></tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div className="rapport-pagination">
        <button disabled={page <= 1} onClick={() => setPage(1)}>Premier</button>
        <button disabled={page <= 1} onClick={() => setPage(p => p - 1)}>Pr&eacute;c&eacute;dent</button>
        <span>Page <input type="number" className="rapport-page-input" value={page} min={1} max={totalPages} onChange={e => setPage(Math.max(1, Math.min(totalPages, Number(e.target.value))))} /> sur {totalPages}</span>
        <button disabled={page >= totalPages} onClick={() => setPage(p => p + 1)}>Suivant</button>
        <button disabled={page >= totalPages} onClick={() => setPage(totalPages)}>Dernier</button>
      </div>
    </div>
  );
}

export default RapportEffectif;
