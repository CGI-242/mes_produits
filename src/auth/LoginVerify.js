import React, { useState } from 'react';
import './Auth.css';

function LoginVerify({ onNext }) {
  const [code, setCode] = useState('');
  const [remember, setRemember] = useState(true);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (code.length === 6) {
      onNext();
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <div className="auth-logo">Sage</div>
        <h2>Vérifiez votre identité</h2>
        <p className="auth-subtitle">Nous avons envoyé un SMS au :</p>
        <div className="phone-display">XXXXXXXXX9424</div>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="code">Saisissez le code à 6 chiffres</label>
            <input
              id="code"
              type="text"
              value={code}
              onChange={(e) => setCode(e.target.value.replace(/\D/g, '').slice(0, 6))}
              maxLength={6}
              required
            />
          </div>
          <div className="checkbox-group">
            <input
              type="checkbox"
              id="remember"
              checked={remember}
              onChange={(e) => setRemember(e.target.checked)}
            />
            <label htmlFor="remember">Se souvenir de moi sur cet appareil pendant 30 jours</label>
          </div>
          <button type="submit" className="btn-primary">Continuer</button>
        </form>
        <div className="verify-links">
          <p>Vous n'avez pas reçu de code ? <a href="#resend">Renvoyer le code</a> ou <a href="#call">recevoir un appel</a></p>
          <a href="#other">Confirmer votre identité d'une autre manière</a>
          <a href="#aide">Aller à l'aide (s'ouvre dans un nouvel onglet)</a>
        </div>
      </div>
      <div className="auth-footer">
        <a href="#aide">Aller à l'aide (s'ouvre dans un nouvel onglet)</a>
        <a href="#confidentialite">Politique de confidentialité</a>
        <a href="#etat">État du service</a>
      </div>
    </div>
  );
}

export default LoginVerify;
