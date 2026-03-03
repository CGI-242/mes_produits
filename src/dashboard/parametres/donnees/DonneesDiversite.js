import React, { useState } from 'react';
import useSettings from '../../../hooks/useSettings';

const defaultData = {
  options: [],
};

function DonneesDiversite({ cabinetId }) {
  const { data, setData, loading, saving, save } = useSettings('diversite', cabinetId, defaultData);
  const [showModal, setShowModal] = useState(false);
  const [newNom, setNewNom] = useState('');

  const options = data.options || [];

  const handleAdd = () => {
    if (!newNom.trim()) return;
    const maxId = options.reduce((max, o) => Math.max(max, o.id), 0);
    const updated = { ...data, options: [...options, { id: maxId + 1, nom: newNom.trim() }] };
    setData(updated);
    save(updated);
    setNewNom('');
    setShowModal(false);
  };

  const handleDelete = (id) => {
    const updated = { ...data, options: options.filter(o => o.id !== id) };
    setData(updated);
    save(updated);
  };

  if (loading) return <p>Chargement...</p>;

  return (
    <div>
      <h2>Informations sur la diversité</h2>
      <p className="settings-description">Gérer les options de production de rapports sur la diversité dans votre organisation.</p>
      <div className="settings-card-toggle" style={{ flexDirection: 'column' }}>
        <h4 style={{ margin: '0 0 8px 0' }}>Race et ethnie</h4>
        <p style={{ fontSize: '13px', color: '#666', margin: '0 0 10px 0' }}>
          Cette fonctionnalité est réservée à certains pays et n'est pas applicable en France.
          Ces informations apparaîtront sous le profil de l'employé, sous Personnel.
        </p>
        <button className="settings-add-btn" onClick={() => setShowModal(true)}>+ Ajoutez la race et l'ethnie</button>
      </div>

      {options.length > 0 && (
        <table className="settings-table">
          <thead><tr><th>Option</th><th>Actions</th></tr></thead>
          <tbody>
            {options.map(o => (
              <tr key={o.id}>
                <td>{o.nom}</td>
                <td><button className="action-btn delete" onClick={() => handleDelete(o.id)}><span className="cicon cicon-trash"></span></button></td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      {showModal && (
        <div className="settings-modal-overlay" onClick={() => setShowModal(false)}>
          <div className="settings-modal" onClick={e => e.stopPropagation()}>
            <h3>Ajouter une option de diversité</h3>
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

export default DonneesDiversite;
