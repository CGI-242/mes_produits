import React from 'react';

function AutorisationsAutorisations() {
  return (
    <div>
      <h2>Autorisations</h2>
      <p className="settings-description">Configurer les autorisations de chaque rôle dans Product</p>
      <div className="settings-form-group">
        <label>Sélectionner un rôle</label>
        <select className="settings-select">
          <option value="">-- Choisir un rôle --</option>
          <option>Administrateur des annonces</option>
          <option>Administrateur du matériel</option>
          <option>Responsable direct</option>
          <option>Employé</option>
          <option>Administrateur des employés</option>
        </select>
      </div>
      <div style={{ textAlign: 'center', padding: '40px 0', color: '#888' }}>
        <h3 style={{ color: '#333' }}>Sélectionnez un rôle pour configurer les autorisations</h3>
        <p>Besoin d'aide ? <span className="settings-link">Cliquez ici</span> pour en savoir plus sur les autorisations dans Product</p>
      </div>
    </div>
  );
}

export default AutorisationsAutorisations;
