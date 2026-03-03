import React, { useState } from 'react';

function DonneesEvenements({ formations = [] }) {
  const annee = new Date().getFullYear();
  const [dateDebut] = useState(`${annee}-01-01`);
  const [dateFin] = useState(`${annee}-12-31`);

  return (
    <div className="rapport-contenu">
      <h2 className="rapport-titre">&Eacute;v&egrave;nements de formation</h2>

      <div className="rapport-filtres">
        <div className="rapport-filtre-item">
          <label className="rapport-filtre-label">Date de d&eacute;but</label>
          <input type="date" className="rapport-filtre-select" defaultValue={dateDebut} />
        </div>
        <div className="rapport-filtre-item">
          <label className="rapport-filtre-label">Date de fin</label>
          <input type="date" className="rapport-filtre-select" defaultValue={dateFin} />
        </div>
        <div className="rapport-filtre-item" style={{ alignSelf: 'flex-end' }}>
          <select className="rapport-filtre-btn">
            <option>Toutes les cat&eacute;gories</option>
          </select>
        </div>
      </div>

      <div className="rapport-stats-ligne">
        <span>&Eacute;v&egrave;nements : {formations.length}</span>
      </div>
      <div className="rapport-stats-ligne">
        <span>Participants : {formations.length}</span><br />
        <span>Participants effectifs : {formations.length}</span>
      </div>

      <div className="rapport-tableau-wrap">
        <table className="rapport-tableau">
          <thead>
            <tr>
              <th>&Eacute;v&eacute;nement</th>
              <th>Date</th>
              <th>Participer</th>
            </tr>
          </thead>
          <tbody>
            {formations.length === 0 ? (
              <tr>
                <td colSpan="3" style={{ textAlign: 'center', padding: 20, color: '#888' }}>No data available in table</td>
              </tr>
            ) : (
              formations.map(f => (
                <tr key={f.id}>
                  <td>{f.nom}</td>
                  <td>{f.date_echeance ? new Date(f.date_echeance).toLocaleDateString('fr-FR') : '-'}</td>
                  <td>1</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <button className="rapport-btn-exporter" style={{ marginTop: 16 }}>
        <span>&#128229;</span> Exporter les participants
      </button>
    </div>
  );
}

export default DonneesEvenements;
