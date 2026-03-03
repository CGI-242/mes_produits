import React, { useState } from 'react';
import useSettings from '../../../hooks/useSettings';

const defaultData = {
  champsEmploye: [],
  champsEnfants: [],
};

function DonneesChampsPersonnalises({ cabinetId }) {
  const { data, setData, loading, saving, save } = useSettings('champs-personnalises', cabinetId, defaultData);
  const [showModal, setShowModal] = useState(false);
  const [modalType, setModalType] = useState('employe');
  const [newNom, setNewNom] = useState('');
  const [newType, setNewType] = useState('Texte');

  const champsEmploye = data.champsEmploye || [];
  const champsEnfants = data.champsEnfants || [];

  const openModal = (type) => {
    setModalType(type);
    setNewNom('');
    setNewType('Texte');
    setShowModal(true);
  };

  const handleAdd = () => {
    if (!newNom.trim()) return;
    const list = modalType === 'employe' ? champsEmploye : champsEnfants;
    const maxId = list.reduce((max, c) => Math.max(max, c.id), 0);
    const newItem = { id: maxId + 1, nom: newNom.trim(), type: newType };
    let updated;
    if (modalType === 'employe') {
      updated = { ...data, champsEmploye: [...champsEmploye, newItem] };
    } else {
      updated = { ...data, champsEnfants: [...champsEnfants, newItem] };
    }
    setData(updated);
    save(updated);
    setNewNom('');
    setShowModal(false);
  };

  const handleDelete = (id, section) => {
    let updated;
    if (section === 'employe') {
      updated = { ...data, champsEmploye: champsEmploye.filter(c => c.id !== id) };
    } else {
      updated = { ...data, champsEnfants: champsEnfants.filter(c => c.id !== id) };
    }
    setData(updated);
    save(updated);
  };

  if (loading) return <p>Chargement...</p>;

  return (
    <div>
      <h2>Champs personnalisés</h2>
      <p className="settings-description">Sur cette page, vous pouvez définir des champs personnalisés.</p>
      <button className="settings-add-btn" onClick={() => openModal('employe')}>+ Ajouter un nouveau</button>
      {champsEmploye.length > 0 && (
        <table className="settings-table">
          <thead><tr><th>Nom</th><th>Type</th><th>Actions</th></tr></thead>
          <tbody>
            {champsEmploye.map(c => (
              <tr key={c.id}>
                <td>{c.nom}</td>
                <td>{c.type}</td>
                <td><button className="action-btn delete" onClick={() => handleDelete(c.id, 'employe')}><span className="cicon cicon-trash"></span></button></td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      <h3>Champs personnalisés enfants</h3>
      <p className="settings-description">Sur cette page, vous pouvez configurer les champs personnalisés des enfants d'employés.</p>
      <button className="settings-add-btn" onClick={() => openModal('enfant')}>+ Ajouter un nouveau</button>
      {champsEnfants.length > 0 && (
        <table className="settings-table">
          <thead><tr><th>Nom</th><th>Type</th><th>Actions</th></tr></thead>
          <tbody>
            {champsEnfants.map(c => (
              <tr key={c.id}>
                <td>{c.nom}</td>
                <td>{c.type}</td>
                <td><button className="action-btn delete" onClick={() => handleDelete(c.id, 'enfant')}><span className="cicon cicon-trash"></span></button></td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      {showModal && (
        <div className="settings-modal-overlay" onClick={() => setShowModal(false)}>
          <div className="settings-modal" onClick={e => e.stopPropagation()}>
            <h3>{modalType === 'employe' ? 'Ajouter un champ personnalisé' : 'Ajouter un champ enfant'}</h3>
            <div className="settings-form-group">
              <label>Nom du champ</label>
              <input className="settings-input" style={{ maxWidth: '100%' }} value={newNom} onChange={e => setNewNom(e.target.value)} />
            </div>
            <div className="settings-form-group">
              <label>Type</label>
              <select className="settings-select" style={{ maxWidth: '100%' }} value={newType} onChange={e => setNewType(e.target.value)}>
                <option>Texte</option>
                <option>Nombre</option>
                <option>Date</option>
                <option>Liste déroulante</option>
              </select>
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

export default DonneesChampsPersonnalises;
