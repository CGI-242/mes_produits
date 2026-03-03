import React from 'react';

function RapportGenre({ employes }) {
  const liste = employes || [];
  let hommes = 0, femmes = 0, autres = 0;
  liste.forEach(e => {
    if (e.genre === 'Homme' || e.genre === 'M') hommes++;
    else if (e.genre === 'Femme' || e.genre === 'F') femmes++;
    else autres++;
  });

  return (
    <div className="rapport-contenu">
      <h2 className="rapport-titre">Genre</h2>
      <p className="rapport-sous-titre">R&eacute;partition par genre des employ&eacute;s</p>

      <div className="rapport-filtres">
        <select className="rapport-filtre-btn">
          <option>Toutes les p&eacute;riodes</option>
        </select>
        <select className="rapport-filtre-btn">
          <option>Toutes les &eacute;quipes</option>
        </select>
        <select className="rapport-filtre-btn">
          <option>Tous les emplacements</option>
        </select>
      </div>

      <div className="rapport-kpi-grid">
        <div className="rapport-kpi-carte">
          <div className="rapport-kpi-label">Hommes</div>
          <div className="rapport-kpi-valeur">{hommes}</div>
        </div>
        <div className="rapport-kpi-carte">
          <div className="rapport-kpi-label">Femmes</div>
          <div className="rapport-kpi-valeur">{femmes}</div>
        </div>
      </div>

      {autres > 0 && (
        <div className="rapport-kpi-carte" style={{ marginTop: 16 }}>
          <div className="rapport-kpi-label">Non renseign&eacute;</div>
          <div className="rapport-kpi-valeur">{autres}</div>
        </div>
      )}

      <div className="rapport-chart-box" style={{ marginTop: 24 }}>
        <div className="rapport-genre-legende" style={{ justifyContent: 'center' }}>
          <span className="rapport-genre-dot" style={{ background: '#1a3a4a' }}></span> Homme
          <span className="rapport-genre-dot" style={{ background: '#6eb5d0', marginLeft: 16 }}></span> Femme
        </div>
      </div>
    </div>
  );
}

export default RapportGenre;
