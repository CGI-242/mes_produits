import React, { useState } from 'react';

function ConnexionBancaire({ onSave }) {
  const [form, setForm] = useState({
    type: 'courant',
    intitule: '',
    journal: '',
    compteGeneral: '',
    iban: '',
    bic: '',
    devise: 'EUR',
    inactif: false,
  });

  const handleChange = (field, value) => {
    setForm(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (onSave) onSave(form);
  };

  return (
    <form className="compta-drawer-form" onSubmit={handleSubmit}>
      <div className="compta-drawer-section">
        <p className="compta-drawer-intro">
          Ajoutez un compte bancaire pour synchroniser automatiquement vos transactions.
        </p>
      </div>

      <div className="compta-drawer-section">
        <h3 className="compta-drawer-section-title">Type de compte</h3>
        <div className="compta-form-group">
          <label className="compta-label">Type *</label>
          <select
            className="compta-input"
            value={form.type}
            onChange={(e) => handleChange('type', e.target.value)}
          >
            <option value="courant">Compte courant</option>
            <option value="epargne">Compte épargne</option>
            <option value="caisse">Caisse</option>
          </select>
        </div>
        <div className="compta-form-group">
          <label className="compta-label">Intitulé *</label>
          <input
            type="text"
            className="compta-input"
            value={form.intitule}
            onChange={(e) => handleChange('intitule', e.target.value)}
            placeholder="Ex : Banque Principale"
          />
        </div>
      </div>

      <div className="compta-drawer-section">
        <h3 className="compta-drawer-section-title">Paramètres comptables</h3>
        <div className="compta-form-row">
          <div className="compta-form-group compta-form-half">
            <label className="compta-label">Journal</label>
            <input
              type="text"
              className="compta-input"
              value={form.journal}
              onChange={(e) => handleChange('journal', e.target.value)}
              placeholder="BQ"
            />
          </div>
          <div className="compta-form-group compta-form-half">
            <label className="compta-label">Compte général</label>
            <input
              type="text"
              className="compta-input"
              value={form.compteGeneral}
              onChange={(e) => handleChange('compteGeneral', e.target.value)}
              placeholder="512000"
            />
          </div>
        </div>
      </div>

      <div className="compta-drawer-section">
        <h3 className="compta-drawer-section-title">Coordonnées bancaires</h3>
        <div className="compta-form-group">
          <label className="compta-label">IBAN</label>
          <input
            type="text"
            className="compta-input"
            value={form.iban}
            onChange={(e) => handleChange('iban', e.target.value.toUpperCase())}
            placeholder="FR76 XXXX XXXX XXXX XXXX XXXX XXX"
          />
        </div>
        <div className="compta-form-row">
          <div className="compta-form-group compta-form-half">
            <label className="compta-label">BIC</label>
            <input
              type="text"
              className="compta-input"
              value={form.bic}
              onChange={(e) => handleChange('bic', e.target.value.toUpperCase())}
              placeholder="BNPAFRPP"
            />
          </div>
          <div className="compta-form-group compta-form-half">
            <label className="compta-label">Devise</label>
            <select
              className="compta-input"
              value={form.devise}
              onChange={(e) => handleChange('devise', e.target.value)}
            >
              <option value="EUR">EUR - Euro</option>
              <option value="USD">USD - Dollar américain</option>
              <option value="GBP">GBP - Livre sterling</option>
              <option value="XAF">XAF - Franc CFA</option>
            </select>
          </div>
        </div>
      </div>

      <div className="compta-drawer-section">
        <label className="compta-checkbox-row">
          <input
            type="checkbox"
            checked={form.inactif}
            onChange={(e) => handleChange('inactif', e.target.checked)}
          />
          <span>Marquer comme inactif</span>
        </label>
      </div>

      <div className="compta-drawer-actions">
        <button type="submit" className="compta-btn-primary">
          Enregistrer
        </button>
      </div>
    </form>
  );
}

export default ConnexionBancaire;
