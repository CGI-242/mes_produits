import React from 'react';
import '../WizardPlanning.css';

const STATUTS = ['Ouvert', 'Fermé', 'Férié'];

function PlanningSection({ planning, onChange, pays }) {
  const defaultHeures = pays === 'congo' ? '8,00' : '7,00';

  const handleChange = (index, field, value) => {
    const updated = [...planning];
    updated[index] = { ...updated[index], [field]: value };
    if (field === 'statut' && value === 'Ouvert' && (updated[index].heures === '0' || updated[index].heures === '0,00')) {
      updated[index].heures = defaultHeures;
    }
    onChange(updated);
  };

  // Heures par jour = heures du premier jour ouvert
  const heuresParJour = planning.find(j => j.statut === 'Ouvert')?.heures || defaultHeures;

  return (
    <div>
      <div className="planning-grid">
        {planning.map((jour, i) => {
          const disabled = jour.statut !== 'Ouvert';
          return (
            <div className="planning-col" key={jour.jour}>
              <label className="planning-col-label">{jour.jour}</label>
              <select
                value={jour.statut}
                onChange={e => handleChange(i, 'statut', e.target.value)}
                className="planning-col-select"
              >
                {STATUTS.map(s => <option key={s} value={s}>{s}</option>)}
              </select>
              <input
                type="text"
                value={jour.heures}
                onChange={e => handleChange(i, 'heures', e.target.value)}
                className="planning-col-input"
                disabled={disabled}
                style={disabled ? { color: '#9ca3af', background: '#f9fafb' } : {}}
              />
            </div>
          );
        })}
      </div>

      <div className="planning-heures-jour">
        <span>Nombre d'heures travaillées par jour</span>
        <input
          type="text"
          value={heuresParJour}
          readOnly
          className="planning-col-input"
          style={{ width: 120, textAlign: 'right' }}
        />
      </div>
    </div>
  );
}

export default PlanningSection;
