import React, { useState } from 'react';

function SettingsSecurite() {
  const [doubleAuth, setDoubleAuth] = useState(false);
  const [forcePassword, setForcePassword] = useState(false);

  return (
    <div>
      <h2>Sécurité</h2>
      <p className="settings-description">Configurez les paramètres de sécurité de votre entreprise.</p>

      <h3>Authentification à deux facteurs</h3>
      <div className="settings-card-toggle">
        <div className="card-content">
          <h4>Activer l'authentification à deux facteurs</h4>
          <p>Exiger que tous les employés utilisent l'authentification à deux facteurs pour se connecter.</p>
        </div>
        <label className="settings-toggle">
          <input type="checkbox" checked={doubleAuth} onChange={e => setDoubleAuth(e.target.checked)} />
          <span className="toggle-slider"></span>
        </label>
      </div>

      <h3>Politique de mot de passe</h3>
      <div className="settings-card-toggle">
        <div className="card-content">
          <h4>Forcer le changement de mot de passe</h4>
          <p>Exiger que les employés changent leur mot de passe tous les 90 jours.</p>
        </div>
        <label className="settings-toggle">
          <input type="checkbox" checked={forcePassword} onChange={e => setForcePassword(e.target.checked)} />
          <span className="toggle-slider"></span>
        </label>
      </div>

      <button className="settings-save-btn">Enregistrer</button>
    </div>
  );
}

export default SettingsSecurite;
