import React from 'react';
import ToggleSwitch from '../params/ToggleSwitch';
import Icon from '../../../../dashboard/Icon';
import {
  ECHEANCES_MENSUELLES,
  FRACTIONS_SALARIE,
  CODES_COMPLEMENT_PCS,
  CODES_CLASSIFICATION_QUALIFICATION,
  SECTEURS_CONTRAT,
  STATUTS_SALARIE,
  CODES_RETRAITE,
  CODES_PREVOYANCE,
} from '../../../data/salarieData';
import '../WizardForms.css';
import '../WizardToggle.css';

function SalParametresDeclaration({ data, onChange }) {
  const val = (key, def) => (data[key] !== undefined ? data[key] : def);
  const set = (key, value) => onChange({ ...data, [key]: value });

  const statut = val('statut', '');
  const codePcs = val('code_profession_pcs', '');

  return (
    <div className="wizard-form-section">
      <h4>Paramètres de déclaration</h4>

      {!statut && (
        <div className="wizard-alert warning" style={{ display: 'flex', alignItems: 'flex-start', gap: 10, padding: '12px 16px', background: '#fff8e1', borderRadius: 6, border: '1px solid #ffe082', marginBottom: 16 }}>
          <Icon name="warning" size="sm" style={{ color: '#f59e0b', flexShrink: 0, marginTop: 2 }} />
          <p style={{ margin: 0, fontSize: 13, color: '#92400e' }}>
            Veuillez renseigner les champs obligatoires.
          </p>
        </div>
      )}

      <div className="wizard-form-row">
        <div className="wizard-form-group">
          <label>Échéance mensuelle du salarié</label>
          <select value={val('echeance_mensuelle', 'automatique')} onChange={e => set('echeance_mensuelle', e.target.value)}>
            {ECHEANCES_MENSUELLES.map(e => (
              <option key={e.value} value={e.value}>{e.label}</option>
            ))}
          </select>
        </div>
        <div className="wizard-form-group">
          <label>Numéro de fraction du salarié</label>
          <select value={val('numero_fraction', '1')} onChange={e => set('numero_fraction', e.target.value)}>
            {FRACTIONS_SALARIE.map(f => (
              <option key={f.value} value={f.value}>{f.label}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="wizard-form-row">
        <div className="wizard-form-group">
          <label style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            Code profession PCS ESE
            <a href="#pcs" onClick={e => e.preventDefault()} style={{ fontSize: 12, color: '#00815d', textDecoration: 'underline' }}>
              Liste des codes
            </a>
          </label>
          <input
            type="text"
            value={codePcs}
            onChange={e => set('code_profession_pcs', e.target.value)}
            style={!codePcs ? { borderColor: '#f59e0b' } : {}}
          />
        </div>
        <div className="wizard-form-group">
          <label>Code complément PCS_ESE</label>
          <select value={val('code_complement_pcs', '')} onChange={e => set('code_complement_pcs', e.target.value)}>
            {CODES_COMPLEMENT_PCS.map(c => (
              <option key={c.value} value={c.value}>{c.label}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="wizard-form-row">
        <div className="wizard-form-group">
          <label>Code classification-qualification</label>
          <select value={val('code_classification', '')} onChange={e => set('code_classification', e.target.value)}>
            {CODES_CLASSIFICATION_QUALIFICATION.map(c => (
              <option key={c.value || 'empty'} value={c.value}>{c.label}</option>
            ))}
          </select>
        </div>
        <div className="wizard-form-group">
          <label>Secteur - Contrat</label>
          <select value={val('secteur_contrat', '')} onChange={e => set('secteur_contrat', e.target.value)}>
            {SECTEURS_CONTRAT.map(s => (
              <option key={s.value || 'empty'} value={s.value}>{s.label}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="wizard-form-row">
        <div className="wizard-form-group">
          <label>Statut du salarié</label>
          <select
            value={statut}
            onChange={e => set('statut', e.target.value)}
            style={!statut ? { borderColor: '#f59e0b' } : {}}
          >
            {STATUTS_SALARIE.map(s => (
              <option key={s.value} value={s.value}>{s.label}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="wizard-form-row">
        <div className="wizard-form-group">
          <label>Code retraite complémentaire</label>
          <select value={val('code_retraite', '')} onChange={e => set('code_retraite', e.target.value)}>
            {CODES_RETRAITE.map(c => (
              <option key={c.value} value={c.value}>{c.label}</option>
            ))}
          </select>
        </div>
        <div className="wizard-form-group">
          <label>Code prévoyance</label>
          <select value={val('code_prevoyance', '')} onChange={e => set('code_prevoyance', e.target.value)}>
            {CODES_PREVOYANCE.map(c => (
              <option key={c.value} value={c.value}>{c.label}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="wizard-form-row" style={{ marginTop: 12 }}>
        <ToggleSwitch
          label="Ne pas déclarer en DADS-U"
          checked={val('ne_pas_declarer_dads', false)}
          onChange={v => set('ne_pas_declarer_dads', v)}
        />
      </div>
    </div>
  );
}

export default SalParametresDeclaration;
