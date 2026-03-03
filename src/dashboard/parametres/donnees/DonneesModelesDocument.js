import React, { useState } from 'react';
import useSettings from '../../../hooks/useSettings';

const defaultData = {
  modeles: [],
  identifiants: [],
};

function DonneesModelesDocument({ cabinetId }) {
  const { data, setData, loading, saving, save } = useSettings('modeles-document', cabinetId, defaultData);
  const [showModal, setShowModal] = useState(false);
  const [modalType, setModalType] = useState('modele');
  const [newNom, setNewNom] = useState('');

  const modeles = data.modeles || [];
  const identifiants = data.identifiants || [];

  const openModal = (type) => {
    setModalType(type);
    setNewNom('');
    setShowModal(true);
  };

  const handleAdd = () => {
    if (!newNom.trim()) return;
    let updated;
    if (modalType === 'modele') {
      const maxId = modeles.reduce((max, m) => Math.max(max, m.id), 0);
      updated = { ...data, modeles: [...modeles, { id: maxId + 1, nom: newNom.trim() }] };
    } else {
      const maxId = identifiants.reduce((max, i) => Math.max(max, i.id), 0);
      updated = { ...data, identifiants: [...identifiants, { id: maxId + 1, nom: newNom.trim() }] };
    }
    setData(updated);
    save(updated);
    setNewNom('');
    setShowModal(false);
  };

  const handleDeleteModele = (id) => {
    const updated = { ...data, modeles: modeles.filter(m => m.id !== id) };
    setData(updated);
    save(updated);
  };

  const handleDeleteIdentifiant = (id) => {
    const updated = { ...data, identifiants: identifiants.filter(i => i.id !== id) };
    setData(updated);
    save(updated);
  };

  if (loading) return <p>Chargement...</p>;

  return (
    <div>
      <h2>Modèles de document</h2>
      <p className="settings-description">Configurez un modèle standard et générez automatiquement des documents basés sur les données des employés</p>
      <button className="settings-add-btn" onClick={() => openModal('modele')}>+ Nouveau modèle</button>
      {modeles.length > 0 && (
        <table className="settings-table">
          <thead><tr><th>Nom</th><th>Actions</th></tr></thead>
          <tbody>
            {modeles.map(m => (
              <tr key={m.id}>
                <td>{m.nom}</td>
                <td><button className="action-btn delete" onClick={() => handleDeleteModele(m.id)}><span className="cicon cicon-trash"></span></button></td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      <h3>Identifiants de document</h3>
      <p className="settings-description">Cette fonctionnalité vous permet de générer des identifiants de document uniques à l'aide d'un modèle personnalisé et de les allouer à des modèles de document.</p>
      <button className="settings-add-btn" onClick={() => openModal('identifiant')}>+ Nouvel identifiant de document</button>
      {identifiants.length > 0 && (
        <table className="settings-table">
          <thead><tr><th>Nom</th><th>Actions</th></tr></thead>
          <tbody>
            {identifiants.map(i => (
              <tr key={i.id}>
                <td>{i.nom}</td>
                <td><button className="action-btn delete" onClick={() => handleDeleteIdentifiant(i.id)}><span className="cicon cicon-trash"></span></button></td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      {showModal && (
        <div className="settings-modal-overlay" onClick={() => setShowModal(false)}>
          <div className="settings-modal" onClick={e => e.stopPropagation()}>
            <h3>{modalType === 'modele' ? 'Nouveau modèle de document' : 'Nouvel identifiant de document'}</h3>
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

export default DonneesModelesDocument;
