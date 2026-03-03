import React, { useState } from 'react';
import useSettings from '../../../hooks/useSettings';

const defaultData = {
  categories: [
    { id: 0, nom: 'Aucune catégorie attribuée', count: 0, actions: false },
    { id: 1, nom: 'Ordinateur', count: 0, actions: true },
    { id: 2, nom: 'Téléphone portable', count: 0, actions: true },
  ]
};

function MaterielCategories({ cabinetId }) {
  const { data, setData, loading, save } = useSettings('materiel-categories', cabinetId, defaultData);
  const [showModal, setShowModal] = useState(false);
  const [titre, setTitre] = useState('');

  const handleAdd = () => {
    if (!titre.trim()) return;
    const maxId = data.categories.reduce((max, c) => Math.max(max, c.id), 0);
    const newCategory = { id: maxId + 1, nom: titre.trim(), count: 0, actions: true };
    const updated = { ...data, categories: [...data.categories, newCategory] };
    setData(updated);
    save(updated);
    setTitre('');
    setShowModal(false);
  };

  const handleDelete = (id) => {
    const updated = { ...data, categories: data.categories.filter(c => c.id !== id) };
    setData(updated);
    save(updated);
  };

  if (loading) {
    return <div>Chargement...</div>;
  }

  return (
    <div>
      <h2>Catégories de matériel</h2>
      <p className="settings-description">Sur cette page, vous pouvez définir les catégories du matériel de votre entreprise</p>
      <button className="settings-add-btn" onClick={() => setShowModal(true)}>Ajouter un nouveau</button>
      <table className="settings-table">
        <thead>
          <tr><th>Catégorie de matériel</th><th>Matériel dans la catégorie</th><th>Actions</th></tr>
        </thead>
        <tbody>
          {data.categories.map(c => (
            <tr key={c.id}>
              <td>{c.nom}</td>
              <td>{c.count}</td>
              <td>
                {c.actions && (
                  <>
                    <button className="action-btn"><span className="cicon cicon-pencil"></span></button>
                    <button className="action-btn delete" onClick={() => handleDelete(c.id)}><span className="cicon cicon-trash"></span></button>
                  </>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {showModal && (
        <div className="settings-modal-overlay" onClick={() => setShowModal(false)}>
          <div className="settings-modal" onClick={e => e.stopPropagation()}>
            <div className="settings-form-group">
              <label>Titre</label>
              <input className="settings-input" style={{ maxWidth: '100%' }} value={titre} onChange={e => setTitre(e.target.value)} />
            </div>
            <div className="modal-actions">
              <button className="modal-cancel" onClick={() => setShowModal(false)}>Annuler</button>
              <button className="modal-confirm" onClick={handleAdd}>AJOUTER</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default MaterielCategories;
