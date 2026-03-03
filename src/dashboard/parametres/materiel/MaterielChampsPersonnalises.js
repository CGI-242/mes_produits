import React, { useState } from 'react';

function MaterielChampsPersonnalises() {
  const [showModal, setShowModal] = useState(false);
  const [nomChamp, setNomChamp] = useState('');
  const [typeChamp, setTypeChamp] = useState('Texte');
  const [description, setDescription] = useState('');
  const [visibleEmploye, setVisibleEmploye] = useState(true);
  const [visibleInventaire, setVisibleInventaire] = useState(false);

  return (
    <div>
      <h2>Champs personnalisés</h2>
      <p className="settings-description">Sur cette page, vous pouvez configurer des champs personnalisés pour le matériel.</p>
      <button className="settings-add-btn" onClick={() => setShowModal(true)}>
        <span className="cicon cicon-list"></span> Ajouter un nouveau
      </button>

      {showModal && (
        <div className="settings-modal-overlay" onClick={() => setShowModal(false)}>
          <div className="settings-modal" onClick={e => e.stopPropagation()}>
            <h3>Créer un nouveau champ personnalisé</h3>
            <div className="settings-form-group">
              <label>Nom du champ</label>
              <input className="settings-input" style={{ maxWidth: '100%' }} value={nomChamp} onChange={e => setNomChamp(e.target.value)} />
            </div>
            <div className="settings-form-group">
              <label>Type</label>
              <select className="settings-select" style={{ maxWidth: '100%' }} value={typeChamp} onChange={e => setTypeChamp(e.target.value)}>
                <option>Texte</option>
                <option>Nombre</option>
                <option>Date</option>
                <option>Liste déroulante</option>
              </select>
            </div>
            <div className="settings-form-group">
              <label>Description du champ</label>
              <textarea className="settings-input" style={{ maxWidth: '100%', minHeight: '80px', resize: 'vertical' }} value={description} onChange={e => setDescription(e.target.value)}></textarea>
            </div>
            <div className="settings-checkbox-group">
              <label>
                <input type="checkbox" checked={visibleEmploye} onChange={e => setVisibleEmploye(e.target.checked)} />
                {' '}Visible par l'employé
              </label>
              <label>
                <input type="checkbox" checked={visibleInventaire} onChange={e => setVisibleInventaire(e.target.checked)} />
                {' '}Visible dans l'inventaire et les rapports
              </label>
            </div>
            <div className="modal-actions">
              <button className="modal-cancel" onClick={() => setShowModal(false)}>Annuler</button>
              <button className="modal-confirm" onClick={() => setShowModal(false)}>Ajouter</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default MaterielChampsPersonnalises;
