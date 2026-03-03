import React, { useState } from 'react';
import Icon from '../../../dashboard/Icon';

function FichiersATelecharger() {
  const [fichiers] = useState([]);

  return (
    <div className="ae-fichiers-telecharger">
      {fichiers.length === 0 ? (
        <div className="ae-empty-state">
          <Icon name="export" size="lg" color="gray" />
          <h3>Aucun fichier à télécharger</h3>
          <p>Les fichiers prêts à être téléchargés apparaîtront ici.</p>
        </div>
      ) : (
        <table className="ae-table">
          <thead>
            <tr>
              <th>Fichier</th>
              <th>Type</th>
              <th>Taille</th>
              <th>Date</th>
              <th style={{ width: 100 }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {fichiers.map(f => (
              <tr key={f.id}>
                <td className="ae-cell-doc">
                  <Icon name="document" size="sm" />
                  <span>{f.nom}</span>
                </td>
                <td>{f.type}</td>
                <td>{f.taille}</td>
                <td>{f.date}</td>
                <td>
                  <button className="ae-btn-secondary ae-btn-sm">
                    Télécharger
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default FichiersATelecharger;
