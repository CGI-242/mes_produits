import React, { useState } from 'react';
import Icon from '../../../../dashboard/Icon';

function Revision({ onToast }) {
  const [items] = useState([]);

  return (
    <div className="ae-revision">
      <div className="ae-flux-toolbar">
        <div className="ae-flux-search">
          <Icon name="search" size="sm" />
          <input type="text" placeholder="Rechercher..." className="ae-input ae-input-search" />
        </div>
      </div>

      {items.length === 0 ? (
        <div className="ae-empty-state">
          <Icon name="eye" size="lg" color="gray" />
          <h3>Aucun élément à réviser</h3>
          <p>Les notes de frais soumises pour révision apparaîtront ici.</p>
        </div>
      ) : (
        <table className="ae-table">
          <thead>
            <tr>
              <th>Note de frais</th>
              <th>Soumis par</th>
              <th>Montant</th>
              <th>Date soumission</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {items.map(item => (
              <tr key={item.id}>
                <td>{item.titre}</td>
                <td>{item.soumisPar}</td>
                <td>{item.montant}</td>
                <td>{item.dateSoumission}</td>
                <td>
                  <div className="ae-cell-actions">
                    <button className="ae-btn-sm ae-btn-success" onClick={() => onToast && onToast('Approuvé')}>
                      Approuver
                    </button>
                    <button className="ae-btn-sm ae-btn-danger" onClick={() => onToast && onToast('Rejeté')}>
                      Rejeter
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

export default Revision;
