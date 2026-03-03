import React from 'react';
import Icon from '../../../../dashboard/Icon';
import ToggleSwitch from '../params/ToggleSwitch';
import { STATUTS_JOUR, TYPES_SALAIRE, JOURS_SEMAINE } from '../../../data/salarieData';
import '../WizardPlanning.css';
import '../WizardForms.css';
import '../WizardToggle.css';

function SalSalaireHoraires({ data, onChange }) {
  const val = (key, def) => (data[key] !== undefined ? data[key] : def);
  const set = (key, value) => onChange({ ...data, [key]: value });

  const planning = val('planning', JOURS_SEMAINE.map((jour, i) => ({
    jour,
    statut: i < 5 ? 'Ouvert' : 'Fermé',
    heures: i < 5 ? '7,00' : '0,00',
  })));

  const handlePlanningChange = (index, field, value) => {
    const updated = [...planning];
    updated[index] = { ...updated[index], [field]: value };
    if (field === 'statut' && value === 'Ouvert' && updated[index].heures === '0,00') {
      updated[index].heures = '7,00';
    }
    if (field === 'statut' && value !== 'Ouvert') {
      updated[index].heures = '0,00';
    }
    set('planning', updated);
  };

  return (
    <div className="wizard-form-section">
      <h4>Salaire et horaires</h4>

      {/* Horaire mensuel */}
      <div className="wizard-form-row">
        <div className="wizard-form-group">
          <label>
            Horaire mensuel (en heures)
            <Icon name="info" size="sm" style={{ marginLeft: 4, cursor: 'pointer' }} />
          </label>
          <input
            type="number"
            value={val('horaire_mensuel', '151,670')}
            onChange={e => set('horaire_mensuel', e.target.value)}
            step="0.001"
            min="0"
          />
        </div>
        <div className="wizard-form-group">
          <label>Nombre d'heures moyen travaillées par jour</label>
          <input
            type="number"
            value={val('heures_jour', '7,00')}
            onChange={e => set('heures_jour', e.target.value)}
            step="0.01"
            min="0"
          />
        </div>
      </div>

      {/* Toggles heures supplémentaires / complément */}
      <div className="wizard-form-row">
        <ToggleSwitch
          label="Gérez-vous les heures supplémentaires mensualisées ?"
          checked={val('heures_sup_mensualisees', false)}
          onChange={v => set('heures_sup_mensualisees', v)}
        />
      </div>
      <div className="wizard-form-row">
        <ToggleSwitch
          label="Gérez-vous le complément d'heures ?"
          checked={val('complement_heures', false)}
          onChange={v => set('complement_heures', v)}
        />
      </div>

      {/* Planning hebdomadaire */}
      <div style={{ marginTop: 16, marginBottom: 16 }}>
        <label style={{ fontSize: 12, fontWeight: 600, color: '#4b5563', marginBottom: 8, display: 'block' }}>
          Planning hebdomadaire
        </label>
        <div style={{ overflowX: 'auto' }}>
          <table className="wizard-table" style={{ minWidth: 700 }}>
            <thead>
              <tr>
                <th style={{ width: 100 }}></th>
                {JOURS_SEMAINE.map(jour => (
                  <th key={jour} style={{ textAlign: 'center' }}>{jour}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {/* Ligne statut */}
              <tr>
                <td style={{ fontWeight: 600, fontSize: 11, color: '#6b7280' }}>Statut</td>
                {planning.map((jour, i) => (
                  <td key={`statut-${jour.jour}`} style={{ textAlign: 'center' }}>
                    <select
                      value={jour.statut}
                      onChange={e => handlePlanningChange(i, 'statut', e.target.value)}
                      style={{ padding: '4px 6px', border: '1px solid #d1d5db', borderRadius: 4, fontSize: 12, width: '100%' }}
                    >
                      {STATUTS_JOUR.map(s => <option key={s} value={s}>{s}</option>)}
                    </select>
                  </td>
                ))}
              </tr>
              {/* Ligne heures */}
              <tr>
                <td style={{ fontWeight: 600, fontSize: 11, color: '#6b7280' }}>Heures</td>
                {planning.map((jour, i) => (
                  <td key={`heures-${jour.jour}`} style={{ textAlign: 'center' }}>
                    <input
                      type="text"
                      value={jour.heures}
                      onChange={e => handlePlanningChange(i, 'heures', e.target.value)}
                      style={{ padding: '4px 6px', border: '1px solid #d1d5db', borderRadius: 4, fontSize: 12, width: '100%', textAlign: 'center' }}
                    />
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* Type de salaire */}
      <div className="wizard-form-row">
        <div className="wizard-form-group">
          <label>
            Type de salaire
            <Icon name="info" size="sm" style={{ marginLeft: 4, cursor: 'pointer' }} />
          </label>
          <select
            value={val('type_salaire', '')}
            onChange={e => set('type_salaire', e.target.value)}
          >
            {TYPES_SALAIRE.map(t => (
              <option key={t.value} value={t.value}>{t.label}</option>
            ))}
          </select>
        </div>
        <div className="wizard-form-group">
          <label>Salaire de base</label>
          <input
            type="number"
            value={val('salaire_base', '0,00')}
            onChange={e => set('salaire_base', e.target.value)}
            step="0.01"
            min="0"
          />
        </div>
      </div>

      {/* Toggles congés, SMIC, barème */}
      <div className="wizard-form-row">
        <ToggleSwitch
          label={
            <span>
              Indemnité congés payés versée mensuellement
              <Icon name="info" size="sm" style={{ marginLeft: 4, cursor: 'pointer' }} />
            </span>
          }
          checked={val('indemnite_cp_mensuelle', false)}
          onChange={v => set('indemnite_cp_mensuelle', v)}
        />
      </div>
      <div className="wizard-form-row">
        <ToggleSwitch
          label="Salarié rémunéré au SMIC"
          checked={val('remunere_smic', false)}
          onChange={v => set('remunere_smic', v)}
        />
      </div>
      <div className="wizard-form-row">
        <ToggleSwitch
          label={
            <span>
              Salarié rémunéré selon le barème conventionnel
              <Icon name="info" size="sm" style={{ marginLeft: 4, cursor: 'pointer' }} />
            </span>
          }
          checked={val('remunere_bareme', false)}
          onChange={v => set('remunere_bareme', v)}
        />
      </div>
    </div>
  );
}

export default SalSalaireHoraires;
