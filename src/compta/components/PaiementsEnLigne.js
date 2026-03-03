import React, { useState } from 'react';
import Icon from '../../dashboard/Icon';

function PaiementsEnLigne({ onSave }) {
  const [form, setForm] = useState({
    compteBancaire: '',
    raisonSociale: '',
    email: '',
    acceptConditions: false,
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
          Configurez les paiements en ligne pour permettre à vos clients de régler directement depuis leurs factures.
        </p>
      </div>

      <div className="compta-drawer-section">
        <h3 className="compta-drawer-section-title">Compte bancaire</h3>
        <div className="compta-form-group">
          <label className="compta-label">Compte bancaire *</label>
          <select
            className="compta-input"
            value={form.compteBancaire}
            onChange={(e) => handleChange('compteBancaire', e.target.value)}
          >
            <option value="">— Sélectionner un compte —</option>
            <option value="principal">Compte principal</option>
            <option value="secondaire">Compte secondaire</option>
          </select>
        </div>
      </div>

      <div className="compta-drawer-section">
        <h3 className="compta-drawer-section-title">Informations</h3>
        <div className="compta-form-group">
          <label className="compta-label">Raison sociale *</label>
          <input
            type="text"
            className="compta-input"
            value={form.raisonSociale}
            onChange={(e) => handleChange('raisonSociale', e.target.value)}
            placeholder="Nom de votre entreprise"
          />
        </div>
        <div className="compta-form-group">
          <label className="compta-label">Adresse e-mail *</label>
          <input
            type="email"
            className="compta-input"
            value={form.email}
            onChange={(e) => handleChange('email', e.target.value)}
            placeholder="contact@entreprise.fr"
          />
        </div>
      </div>

      <div className="compta-drawer-section">
        <h3 className="compta-drawer-section-title">Conditions Bridge</h3>
        <div className="compta-info-box">
          <Icon name="info" color="gray" />
          <span>Les paiements en ligne sont opérés par Bridge, un service sécurisé de paiement par virement bancaire.</span>
        </div>
        <label className="compta-checkbox-row">
          <input
            type="checkbox"
            checked={form.acceptConditions}
            onChange={(e) => handleChange('acceptConditions', e.target.checked)}
          />
          <span>J'accepte les conditions générales d'utilisation du service Bridge</span>
        </label>
      </div>

      <div className="compta-drawer-actions">
        <button type="submit" className="compta-btn-primary" disabled={!form.acceptConditions}>
          Enregistrer
        </button>
      </div>
    </form>
  );
}

export default PaiementsEnLigne;
