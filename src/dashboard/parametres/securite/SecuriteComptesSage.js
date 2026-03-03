import React from 'react';

function SecuriteComptesSage() {
  return (
    <div>
      <h2>Comptes Sage et authentification à deux facteurs</h2>
      <p className="settings-description">
        Utilisez l'option Comptes Sage pour vous connecter à tous les produits Sage en toute sécurité et activer l'authentification à deux facteurs.
      </p>

      <h3>Comptes Sage</h3>
      <p>
        <a href="#en-savoir-plus" className="settings-link" style={{ color: '#00815d' }}>
          En savoir plus sur les comptes Sage (s'ouvre dans une nouvelle fenêtre)
        </a>
      </p>

      <div className="settings-card" style={{ border: '1px solid #e0e0e0', borderRadius: '8px', padding: '24px', marginBottom: '24px' }}>
        <h4>Activer les comptes Sage pour mon entreprise</h4>
        <p className="settings-description">
          Nous mettons à jour la façon dont les utilisateurs de Sage HR se connectent et accèdent aux produits Sage.
        </p>
        <h4>Qu'est-ce qui change ?</h4>
        <p className="settings-description">
          Les utilisateurs de Sage HR peuvent utiliser l'option Comptes Sage, notre authentification unique (SSO) sécurisée. Cela signifie que les administrateurs de Sage HR peuvent :
        </p>
        <ul style={{ fontSize: '14px', color: '#555', marginBottom: '16px' }}>
          <li>accédez à tous les produits Sage avec une seule connexion et</li>
          <li>activer l'authentification à 2 facteurs (2FA) pour plus de sécurité.</li>
        </ul>
        <h4>Que se passe-t-il ensuite ?</h4>
        <p className="settings-description">
          Lorsque vous activez l'option Comptes Sage, les employés existants recevront un e-mail contenant des instructions pour créer leur compte Sage. Les employés doivent créer un compte Sage pour se connecter à Sage HR.
        </p>
        <div className="settings-info-banner green" style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '12px 16px', borderRadius: '6px', marginTop: '16px' }}>
          <span style={{ color: '#00815d', fontSize: '24px' }}>&#10004;</span>
          <span>L'option Comptes Sage est activée</span>
        </div>
      </div>

      <h3>Activer l'authentification à deux facteurs</h3>
      <p>
        <a href="#en-savoir-2fa" className="settings-link" style={{ color: '#00815d' }}>
          En savoir plus sur l'authentification à deux facteurs (s'ouvre dans une nouvelle fenêtre)
        </a>
      </p>

      <div className="settings-card" style={{ border: '1px solid #e0e0e0', borderRadius: '8px', padding: '24px' }}>
        <h4>Activer l'authentification à deux facteurs</h4>
        <p className="settings-description">
          L'authentification à deux facteurs exige que tous les utilisateurs saisissent un code secret à usage unique et leur propre mot de passe lorsqu'ils se connectent à Sage HR.
        </p>
        <p className="settings-description">
          L'authentification à deux facteurs s'appliquera également à tous les autres produits Sage que vous et vos employés utilisez.
        </p>
        <button className="settings-add-btn">Activer l'authentification à deux facteurs</button>
      </div>
    </div>
  );
}

export default SecuriteComptesSage;
