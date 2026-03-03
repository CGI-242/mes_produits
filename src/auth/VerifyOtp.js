import React, { useState, useEffect } from 'react';
import API_BASE from '../utils/api';
import './Auth.css';

function VerifyOtp({ email, onVerified }) {
  const [code, setCode] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [renvoyerLoading, setRenvoyerLoading] = useState(false);
  const [renvoyerMessage, setRenvoyerMessage] = useState('');

  // Envoyer le code OTP par email au chargement
  useEffect(() => {
    if (email) {
      fetch(`${API_BASE}/api/send-otp-email`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      }).catch(() => {});
    }
  }, [email]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const res = await fetch(`${API_BASE}/api/verify-otp`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, code }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error);
      } else {
        onVerified();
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
      const res = await fetch(`${API_BASE}/api/send-otp-email`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });
      if (res.ok) {
        setRenvoyerMessage('Un nouveau code a \u00e9t\u00e9 envoy\u00e9 \u00e0 votre adresse e-mail.');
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
        <h2>V&eacute;rifiez votre identit&eacute;</h2>
        <p className="auth-subtitle">
          Un code de v&eacute;rification a &eacute;t&eacute; envoy&eacute; &agrave; <strong>{email}</strong>.
        </p>

        {error && <div className="auth-error">{error}</div>}
        {renvoyerMessage && <div className="auth-success">{renvoyerMessage}</div>}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="otp">Saisissez le code &agrave; 6 chiffres</label>
            <input
              id="otp"
              type="text"
              value={code}
              onChange={(e) => setCode(e.target.value.replace(/\D/g, '').slice(0, 6))}
              maxLength={6}
              placeholder="000000"
              required
            />
          </div>
          <button type="submit" className="btn-primary" disabled={loading || code.length !== 6}>
            {loading ? 'V\u00e9rification...' : 'V\u00e9rifier'}
          </button>
        </form>

        <div className="reset-links">
          <button className="link-btn" onClick={handleRenvoyer} disabled={renvoyerLoading}>
            {renvoyerLoading ? 'Envoi...' : 'Renvoyer le code'}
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

export default VerifyOtp;
