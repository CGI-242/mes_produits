import React from 'react';
import { NIVEAUX_DIPLOME } from '../../../data/salarieData';
import '../WizardForms.css';

function SalFormations({ data, onChange }) {
  const val = (key, def) => (data[key] !== undefined ? data[key] : def);
  const set = (key, value) => onChange({ ...data, [key]: value });

  return (
    <div className="wizard-form-section">
      <h4>Formations et diplomes</h4>

      <div className="wizard-form-row">
        <div className="wizard-form-group">
          <label>Niveau de diplome le plus eleve obtenu</label>
          <select
            value={val('diplome', '')}
            onChange={e => set('diplome', e.target.value)}
          >
            <option value="">Selectionnez...</option>
            {NIVEAUX_DIPLOME.map(d => (
              <option key={d.code} value={d.code}>{d.code} - {d.label}</option>
            ))}
          </select>
        </div>
      </div>
    </div>
  );
}

export default SalFormations;
