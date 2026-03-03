import React, { useState } from 'react';
import useSettings from '../../../hooks/useSettings';

const defaultData = {
  categories: [
    { id: 1, titre: 'Général', count: 0 },
    { id: 2, titre: 'Départ', count: 0 },
    { id: 3, titre: 'Intégration', count: 0 },
  ],
  autorisationTravail: false,
};

function DonneesDocuments({ cabinetId }) {
  const { data, setData, loading, saving, save } = useSettings('donnees-documents', cabinetId, defaultData);
  const [showModal, setShowModal] = useState(false);
  const [newTitre, setNewTitre] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [editingValue, setEditingValue] = useState('');

  const categories = data.categories || [];

  const handleAdd = () => {
    if (!newTitre.trim()) return;
    const maxId = categories.reduce((max, c) => Math.max(max, c.id), 0);
    const updated = { ...data, categories: [...categories, { id: maxId + 1, titre: newTitre.trim(), count: 0 }] };
    setData(updated);
    save(updated);
    setNewTitre('');
    setShowModal(false);
  };

  const handleDelete = (id) => {
    const updated = { ...data, categories: categories.filter(c => c.id !== id) };
    setData(updated);
    save(updated);
  };

  const startEdit = (id, val) => { setEditingId(id); setEditingValue(val); };
  const confirmEdit = () => {
    if (!editingValue.trim()) return;
    const updated = { ...data, categories: categories.map(c => c.id === editingId ? { ...c, titre: editingValue.trim() } : c) };
    setData(updated);
    save(updated);
    setEditingId(null);
  };
  const cancelEdit = () => { setEditingId(null); };

  if (loading) return <p>Chargement...</p>;

  return (
    <div>
      <h2>Catégories de documents</h2>
      <p className="settings-description">Sur cette page, vous pouvez ajouter des catégories pour le module Documents</p>
      <button className="settings-add-btn" onClick={() => setShowModal(true)}>+ Ajouter un nouveau</button>
      <table className="settings-table">
        <thead>
          <tr><th>Titre</th><th>Documents dans la catégorie</th><th>Actions</th></tr>
        </thead>
        <tbody>
          {categories.map(c => (
            <tr key={c.id}>
              <td>
                {editingId === c.id ? (
                  <input className="settings-input" value={editingValue} onChange={e => setEditingValue(e.target.value)} onKeyDown={e => { if (e.key === 'Enter') confirmEdit(); if (e.key === 'Escape') cancelEdit(); }} autoFocus style={{ maxWidth: '200px' }} />
                ) : c.titre}
              </td>
              <td>{c.count}</td>
              <td>
                {editingId === c.id ? (
                  <>
                    <button className="action-btn" onClick={confirmEdit} title="Confirmer">&#10003;</button>
                    <button className="action-btn" onClick={cancelEdit} title="Annuler">&#10005;</button>
                  </>
                ) : (
                  <>
                    <button className="action-btn" onClick={() => startEdit(c.id, c.titre)}><span className="cicon cicon-pencil"></span></button>
                    <button className="action-btn delete" onClick={() => handleDelete(c.id)}><span className="cicon cicon-trash"></span></button>
                  </>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <h3>Suivre les données des employés avec des documents</h3>
      <p className="settings-description">Faire le suivi des données des employés telles que l'autorisation de travail</p>
      <div className="settings-card-toggle">
        <div className="card-content">
          <h4>Statut d'autorisation de travail</h4>
          <p>Stocke les documents d'autorisation de travail d'un employé et vous aide, grâce à des rapports et flux de travail, à vous assurer que ces documents sont à jour. <span className="settings-link">En savoir plus sur cette fonctionnalité (s'ouvre dans un nouvel onglet)</span></p>
        </div>
        <label className="settings-toggle">
          <input type="checkbox" checked={data.autorisationTravail} onChange={e => setData({ ...data, autorisationTravail: e.target.checked })} />
          <span className="toggle-slider"></span>
        </label>
      </div>
      <button className="settings-save-btn" onClick={() => save()} disabled={saving}>
        {saving ? 'Enregistrement...' : 'Enregistrer'}
      </button>

      {showModal && (
        <div className="settings-modal-overlay" onClick={() => setShowModal(false)}>
          <div className="settings-modal" onClick={e => e.stopPropagation()}>
            <h3>Ajouter une catégorie</h3>
            <div className="settings-form-group">
              <label>Titre</label>
              <input className="settings-input" style={{ maxWidth: '100%' }} value={newTitre} onChange={e => setNewTitre(e.target.value)} onKeyDown={e => { if (e.key === 'Enter') handleAdd(); }} />
            </div>
            <div className="modal-actions">
              <button className="modal-cancel" onClick={() => setShowModal(false)}>Annuler</button>
              <button className="modal-confirm" onClick={handleAdd} disabled={!newTitre.trim()}>Ajouter</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default DonneesDocuments;
