import React, { useState } from 'react';
import { COMPANY_CONFIG, DEVISES } from '../../../AutoEntryData';

function InfosEntreprise({ companyName, onToast }) {
  const [form, setForm] = useState({
    nom: companyName || COMPANY_CONFIG.nom,
    email: COMPANY_CONFIG.email,
    adresse: COMPANY_CONFIG.adresse,
    codePostal: COMPANY_CONFIG.codePostal,
    ville: COMPANY_CONFIG.ville,
    pays: COMPANY_CONFIG.pays,
    siret: COMPANY_CONFIG.siret,
    tvaIntra: COMPANY_CONFIG.tvaIntra,
    devise: COMPANY_CONFIG.devise,
    telephone: '',
    siteWeb: '',
  });

  const updateField = (field, value) => {
    setForm(prev => ({ ...prev, [field]: value }));
  };

  const handleSave = () => {
    if (onToast) onToast('Informations enregistrées');
  };

  return (
    <div className="ae-param-section">
      <h3 className="ae-param-title">Informations de l'entreprise</h3>
      <p className="ae-param-desc">Coordonnées et informations légales de votre entreprise.</p>

      <div className="ae-form-row">
        <div className="ae-form-group ae-form-half">
          <label className="ae-label">Raison sociale</label>
          <input type="text" className="ae-input" value={form.nom} onChange={(e) => updateField('nom', e.target.value)} />
        </div>
        <div className="ae-form-group ae-form-half">
          <label className="ae-label">E-mail</label>
          <input type="email" className="ae-input" value={form.email} onChange={(e) => updateField('email', e.target.value)} />
        </div>
      </div>

      <div className="ae-form-group">
        <label className="ae-label">Adresse</label>
        <input type="text" className="ae-input" value={form.adresse} onChange={(e) => updateField('adresse', e.target.value)} />
      </div>

      <div className="ae-form-row">
        <div className="ae-form-group ae-form-quarter">
          <label className="ae-label">Code postal</label>
          <input type="text" className="ae-input" value={form.codePostal} onChange={(e) => updateField('codePostal', e.target.value)} />
        </div>
        <div className="ae-form-group ae-form-half">
          <label className="ae-label">Ville</label>
          <input type="text" className="ae-input" value={form.ville} onChange={(e) => updateField('ville', e.target.value)} />
        </div>
        <div className="ae-form-group ae-form-quarter">
          <label className="ae-label">Pays</label>
          <input type="text" className="ae-input" value={form.pays} onChange={(e) => updateField('pays', e.target.value)} />
        </div>
      </div>

      <div className="ae-form-row">
        <div className="ae-form-group ae-form-half">
          <label className="ae-label">SIRET</label>
          <input type="text" className="ae-input" value={form.siret} onChange={(e) => updateField('siret', e.target.value)} />
        </div>
        <div className="ae-form-group ae-form-half">
          <label className="ae-label">N° TVA intracommunautaire</label>
          <input type="text" className="ae-input" value={form.tvaIntra} onChange={(e) => updateField('tvaIntra', e.target.value)} />
        </div>
      </div>

      <div className="ae-form-row">
        <div className="ae-form-group ae-form-third">
          <label className="ae-label">Devise</label>
          <select className="ae-input" value={form.devise} onChange={(e) => updateField('devise', e.target.value)}>
            {DEVISES.map(d => (
              <option key={d.value} value={d.value}>{d.label}</option>
            ))}
          </select>
        </div>
        <div className="ae-form-group ae-form-third">
          <label className="ae-label">Téléphone</label>
          <input type="tel" className="ae-input" value={form.telephone} onChange={(e) => updateField('telephone', e.target.value)} placeholder="01 23 45 67 89" />
        </div>
        <div className="ae-form-group ae-form-third">
          <label className="ae-label">Site web</label>
          <input type="url" className="ae-input" value={form.siteWeb} onChange={(e) => updateField('siteWeb', e.target.value)} placeholder="https://" />
        </div>
      </div>

      <div className="ae-form-actions">
        <button className="ae-btn-primary" onClick={handleSave}>Enregistrer</button>
      </div>
    </div>
  );
}

export default InfosEntreprise;
