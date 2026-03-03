import React, { useState } from 'react';
import useSettings from '../../../hooks/useSettings';

function DonneesDocumentsTracables({ cabinetId }) {
  const { data: categories, setData, loading, saving, save } = useSettings('documents-tracables', cabinetId, []);
  const [showModal, setShowModal] = useState(false);
  const [newNom, setNewNom] = useState('');

  const handleAdd = () => {
    if (!newNom.trim()) return;
    const maxId = categories.reduce((max, c) => Math.max(max, c.id), 0);
    const updated = [...categories, { id: maxId + 1, nom: newNom.trim(), count: 0 }];
    setData(updated);
    save(updated);
    setNewNom('');
    setShowModal(false);
  };

  const handleDelete = (id) => {
    const updated = categories.filter(c => c.id !== id);
    setData(updated);
    save(updated);
  };

  if (loading) return <p>Chargement...</p>;

  return (
    <div>
      <h2>Documents traçables</h2>
      {categories.length === 0 ? (
        <div className="settings-empty-state">
          <div className="empty-icon"><span className="cicon cicon-folder" style={{ fontSize: '60px', color: '#ccc' }}></span></div>
          <h3>Créez votre premier type de document traçable</h3>
          <p>Les documents traçables vous permettent de demander des documents spécifiques à vos employés.</p>
          <p>Par exemple :</p>
          <ul>
            <li>Résultats des tests Covid-19</li>
            <li>Habilitation de sécurité</li>
            <li>Certificats de formation des opérateurs</li>
          </ul>
          <p>Faites le suivi des documents qui ont été fournis et de leur date d'expiration.</p>
          <button className="settings-add-btn" onClick={() => setShowModal(true)}>+ Ajouter une catégorie de document traçable</button>
        </div>
      ) : (
        <>
          <button className="settings-add-btn" onClick={() => setShowModal(true)}>+ Ajouter une catégorie de document traçable</button>
          <table className="settings-table">
            <thead>
              <tr><th>Catégorie</th><th>Documents</th><th>Actions</th></tr>
            </thead>
            <tbody>
              {categories.map(c => (
                <tr key={c.id}>
                  <td>{c.nom}</td>
                  <td>{c.count}</td>
                  <td>
                    <button className="action-btn delete" onClick={() => handleDelete(c.id)}><span className="cicon cicon-trash"></span></button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </>
      )}

      {showModal && (
        <div className="settings-modal-overlay" onClick={() => setShowModal(false)}>
          <div className="settings-modal" onClick={e => e.stopPropagation()}>
            <h3>Ajouter une catégorie de document traçable</h3>
            <div className="settings-form-group">
              <label>Nom de la catégorie</label>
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

export default DonneesDocumentsTracables;
