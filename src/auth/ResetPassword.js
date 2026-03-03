import React, { useState } from 'react';
import API_BASE from '../utils/api';
import './Auth.css';

function ResetPassword({ email, onSuccess, onBack }) {
  const [code, setCode] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [renvoyerLoading, setRenvoyerLoading] = useState(false);
  const [renvoyerMessage, setRenvoyerMessage] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (password.length < 8) {
      setError('Le mot de passe doit contenir au moins 8 caract\u00e8res.');
      return;
    }

    if (password !== confirmPassword) {
      setError('Les mots de passe ne correspondent pas.');
      return;
    }

    setLoading(true);

    try {
      const res = await fetch(`${API_BASE}/api/reset-password`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, code, newPassword: password }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error);
      } else {
        onSuccess();
      }
    } catch {
      setError('Impossible de contacter le serveur.');
    } finally {
      setLoading(false);
    }
  };

  const handleRenvoyer = async () => {
    setRenvoyerLoading(true);
    setRenvoyerMessage('');
    try {
      const res = await fetch(`${API_BASE}/api/forgot-password`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });
      if (res.ok) {
        setRenvoyerMessage('Un nouveau code a \u00e9t\u00e9 envoy\u00e9.');
      }
    } catch {
      // silencieux
    } finally {
      setRenvoyerLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <div className="auth-logo">Product</div>
        <h2>R&eacute;initialiser le mot de passe</h2>
        <p className="auth-subtitle">
          Un code de v&eacute;rification a &eacute;t&eacute; envoy&eacute; &agrave; <strong>{email}</strong>.
          Saisissez-le ci-dessous avec votre nouveau mot de passe.
        </p>

        {error && <div className="auth-error">{error}</div>}
        {renvoyerMessage && <div className="auth-success">{renvoyerMessage}</div>}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="reset-code">Code de v&eacute;rification</label>
            <input
              id="reset-code"
              type="text"
              value={code}
              onChange={(e) => setCode(e.target.value.replace(/\D/g, '').slice(0, 6))}
              maxLength={6}
              placeholder="000000"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="new-password">Nouveau mot de passe</label>
            <div className="password-field">
              <input
                id="new-password"
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Minimum 8 caract&egrave;res"
                required
              />
              <button
                type="button"
                className="toggle-password"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? '\uD83D\uDE48' : '\uD83D\uDC41'}
              </button>
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="confirm-password">Confirmer le mot de passe</label>
            <div className="password-field">
              <input
                id="confirm-password"
                type={showPassword ? 'text' : 'password'}
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                required
              />
            </div>
          </div>

          <button type="submit" className="btn-primary" disabled={loading || code.length !== 6 || !password}>
            {loading ? 'R\u00e9initialisation...' : 'R\u00e9initialiser le mot de passe'}
          </button>
        </form>

        <div className="reset-links">
          <button className="link-btn" onClick={handleRenvoyer} disabled={renvoyerLoading}>
            {renvoyerLoading ? 'Envoi...' : 'Renvoyer le code'}
          </button>
          <span className="reset-sep">&middot;</span>
          <button className="link-btn" onClick={onBack}>
            Retour &agrave; la connexion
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

export default ResetPassword;
