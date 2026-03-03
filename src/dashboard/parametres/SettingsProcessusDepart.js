import React from 'react';

function SettingsProcessusDepart() {
  return (
    <div>
      <h2>Processus de départ</h2>
      <p className="settings-description">Configurez les modèles et les processus de départ pour les employés quittant l'entreprise.</p>
      <button className="settings-add-btn">+ Créer un modèle de départ</button>
      <p style={{ color: '#888', fontSize: '14px' }}>Aucun modèle de processus de départ configuré</p>
    </div>
  );
}

export default SettingsProcessusDepart;
