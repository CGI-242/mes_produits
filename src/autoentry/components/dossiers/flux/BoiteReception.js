import React, { useState } from 'react';
import Icon from '../../../../dashboard/Icon';
import { formatMontant, getStatutBadge, getSourceIcon } from '../../../AutoEntryData';

function BoiteReception({ fluxId, onOpenUpload, onToast }) {
  const [documents, setDocuments] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedIds, setSelectedIds] = useState([]);

  const filtered = documents.filter(doc =>
    doc.nom.toLowerCase().includes(searchTerm.toLowerCase()) ||
    (doc.fournisseur && doc.fournisseur.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  const toggleSelect = (id) => {
    setSelectedIds(prev =>
      prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]
    );
  };

  const toggleSelectAll = () => {
    if (selectedIds.length === filtered.length) {
      setSelectedIds([]);
    } else {
      setSelectedIds(filtered.map(d => d.id));
    }
  };

  const handleDelete = () => {
    setDocuments(prev => prev.filter(d => !selectedIds.includes(d.id)));
    setSelectedIds([]);
    if (onToast) onToast('Documents supprimés');
  };

  const handleArchive = () => {
    setDocuments(prev => prev.map(d =>
      selectedIds.includes(d.id) ? { ...d, statut: 'archive' } : d
    ));
    setSelectedIds([]);
    if (onToast) onToast('Documents archivés');
  };

  return (
    <div className="ae-boite-reception">
      <div className="ae-flux-toolbar">
        <div className="ae-flux-search">
          <Icon name="search" size="sm" />
          <input
            type="text"
            placeholder="Rechercher un document..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="ae-input ae-input-search"
          />
        </div>
        <div className="ae-flux-actions">
          {selectedIds.length > 0 && (
            <>
              <button className="ae-btn-secondary ae-btn-sm" onClick={handleArchive}>
                <Icon name="folder" size="sm" /> Archiver
              </button>
              <button className="ae-btn-danger ae-btn-sm" onClick={handleDelete}>
                <Icon name="trash" size="sm" /> Supprimer
              </button>
            </>
          )}
          <button className="ae-btn-primary ae-btn-sm" onClick={onOpenUpload}>
            <Icon name="export" color="white" size="sm" /> Ajouter
          </button>
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="ae-empty-state">
          <Icon name="folder" size="lg" color="gray" />
          <h3>Aucun document</h3>
          <p>La boîte de réception est vide. Téléchargez des documents ou envoyez-les par e-mail.</p>
          <button className="ae-btn-primary" onClick={onOpenUpload}>
            Télécharger des fichiers
          </button>
        </div>
      ) : (
        <table className="ae-table">
          <thead>
            <tr>
              <th style={{ width: 40 }}>
                <input
                  type="checkbox"
                  checked={selectedIds.length === filtered.length && filtered.length > 0}
                  onChange={toggleSelectAll}
                />
              </th>
              <th>Document</th>
              <th>Fournisseur</th>
              <th>Montant</th>
              <th>Date</th>
              <th>Source</th>
              <th>Statut</th>
              <th style={{ width: 60 }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map(doc => {
              const badge = getStatutBadge(doc.statut);
              return (
                <tr key={doc.id}>
                  <td>
                    <input
                      type="checkbox"
                      checked={selectedIds.includes(doc.id)}
                      onChange={() => toggleSelect(doc.id)}
                    />
                  </td>
                  <td className="ae-cell-doc">
                    <Icon name="document" size="sm" />
                    <span>{doc.nom}</span>
                  </td>
                  <td>{doc.fournisseur || '—'}</td>
                  <td>{formatMontant(doc.montant)}</td>
                  <td>{doc.date}</td>
                  <td>
                    <Icon name={getSourceIcon(doc.source)} size="sm" />
                  </td>
                  <td>
                    <span
                      className="ae-badge"
                      style={{ color: badge.color, background: badge.bg }}
                    >
                      {badge.label}
                    </span>
                  </td>
                  <td>
                    <button className="ae-btn-icon" onClick={() => {
                      setDocuments(prev => prev.filter(d => d.id !== doc.id));
                      if (onToast) onToast('Document supprimé');
                    }}>
                      <Icon name="trash" size="sm" />
                    </button>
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

export default BoiteReception;
