import React from 'react';
import './Auth.css';

function Logout({ userName, onReconnect }) {
  return (
    <div className="auth-page">
      <div className="auth-card">
        <div className="auth-logo">Product</div>
        <h2>Vous êtes déconnecté</h2>
        <p className="auth-subtitle">
          {userName
            ? `La session de ${userName} a été fermée avec succès.`
            : 'Votre session a été fermée avec succès.'}
        </p>
        <div className="logout-icon" style={{ textAlign: 'center', margin: '30px 0' }}>
          <div style={{
            width: '80px',
            height: '80px',
            borderRadius: '50%',
            backgroundColor: '#eafaf1',
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}>
            <span style={{ fontSize: '36px', color: '#00815d' }}>&#10003;</span>
          </div>
        </div>
        <button className="btn-primary" onClick={onReconnect}>
          Se reconnecter
        </button>
      </div>
      <div className="auth-footer">
        <a href="#aide">Aller à l'aide (s'ouvre dans un nouvel onglet)</a>
        <a href="#confidentialite">Politique de confidentialité</a>
        <a href="#etat">État du service</a>
      </div>
    </div>
  );
}

export default Logout;
