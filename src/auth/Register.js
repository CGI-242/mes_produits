import React, { useState } from 'react';
import './Auth.css';

function Register({ onBack, onRegistered }) {
  const [form, setForm] = useState({
    nom: '', prenom: '', email: '', password: '', confirmPassword: '', telephone: '', cabinet: ''
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (form.password !== form.confirmPassword) {
      setError('Les mots de passe ne correspondent pas.');
      return;
    }

    if (form.password.length < 6) {
      setError('Le mot de passe doit contenir au moins 6 caractères.');
      return;
    }

    setLoading(true);
    try {
      const res = await fetch('http://localhost:5000/api/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          nom: form.nom,
          prenom: form.prenom,
          email: form.email,
          password: form.password,
          telephone: form.telephone,
          cabinet: form.cabinet,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error);
      } else {
        onRegistered(form.email);
      }
    } catch {
      setError('Impossible de contacter le serveur.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card auth-card-wide">
        <div className="auth-logo">Product</div>
        <h2>Créer un compte</h2>
        <p className="auth-subtitle">Créez votre cabinet et votre compte administrateur.</p>
        {error && <div className="auth-error">{error}</div>}
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="cabinet">Nom du cabinet *</label>
            <input id="cabinet" name="cabinet" type="text" value={form.cabinet} onChange={handleChange} placeholder="Ex: Cabinet AFECOM" required />
          </div>
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="nom">Nom *</label>
              <input id="nom" name="nom" type="text" value={form.nom} onChange={handleChange} required />
            </div>
            <div className="form-group">
              <label htmlFor="prenom">Prénom *</label>
              <input id="prenom" name="prenom" type="text" value={form.prenom} onChange={handleChange} required />
            </div>
          </div>
          <div className="form-group">
            <label htmlFor="reg-email">E-mail *</label>
            <input id="reg-email" name="email" type="email" value={form.email} onChange={handleChange} required />
          </div>
          <div className="form-group">
            <label htmlFor="telephone">Téléphone</label>
            <input id="telephone" name="telephone" type="tel" value={form.telephone} onChange={handleChange} />
          </div>
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="reg-password">Mot de passe *</label>
              <input id="reg-password" name="password" type="password" value={form.password} onChange={handleChange} required />
            </div>
            <div className="form-group">
              <label htmlFor="confirmPassword">Confirmer *</label>
              <input id="confirmPassword" name="confirmPassword" type="password" value={form.confirmPassword} onChange={handleChange} required />
            </div>
          </div>
          <p className="admin-note">Vous serez l'administrateur de ce cabinet.</p>
          <button type="submit" className="btn-primary" disabled={loading}>
            {loading ? 'Création...' : 'Créer mon cabinet'}
          </button>
        </form>
        <div className="auth-switch">
          Déjà un compte ? <button className="link-btn" onClick={onBack}>Se connecter</button>
        </div>
      </div>
    </div>
  );
}

export default Register;
