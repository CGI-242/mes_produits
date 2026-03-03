import React, { useState } from 'react';
import useSettings from '../../../hooks/useSettings';

function DepartCategories({ cabinetId }) {
  const { data, setData, loading, saving, save } = useSettings('depart-categories', cabinetId, {
    categories: [{ id: 1, titre: 'Général', description: 'Catégorie générale de départ', taches: 0 }]
  });
  const [showModal, setShowModal] = useState(false);
  const [titre, setTitre] = useState('');
  const [description, setDescription] = useState('');

  const handleSave = async () => {
    const newCategory = {
      id: Date.now(),
      titre,
      description,
      taches: 0,
    };
    const updated = { ...data, categories: [...data.categories, newCategory] };
    setData(updated);
    await save(updated);
    setTitre('');
    setDescription('');
    setShowModal(false);
  };

  const handleDelete = async (id) => {
    const updated = { ...data, categories: data.categories.filter(c => c.id !== id) };
    setData(updated);
    await save(updated);
  };

  if (loading) {
    return <div className="settings-loading">Chargement...</div>;
  }

  return (
    <div>
      <h2>Catégories de tâches du processus de départ</h2>
      <p className="settings-description" style={{ color: '#00815d' }}>
        Gérer les tâches de départ en les ajoutant à des catégories
      </p>
      <button className="settings-add-btn" onClick={() => setShowModal(true)}>
        <span className="cicon cicon-folder"></span> Ajouter une catégorie
      </button>
      <table className="settings-table">
        <thead>
          <tr><th>Titre</th><th>Description</th><th>Tâches</th><th>Actions</th></tr>
        </thead>
        <tbody>
          {data.categories.map(c => (
            <tr key={c.id}>
              <td>{c.titre}</td>
              <td>{c.description}</td>
              <td>{c.taches}</td>
              <td>
                <button className="action-btn delete" onClick={() => handleDelete(c.id)} disabled={saving}>
                  <span className="cicon cicon-trash"></span>
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {showModal && (
        <div className="settings-modal-overlay" onClick={() => setShowModal(false)}>
          <div className="settings-modal" onClick={e => e.stopPropagation()}>
            <h3>Nouvelle catégorie de départ</h3>
            <div className="settings-form-group">
              <label>Titre</label>
              <input className="settings-input" style={{ maxWidth: '100%' }} value={titre} onChange={e => setTitre(e.target.value)} />
            </div>
            <div className="settings-form-group">
              <label>Description (facultatif)</label>
              <textarea className="settings-input" style={{ maxWidth: '100%', minHeight: '80px', resize: 'vertical' }} value={description} onChange={e => setDescription(e.target.value)}></textarea>
            </div>
            <div className="modal-actions">
              <button className="modal-cancel" onClick={() => setShowModal(false)}>Annuler</button>
              <button className="modal-confirm" onClick={handleSave} disabled={saving}>
                {saving ? 'Enregistrement...' : 'Enregistrer'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default DepartCategories;
