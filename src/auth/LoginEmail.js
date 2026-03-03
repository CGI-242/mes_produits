import React, { useState } from 'react';
import './Auth.css';

function LoginEmail({ onNext }) {
  const [email, setEmail] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email) {
      onNext(email);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <div className="auth-logo">Sage</div>
        <h2>Connectez-vous ou créez un compte</h2>
        <p className="auth-subtitle">Saisissez votre e-mail pour commencer.</p>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="email">E-mail</label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="votre@email.com"
              required
            />
          </div>
          <button type="submit" className="btn-primary">Continuer</button>
        </form>
      </div>
      <div className="auth-footer">
        <a href="#aide">Aller à l'aide (s'ouvre dans un nouvel onglet)</a>
        <a href="#confidentialite">Politique de confidentialité</a>
        <a href="#etat">État du service</a>
      </div>
    </div>
  );
}

export default LoginEmail;
