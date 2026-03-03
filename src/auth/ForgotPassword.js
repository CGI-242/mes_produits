import React, { useState } from 'react';
import API_BASE from '../utils/api';
import './Auth.css';

function ForgotPassword({ onBack, onCodeSent }) {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const res = await fetch(`${API_BASE}/api/forgot-password`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error);
      } else {
        onCodeSent(email);
      }
    } catch {
      setError('Impossible de contacter le serveur.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <div className="auth-logo">Product</div>
        <h2>Mot de passe oubli&eacute; ?</h2>
        <p className="auth-subtitle">
          Saisissez votre adresse e-mail et nous vous enverrons un code pour r&eacute;initialiser votre mot de passe.
        </p>

        {error && <div className="auth-error">{error}</div>}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="forgot-email">Adresse e-mail</label>
            <input
              id="forgot-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="votre@email.com"
              required
            />
          </div>
          <button type="submit" className="btn-primary" disabled={loading || !email}>
            {loading ? 'Envoi en cours...' : 'Envoyer le code'}
          </button>
        </form>

        <div className="auth-switch">
          <button className="link-btn" onClick={onBack}>
            &larr; Retour &agrave; la connexion
          </button>
        </div>
      </div>
      <div className="auth-footer">
        <span className="auth-footer-link">Aller &agrave; l'aide</span>
        <span className="auth-footer-link">Politique de confidentialit&eacute;</span>
        <span className="auth-footer-link">&Eacute;tat du service</span>
      </div>
    </div>
  );
}

export default ForgotPassword;
