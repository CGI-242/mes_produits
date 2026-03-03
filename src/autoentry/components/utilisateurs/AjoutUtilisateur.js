import React, { useState } from 'react';
import { ROLES_UTILISATEUR } from '../../AutoEntryData';

function AjoutUtilisateur({ onSubmit, onCancel }) {
  const [form, setForm] = useState({
    prenom: '',
    nom: '',
    email: '',
    role: 'collaborateur',
  });

  const updateField = (field, value) => {
    setForm(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = () => {
    if (!form.prenom || !form.nom || !form.email) return;
    onSubmit(form);
  };

  return (
    <div className="ae-form-inline ae-form-card">
      <h3 className="ae-form-card-title">Nouvel utilisateur</h3>
      <div className="ae-form-row">
        <div className="ae-form-group ae-form-half">
          <label className="ae-label">Prénom</label>
          <input
            type="text"
            className="ae-input"
            value={form.prenom}
            onChange={(e) => updateField('prenom', e.target.value)}
            placeholder="Prénom"
          />
        </div>
        <div className="ae-form-group ae-form-half">
          <label className="ae-label">Nom</label>
          <input
            type="text"
            className="ae-input"
            value={form.nom}
            onChange={(e) => updateField('nom', e.target.value)}
            placeholder="Nom"
          />
        </div>
      </div>
      <div className="ae-form-row">
        <div className="ae-form-group ae-form-half">
          <label className="ae-label">Adresse e-mail</label>
          <input
            type="email"
            className="ae-input"
            value={form.email}
            onChange={(e) => updateField('email', e.target.value)}
            placeholder="email@exemple.com"
          />
        </div>
        <div className="ae-form-group ae-form-half">
          <label className="ae-label">Rôle</label>
          <select
            className="ae-input"
            value={form.role}
            onChange={(e) => updateField('role', e.target.value)}
          >
            {ROLES_UTILISATEUR.map(r => (
              <option key={r.value} value={r.value}>{r.label}</option>
            ))}
          </select>
        </div>
      </div>
      <div className="ae-form-actions">
        <button className="ae-btn-secondary" onClick={onCancel}>Annuler</button>
        <button className="ae-btn-primary" onClick={handleSubmit}>Ajouter</button>
      </div>
    </div>
  );
}

export default AjoutUtilisateur;
