import React from 'react';

function StepInitialisation({ pays, onPaysChange, devise, onDeviseChange }) {
  return (
    <div className="paie-dashboard">
      <div className="paie-dashboard-header">
        <h3>Initialisation</h3>
        <p>
          Configurez les paramètres généraux de votre dossier de paie.
          Ces paramètres seront appliqués par défaut à tous vos établissements.
        </p>
      </div>

      <div className="wizard-form-section">
        <h4>Paramètres du dossier</h4>

        <div className="wizard-form-row">
          <div className="wizard-form-group">
            <label>Pays <span className="required">*</span></label>
            <select value={pays} onChange={e => onPaysChange(e.target.value)}>
              <option value="france">France</option>
              <option value="congo">Congo</option>
            </select>
          </div>
          <div className="wizard-form-group">
            <label>Devise</label>
            <select value={devise} onChange={e => onDeviseChange(e.target.value)}>
              <option value="EUR">EUR - Euro</option>
              <option value="XAF">XAF - Franc CFA</option>
            </select>
          </div>
        </div>

        <div className="wizard-form-row">
          <div className="wizard-form-group">
            <label>Régime de cotisations</label>
            <select disabled value={pays === 'congo' ? 'congo' : 'france'}>
              <option value="france">Régime général France (2026)</option>
              <option value="congo">Régime CNSS Congo</option>
            </select>
            <span style={{ fontSize: 11, color: '#9ca3af', marginTop: 4 }}>
              Déterminé automatiquement selon le pays sélectionné.
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default StepInitialisation;
