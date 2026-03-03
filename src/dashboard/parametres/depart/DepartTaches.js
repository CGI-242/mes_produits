import React, { useState } from 'react';

function DepartTaches() {
  const [showDropdown, setShowDropdown] = useState(false);

  return (
    <div>
      <h2>Gestion des départs</h2>
      <p className="settings-description">Sur cette page, vous pouvez gérer vos tâches de départ</p>
      <p className="settings-description">
        Pour attribuer une tâche à un employé, allez à la page "Processus de départ" dans le profil de l'employé
      </p>
      <div style={{ position: 'relative', display: 'inline-block' }}>
        <button className="settings-add-btn" onClick={() => setShowDropdown(!showDropdown)}>
          <span className="cicon cicon-folder"></span> Ajouter une tâche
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

export default DepartTaches;
