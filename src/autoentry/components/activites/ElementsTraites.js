import React, { useState } from 'react';
import Icon from '../../../dashboard/Icon';
import { getStatutBadge, formatMontant } from '../../AutoEntryData';

function ElementsTraites() {
  const [elements] = useState([]);

  return (
    <div className="ae-elements-traites">
      {elements.length === 0 ? (
        <div className="ae-empty-state">
          <Icon name="check" size="lg" color="gray" />
          <h3>Aucun élément traité</h3>
          <p>Les documents traités avec succès apparaîtront ici.</p>
        </div>
      ) : (
        <table className="ae-table">
          <thead>
            <tr>
              <th>Document</th>
              <th>Fournisseur</th>
              <th>Montant</th>
              <th>Catégorie</th>
              <th>Date traitement</th>
              <th>Statut</th>
            </tr>
          </thead>
          <tbody>
            {elements.map(el => {
              const badge = getStatutBadge(el.statut);
              return (
                <tr key={el.id}>
                  <td className="ae-cell-doc">
                    <Icon name="document" size="sm" />
                    <span>{el.nom}</span>
                  </td>
                  <td>{el.fournisseur || '—'}</td>
                  <td>{formatMontant(el.montant)}</td>
                  <td>{el.categorie}</td>
                  <td>{el.dateTraitement}</td>
                  <td>
                    <span className="ae-badge" style={{ color: badge.color, background: badge.bg }}>
                      {badge.label}
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default ElementsTraites;
