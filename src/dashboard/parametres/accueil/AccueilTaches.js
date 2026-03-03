import React, { useState } from 'react';

function AccueilTaches() {
  const [showDropdown, setShowDropdown] = useState(false);

  return (
    <div>
      <h2>Accueil et intégration</h2>
      <p className="settings-description" style={{ color: '#00815d' }}>
        Ici vous pouvez gérer vos tâches d'accueil et d'intégration
      </p>
      <p className="settings-description">
        Pour attribuer une tâche à un employé, allez à la page « Accueil et intégration » dans le profil de l'employé
      </p>
      <div style={{ position: 'relative', display: 'inline-block' }}>
        <button className="settings-add-btn" onClick={() => setShowDropdown(!showDropdown)}>
          <span className="cicon cicon-plus"></span> Ajouter une tâche
        </button>
        {showDropdown && (
          <div className="settings-dropdown-menu">
            <button className="settings-dropdown-item" onClick={() => setShowDropdown(false)}>Simple</button>
            <button className="settings-dropdown-item" onClick={() => setShowDropdown(false)}>Document</button>
          </div>
        )}
      </div>
    </div>
  );
}

export default AccueilTaches;
