import React, { useState } from 'react';
import Icon from '../../../../dashboard/Icon';

function Corbeille() {
  const [fichiers] = useState([]);

  return (
    <div className="ae-corbeille">
      <div className="ae-flux-toolbar">
        <div className="ae-flux-search">
          <Icon name="search" size="sm" />
          <input type="text" placeholder="Rechercher..." className="ae-input ae-input-search" />
        </div>
        {fichiers.length > 0 && (
          <button className="ae-btn-danger ae-btn-sm">
            <Icon name="trash" size="sm" /> Vider la corbeille
          </button>
        )}
      </div>

      {fichiers.length === 0 ? (
        <div className="ae-empty-state">
          <Icon name="trash" size="lg" color="gray" />
          <h3>Corbeille vide</h3>
          <p>Les fichiers supprimés apparaîtront ici avant d'être définitivement effacés.</p>
        </div>
      ) : (
        <table className="ae-table">
          <thead>
            <tr>
              <th>Fichier</th>
              <th>Supprimé le</th>
              <th>Supprimé par</th>
              <th style={{ width: 120 }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {fichiers.map(f => (
              <tr key={f.id}>
                <td className="ae-cell-doc">
                  <Icon name="document" size="sm" />
                  <span>{f.nom}</span>
                </td>
                <td>{f.dateSuppression}</td>
                <td>{f.supprimePar}</td>
                <td>
                  <div className="ae-cell-actions">
                    <button className="ae-btn-icon" title="Restaurer">
                      <Icon name="undo" size="sm" />
                    </button>
                    <button className="ae-btn-icon" title="Supprimer définitivement">
                      <Icon name="trash" size="sm" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default Corbeille;
