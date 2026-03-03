import React, { useState } from 'react';
import './Auth.css';

function LoginPassword({ email, onNext, onBack }) {
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const res = await fetch('http://localhost:5000/api/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error);
      } else {
        onNext(data.user);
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
        <h2>Connexion</h2>
        {error && <div className="auth-error">{error}</div>}
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Adresse e-mail</label>
            <div className="email-display">
              <span>{email}</span>
              <button type="button" className="link-btn" onClick={onBack}>Modifier</button>
            </div>
          </div>
          <div className="form-group">
            <label htmlFor="password">Mot de passe</label>
            <div className="password-field">
              <input
                id="password"
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
              <button
                type="button"
                className="toggle-password"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? '🙈' : '👁'}
              </button>
            </div>
          </div>
          <a href="#forgot" className="forgot-link">Mot de passe oublié ?</a>
          <button type="submit" className="btn-primary" disabled={loading}>
            {loading ? 'Connexion...' : 'Connexion'}
          </button>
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

export default LoginPassword;
