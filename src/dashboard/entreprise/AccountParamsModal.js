import React, { useState } from 'react';

// Modal des parametres du compte apres creation d'un employe
function AccountParamsModal({ userName, onClose, onSave }) {
  const [params, setParams] = useState({
    poste: 'Employés sans poste',
    mentor: userName || '',
    responsable: userName || '',
    equipe: 'Employés sans équipe',
    emplacement: 'Employés sans emplacement',
    regime: 'Temps plein',
  });

  const handleChange = (champ, valeur) => {
    setParams(prev => ({ ...prev, [champ]: valeur }));
  };

  const handleSubmit = () => {
    onSave(params);
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content modal-params" onClick={(e) => e.stopPropagation()}>
        <h2>Param&egrave;tres du compte</h2>

        <div className="modal-form">
          <div className="form-field">
            <label>Poste</label>
            <select
              className="form-select"
              value={params.poste}
              onChange={(e) => handleChange('poste', e.target.value)}
            >
              <option>Employ&eacute;s sans poste</option>
            </select>
          </div>

          <div className="form-field">
            <label>Mentor pour l'accueil et l'int&eacute;gration <span className="info-icon" title="Le mentor aide le nouvel employé dans son intégration">&#9432;</span></label>
            <select
              className="form-select"
              value={params.mentor}
              onChange={(e) => handleChange('mentor', e.target.value)}
            >
              <option>{userName || 'Administrateur'}</option>
            </select>
          </div>

          <div className="form-field">
            <label>Responsable direct</label>
            <select
              className="form-select"
              value={params.responsable}
              onChange={(e) => handleChange('responsable', e.target.value)}
            >
              <option>{userName || 'Administrateur'}</option>
            </select>
          </div>

          <div className="form-field">
            <label>&Eacute;quipe</label>
            <select
              className="form-select"
              value={params.equipe}
              onChange={(e) => handleChange('equipe', e.target.value)}
            >
              <option>Employ&eacute;s sans &eacute;quipe</option>
            </select>
          </div>

          <div className="form-field">
            <label>Emplacement</label>
            <select
              className="form-select"
              value={params.emplacement}
              onChange={(e) => handleChange('emplacement', e.target.value)}
            >
              <option>Employ&eacute;s sans emplacement</option>
            </select>
          </div>

          <div className="form-field">
            <label>R&eacute;gime de travail</label>
            <select
              className="form-select"
              value={params.regime}
              onChange={(e) => handleChange('regime', e.target.value)}
            >
              <option>Temps plein</option>
              <option>Temps partiel</option>
            </select>
          </div>
        </div>

        <div className="modal-actions">
          <button className="btn-cancel" onClick={onClose}>Annuler</button>
          <button className="btn-create" onClick={handleSubmit}>Enregistrer</button>
        </div>
      </div>
    </div>
  );
}

export default AccountParamsModal;
