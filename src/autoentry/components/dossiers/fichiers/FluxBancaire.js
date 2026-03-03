import React, { useState } from 'react';
import Icon from '../../../../dashboard/Icon';

function FluxBancaire() {
  const [fichiers] = useState([]);

  return (
    <div className="ae-flux-bancaire">
      <div className="ae-flux-toolbar">
        <div className="ae-flux-search">
          <Icon name="search" size="sm" />
          <input type="text" placeholder="Rechercher..." className="ae-input ae-input-search" />
        </div>
      </div>

      {fichiers.length === 0 ? (
        <div className="ae-empty-state">
          <Icon name="money" size="lg" color="gray" />
          <h3>Aucun flux bancaire</h3>
          <p>Les relevés bancaires importés apparaîtront ici.</p>
        </div>
      ) : (
        <table className="ae-table">
          <thead>
            <tr>
              <th>Fichier</th>
              <th>Banque</th>
              <th>Période</th>
              <th>Date import</th>
            </tr>
          </thead>
          <tbody>
            {fichiers.map(f => (
              <tr key={f.id}>
                <td className="ae-cell-doc">
                  <Icon name="document" size="sm" />
                  <span>{f.nom}</span>
                </td>
                <td>{f.banque}</td>
                <td>{f.periode}</td>
                <td>{f.dateImport}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default FluxBancaire;
