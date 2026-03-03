import React from 'react';

function IntegrationsAPI() {
  return (
    <div>
      <h2>API</h2>
      <p className="settings-description" style={{ color: '#00815d' }}>
        L'API pour votre entreprise est actuellement désactivé. Pour l'activer, appuyez simplement sur le bouton ci-dessous
      </p>
      <p>
        <a href="#lire-doc" className="settings-link" style={{ color: '#00815d' }}>Lire la documentation complète ici</a>
      </p>
      <button className="settings-add-btn">Permettre l'accès API</button>
    </div>
  );
}

export default IntegrationsAPI;
