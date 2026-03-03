import React, { useState } from 'react';
import Icon from '../../../../dashboard/Icon';
import { formatMontant } from '../../../AutoEntryData';

function Archives({ fluxId }) {
  const [archives] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');

  const filtered = archives.filter(doc =>
    doc.nom.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="ae-archives">
      <div className="ae-flux-toolbar">
        <div className="ae-flux-search">
          <Icon name="search" size="sm" />
          <input
            type="text"
            placeholder="Rechercher dans les archives..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="ae-input ae-input-search"
          />
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="ae-empty-state">
          <Icon name="folder" size="lg" color="gray" />
          <h3>Aucune archive</h3>
          <p>Les documents archivés apparaîtront ici.</p>
        </div>
      ) : (
        <table className="ae-table">
          <thead>
            <tr>
              <th>Document</th>
              <th>Fournisseur</th>
              <th>Montant</th>
              <th>Date</th>
              <th>Date d'archivage</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map(doc => (
              <tr key={doc.id}>
                <td className="ae-cell-doc">
                  <Icon name="document" size="sm" />
                  <span>{doc.nom}</span>
                </td>
                <td>{doc.fournisseur || '—'}</td>
                <td>{formatMontant(doc.montant)}</td>
                <td>{doc.date}</td>
                <td>{doc.dateArchivage || '—'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default Archives;
