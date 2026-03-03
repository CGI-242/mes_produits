import React, { useState } from 'react';
import Icon from '../../../../dashboard/Icon';

function Rejets({ fluxId, onToast }) {
  const [rejets, setRejets] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');

  const filtered = rejets.filter(doc =>
    doc.nom.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleRetry = (id) => {
    setRejets(prev => prev.map(d => d.id === id ? { ...d, statut: 'en_attente' } : d));
    if (onToast) onToast('Document renvoyé pour traitement');
  };

  const handleDelete = (id) => {
    setRejets(prev => prev.filter(d => d.id !== id));
    if (onToast) onToast('Document supprimé');
  };

  return (
    <div className="ae-rejets">
      <div className="ae-flux-toolbar">
        <div className="ae-flux-search">
          <Icon name="search" size="sm" />
          <input
            type="text"
            placeholder="Rechercher dans les rejets..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="ae-input ae-input-search"
          />
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="ae-empty-state">
          <Icon name="close" size="lg" color="gray" />
          <h3>Aucun rejet</h3>
          <p>Les documents rejetés apparaîtront ici. Vous pourrez les renvoyer pour traitement.</p>
        </div>
      ) : (
        <table className="ae-table">
          <thead>
            <tr>
              <th>Document</th>
              <th>Motif de rejet</th>
              <th>Date</th>
              <th style={{ width: 120 }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map(doc => (
              <tr key={doc.id}>
                <td className="ae-cell-doc">
                  <Icon name="document" size="sm" />
                  <span>{doc.nom}</span>
                </td>
                <td className="ae-cell-motif">{doc.motifRejet || 'Non spécifié'}</td>
                <td>{doc.date}</td>
                <td>
                  <div className="ae-cell-actions">
                    <button className="ae-btn-icon" title="Réessayer" onClick={() => handleRetry(doc.id)}>
                      <Icon name="undo" size="sm" />
                    </button>
                    <button className="ae-btn-icon" title="Supprimer" onClick={() => handleDelete(doc.id)}>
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

export default Rejets;
