import React, { useState } from 'react';
import { DEFAULT_PARAMETRES_COMPTABLES } from '../../../AutoEntryData';

function ParametresComptables({ onToast }) {
  const [form, setForm] = useState({ ...DEFAULT_PARAMETRES_COMPTABLES });

  const updateField = (field, value) => {
    setForm(prev => ({ ...prev, [field]: value }));
  };

  const handleSave = () => {
    if (onToast) onToast('Paramètres comptables enregistrés');
  };

  return (
    <div className="ae-param-section">
      <h3 className="ae-param-title">Paramètres comptables</h3>
      <p className="ae-param-desc">Configuration du plan comptable et des journaux par défaut.</p>

      <div className="ae-form-group">
        <label className="ae-label">Plan comptable</label>
        <select className="ae-input" value={form.planComptable} onChange={(e) => updateField('planComptable', e.target.value)}>
          <option value="PCG 2025">PCG 2025</option>
          <option value="PCG 2024">PCG 2024</option>
          <option value="SYSCOHADA">SYSCOHADA</option>
        </select>
      </div>

      <h4 className="ae-param-subtitle">Journaux</h4>
      <div className="ae-form-row">
        <div className="ae-form-group ae-form-quarter">
          <label className="ae-label">Journal achats</label>
          <input type="text" className="ae-input" value={form.journalAchat} onChange={(e) => updateField('journalAchat', e.target.value)} />
        </div>
        <div className="ae-form-group ae-form-quarter">
          <label className="ae-label">Journal ventes</label>
          <input type="text" className="ae-input" value={form.journalVente} onChange={(e) => updateField('journalVente', e.target.value)} />
        </div>
        <div className="ae-form-group ae-form-quarter">
          <label className="ae-label">Journal banque</label>
          <input type="text" className="ae-input" value={form.journalBanque} onChange={(e) => updateField('journalBanque', e.target.value)} />
        </div>
        <div className="ae-form-group ae-form-quarter">
          <label className="ae-label">Journal OD</label>
          <input type="text" className="ae-input" value={form.journalOD} onChange={(e) => updateField('journalOD', e.target.value)} />
        </div>
      </div>

      <h4 className="ae-param-subtitle">Comptes par défaut</h4>
      <div className="ae-form-row">
        <div className="ae-form-group ae-form-half">
          <label className="ae-label">Charges (classe)</label>
          <input type="text" className="ae-input" value={form.compteCharges} onChange={(e) => updateField('compteCharges', e.target.value)} />
        </div>
        <div className="ae-form-group ae-form-half">
          <label className="ae-label">Produits (classe)</label>
          <input type="text" className="ae-input" value={form.compteProduits} onChange={(e) => updateField('compteProduits', e.target.value)} />
        </div>
      </div>
      <div className="ae-form-row">
        <div className="ae-form-group ae-form-half">
          <label className="ae-label">TVA déductible</label>
          <input type="text" className="ae-input" value={form.compteTVADeductible} onChange={(e) => updateField('compteTVADeductible', e.target.value)} />
        </div>
        <div className="ae-form-group ae-form-half">
          <label className="ae-label">TVA collectée</label>
          <input type="text" className="ae-input" value={form.compteTVACollectee} onChange={(e) => updateField('compteTVACollectee', e.target.value)} />
        </div>
      </div>
      <div className="ae-form-row">
        <div className="ae-form-group ae-form-half">
          <label className="ae-label">Fournisseurs</label>
          <input type="text" className="ae-input" value={form.compteFournisseurs} onChange={(e) => updateField('compteFournisseurs', e.target.value)} />
        </div>
        <div className="ae-form-group ae-form-half">
          <label className="ae-label">Clients</label>
          <input type="text" className="ae-input" value={form.compteClients} onChange={(e) => updateField('compteClients', e.target.value)} />
        </div>
      </div>

      <h4 className="ae-param-subtitle">Exercice comptable</h4>
      <div className="ae-form-row">
        <div className="ae-form-group ae-form-half">
          <label className="ae-label">Début de l'exercice</label>
          <input type="text" className="ae-input" value={form.exerciceDebut} onChange={(e) => updateField('exerciceDebut', e.target.value)} placeholder="JJ/MM/AAAA" />
        </div>
        <div className="ae-form-group ae-form-half">
          <label className="ae-label">Fin de l'exercice</label>
          <input type="text" className="ae-input" value={form.exerciceFin} onChange={(e) => updateField('exerciceFin', e.target.value)} placeholder="JJ/MM/AAAA" />
        </div>
      </div>

      <div className="ae-form-actions">
        <button className="ae-btn-primary" onClick={handleSave}>Enregistrer</button>
      </div>
    </div>
  );
}

export default ParametresComptables;
