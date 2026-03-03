import React, { useState } from 'react';
import useSettings from '../../../hooks/useSettings';

const defaultData = {
  autoriserBillets: false,
  categories: [
    { id: 1, nom: "Manuel de l'employé", count: 0 },
    { id: 2, nom: 'Mentorat', count: 0 },
    { id: 3, nom: 'Cours en ligne', count: 0 },
    { id: 4, nom: 'Formation sur site', count: 0 },
    { id: 5, nom: 'Séminaire', count: 0 },
  ],
};

function DonneesEvenementsFormation({ cabinetId }) {
  const { data, setData, loading, saving, save } = useSettings('evenements-formation', cabinetId, defaultData);
  const [editingId, setEditingId] = useState(null);
  const [editingValue, setEditingValue] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [newNom, setNewNom] = useState('');

  const categories = data.categories || [];

  const startEdit = (id, currentValue) => {
    setEditingId(id);
    setEditingValue(currentValue);
  };

  const confirmEdit = () => {
    if (!editingValue.trim()) return;
    const updated = { ...data, categories: categories.map(c => c.id === editingId ? { ...c, nom: editingValue.trim() } : c) };
    setData(updated);
    save(updated);
    setEditingId(null);
    setEditingValue('');
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditingValue('');
  };

  const handleDelete = (id) => {
    const updated = { ...data, categories: categories.filter(c => c.id !== id) };
    setData(updated);
    save(updated);
  };

  const handleAdd = () => {
    if (!newNom.trim()) return;
    const maxId = categories.reduce((max, c) => Math.max(max, c.id), 0);
    const updated = { ...data, categories: [...categories, { id: maxId + 1, nom: newNom.trim(), count: 0 }] };
    setData(updated);
    save(updated);
    setNewNom('');
    setShowModal(false);
  };

  const handleToggleBillets = (checked) => {
    const updated = { ...data, autoriserBillets: checked };
    setData(updated);
  };

  if (loading) return <p>Chargement...</p>;

  return (
    <div>
      <h2>Paramètres des évènements de formation</h2>
      <div className="settings-checkbox-group">
        <label>
          <input type="checkbox" checked={data.autoriserBillets} onChange={e => handleToggleBillets(e.target.checked)} />
          Autoriser les employés à demander des billets même lorsque l'évènement est complet et les placer en liste d'attente
        </label>
      </div>
      <button className="settings-save-btn" onClick={() => save()} disabled={saving}>
        {saving ? 'Enregistrement...' : 'Enregistrer'}
      </button>

      <h3>Catégories d'évènements de formation</h3>
      <button className="settings-add-btn" onClick={() => setShowModal(true)}>+ Ajouter une catégorie</button>
      <table className="settings-table">
        <thead>
          <tr><th>Nom</th><th>Évènements de formation</th><th>Actions</th></tr>
        </thead>
        <tbody>
          {categories.map(c => (
            <tr key={c.id}>
              <td>
                {editingId === c.id ? (
                  <input className="settings-input" value={editingValue} onChange={e => setEditingValue(e.target.value)} onKeyDown={e => { if (e.key === 'Enter') confirmEdit(); if (e.key === 'Escape') cancelEdit(); }} autoFocus style={{ maxWidth: '200px' }} />
                ) : c.nom}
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
                    <button className="action-btn" onClick={() => startEdit(c.id, c.nom)}><span className="cicon cicon-pencil"></span></button>
                    <button className="action-btn delete" onClick={() => handleDelete(c.id)}><span className="cicon cicon-trash"></span></button>
                  </>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <h3>Évènements de formation</h3>
      <button className="settings-add-btn">+ Ajouter un évènement</button>
      <div className="settings-filter-row">
        <select className="settings-select"><option>Toutes les catégories</option></select>
        <select className="settings-select"><option>Événements à venir</option><option>Événements passés</option></select>
      </div>

      {showModal && (
        <div className="settings-modal-overlay" onClick={() => setShowModal(false)}>
          <div className="settings-modal" onClick={e => e.stopPropagation()}>
            <h3>Ajouter une catégorie</h3>
            <div className="settings-form-group">
              <label>Nom</label>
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

export default DonneesEvenementsFormation;
