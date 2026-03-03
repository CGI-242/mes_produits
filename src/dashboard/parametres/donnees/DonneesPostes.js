import React, { useState } from 'react';
import useSettings from '../../../hooks/useSettings';

function DonneesPostes({ cabinetId }) {
  const { data: postes, setData, loading, saving, save } = useSettings('postes', cabinetId, [
    { id: 0, nom: 'Employés sans poste', employes: 4, actions: false },
  ]);
  const [showModal, setShowModal] = useState(false);
  const [newNom, setNewNom] = useState('');
  const [recherche, setRecherche] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [editingValue, setEditingValue] = useState('');

  const filteredPostes = recherche.trim()
    ? postes.filter(p => p.nom.toLowerCase().includes(recherche.toLowerCase()))
    : postes;

  const handleAdd = () => {
    if (!newNom.trim()) return;
    const maxId = postes.reduce((max, p) => Math.max(max, p.id), 0);
    const updated = [...postes, { id: maxId + 1, nom: newNom.trim(), employes: 0, actions: true }];
    setData(updated);
    save(updated);
    setNewNom('');
    setShowModal(false);
  };

  const handleDelete = (id) => {
    const updated = postes.filter(p => p.id !== id);
    setData(updated);
    save(updated);
  };

  const startEdit = (id, val) => { setEditingId(id); setEditingValue(val); };
  const confirmEdit = () => {
    if (!editingValue.trim()) return;
    const updated = postes.map(p => p.id === editingId ? { ...p, nom: editingValue.trim() } : p);
    setData(updated);
    save(updated);
    setEditingId(null);
  };
  const cancelEdit = () => { setEditingId(null); };

  if (loading) return <p>Chargement...</p>;

  return (
    <div>
      <h2>Postes</h2>
      <p className="settings-description">Gérez les rôles de votre organisation.</p>
      <div className="settings-btn-row">
        <button className="settings-add-btn" onClick={() => setShowModal(true)}>+ Ajouter un poste</button>
        <button className="settings-outline-btn"><span className="cicon cicon-export"></span> Télécharger les postes</button>
      </div>
      <div className="settings-search-bar">
        <input className="settings-input" placeholder="Recherche en cours..." value={recherche} onChange={e => setRecherche(e.target.value)} style={{ maxWidth: '300px' }} />
      </div>
      <table className="settings-table">
        <thead>
          <tr><th>Postes</th><th>Employés</th><th>Actions</th></tr>
        </thead>
        <tbody>
          {filteredPostes.map(p => (
            <tr key={p.id}>
              <td>
                {editingId === p.id ? (
                  <input className="settings-input" value={editingValue} onChange={e => setEditingValue(e.target.value)} onKeyDown={e => { if (e.key === 'Enter') confirmEdit(); if (e.key === 'Escape') cancelEdit(); }} autoFocus style={{ maxWidth: '200px' }} />
                ) : p.nom}
              </td>
              <td><span className="settings-link">{p.employes}</span></td>
              <td>
                {p.actions !== false && (
                  editingId === p.id ? (
                    <>
                      <button className="action-btn" onClick={confirmEdit} title="Confirmer">&#10003;</button>
                      <button className="action-btn" onClick={cancelEdit} title="Annuler">&#10005;</button>
                    </>
                  ) : (
                    <>
                      <span className="settings-link" style={{ marginRight: '10px' }}>Admissibilité</span>
                      <button className="action-btn" onClick={() => startEdit(p.id, p.nom)}><span className="cicon cicon-pencil"></span></button>
                      <button className="action-btn delete" onClick={() => handleDelete(p.id)}><span className="cicon cicon-trash"></span></button>
                    </>
                  )
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {showModal && (
        <div className="settings-modal-overlay" onClick={() => setShowModal(false)}>
          <div className="settings-modal" onClick={e => e.stopPropagation()}>
            <h3>Ajouter un poste</h3>
            <div className="settings-form-group">
              <label>Nom du poste</label>
              <input className="settings-input" style={{ maxWidth: '100%' }} value={newNom} onChange={e => setNewNom(e.target.value)} onKeyDown={e => { if (e.key === 'Enter') handleAdd(); }} />
            </div>
            <div className="modal-actions">
              <button className="modal-cancel" onClick={() => setShowModal(false)}>Annuler</button>
              <button className="modal-confirm" onClick={handleAdd} disabled={!newNom.trim()}>Ajouter</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default DonneesPostes;
