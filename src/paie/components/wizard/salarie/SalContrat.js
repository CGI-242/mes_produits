import React from 'react';
import Icon from '../../../../dashboard/Icon';
import ToggleSwitch from '../params/ToggleSwitch';
import {
  TYPES_CONTRAT,
  CONTRATS_PARTICULIERS,
  FORMES_AMENAGEMENT_TEMPS,
  COMPLEMENT_DISPOSITIF_PUBLIC,
  HEURES,
  MINUTES,
} from '../../../data/salarieData';
import '../WizardForms.css';

function SalContrat({ data, onChange }) {
  return (
    <div className="wizard-form-section">
      <h4>Contrat</h4>

      <div className="wizard-form-row">
        <div className="wizard-form-group">
          <label>Date d'embauche <span className="required">*</span></label>
          <input
            type="date"
            value={data.date_embauche || ''}
            onChange={e => onChange('date_embauche', e.target.value)}
          />
        </div>
      </div>

      <div className="wizard-form-row">
        <div className="wizard-form-group">
          <label>Heure d'embauche</label>
          <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
            <select
              value={data.heure_embauche_hh || '08'}
              onChange={e => onChange('heure_embauche_hh', e.target.value)}
              style={{ flex: 1 }}
            >
              {HEURES.map(h => (
                <option key={h.value} value={h.value}>{h.label}</option>
              ))}
            </select>
            <span style={{ fontWeight: 600, color: '#4b5563' }}>:</span>
            <select
              value={data.heure_embauche_mm || '00'}
              onChange={e => onChange('heure_embauche_mm', e.target.value)}
              style={{ flex: 1 }}
            >
              {MINUTES.map(m => (
                <option key={m.value} value={m.value}>{m.label}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      <div className="wizard-form-row">
        <div className="wizard-form-group">
          <label>Type de contrat</label>
          <select
            value={data.type_contrat || ''}
            onChange={e => onChange('type_contrat', e.target.value)}
          >
            {TYPES_CONTRAT.map(t => (
              <option key={t.value} value={t.value}>{t.label}</option>
            ))}
          </select>
        </div>
        <div className="wizard-form-group">
          <label style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
            Contrat particulier
            <Icon name="help" size="sm" style={{ cursor: 'pointer', color: '#9ca3af' }} />
          </label>
          <select
            value={data.contrat_particulier || ''}
            onChange={e => onChange('contrat_particulier', e.target.value)}
          >
            {CONTRATS_PARTICULIERS.map(c => (
              <option key={c.value} value={c.value}>{c.label}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="wizard-form-row">
        <ToggleSwitch
          label="Inscrit au repertoire des metiers"
          checked={data.inscrit_repertoire_metiers || false}
          onChange={val => onChange('inscrit_repertoire_metiers', val)}
        />
      </div>

      <div className="wizard-form-row">
        <div className="wizard-form-group">
          <label style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
            Fin de la periode d'essai
            <Icon name="info" size="sm" style={{ cursor: 'pointer', color: '#9ca3af' }} />
          </label>
          <input
            type="date"
            value={data.fin_periode_essai || ''}
            onChange={e => onChange('fin_periode_essai', e.target.value)}
          />
        </div>
        <div className="wizard-form-group">
          <label style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
            Date de fin de contrat previsionnelle
            <Icon name="help" size="sm" style={{ cursor: 'pointer', color: '#9ca3af' }} />
          </label>
          <input
            type="date"
            value={data.date_fin_contrat || ''}
            onChange={e => onChange('date_fin_contrat', e.target.value)}
          />
        </div>
      </div>

      <div className="wizard-form-row">
        <div className="wizard-form-group" style={{ flexDirection: 'row', alignItems: 'center', gap: 16 }}>
          <ToggleSwitch
            label=""
            checked={data.exclu_effectifs_moyens || false}
            onChange={val => onChange('exclu_effectifs_moyens', val)}
          />
          <span style={{ fontSize: 12, color: '#374151', display: 'flex', alignItems: 'center', gap: 4 }}>
            Exclu des effectifs moyens
            <Icon name="help" size="sm" style={{ cursor: 'pointer', color: '#9ca3af' }} />
          </span>
        </div>
      </div>

      <div className="wizard-form-row">
        <ToggleSwitch
          label="En sommeil"
          checked={data.en_sommeil || false}
          onChange={val => onChange('en_sommeil', val)}
        />
      </div>

      <div className="wizard-form-row">
        <div className="wizard-form-group">
          <label style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
            Forme d'amenagement du temps de travail
            <Icon name="help" size="sm" style={{ cursor: 'pointer', color: '#9ca3af' }} />
          </label>
          <select
            value={data.forme_amenagement_temps || ''}
            onChange={e => onChange('forme_amenagement_temps', e.target.value)}
          >
            {FORMES_AMENAGEMENT_TEMPS.map(f => (
              <option key={f.value} value={f.value}>{f.label}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="wizard-form-row">
        <div className="wizard-form-group" style={{ flexDirection: 'row', alignItems: 'center', gap: 16 }}>
          <ToggleSwitch
            label=""
            checked={data.boeth || false}
            onChange={val => onChange('boeth', val)}
          />
          <span style={{ fontSize: 12, color: '#374151', display: 'flex', alignItems: 'center', gap: 4 }}>
            BOETH
            <Icon name="help" size="sm" style={{ cursor: 'pointer', color: '#9ca3af' }} />
          </span>
        </div>
      </div>

      <div className="wizard-form-row">
        <div className="wizard-form-group">
          <label style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
            Complement de dispositif public
            <Icon name="help" size="sm" style={{ cursor: 'pointer', color: '#9ca3af' }} />
          </label>
          <select
            value={data.complement_dispositif_public || ''}
            onChange={e => onChange('complement_dispositif_public', e.target.value)}
          >
            {COMPLEMENT_DISPOSITIF_PUBLIC.map(c => (
              <option key={c.value} value={c.value}>{c.label}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="wizard-form-row">
        <div className="wizard-form-group" style={{ flexDirection: 'row', alignItems: 'center', gap: 16 }}>
          <ToggleSwitch
            label=""
            checked={data.droit_local_alsace_moselle || false}
            onChange={val => onChange('droit_local_alsace_moselle', val)}
          />
          <span style={{ fontSize: 12, color: '#374151', display: 'flex', alignItems: 'center', gap: 4 }}>
            Droit local Alsace-Moselle
            <Icon name="help" size="sm" style={{ cursor: 'pointer', color: '#9ca3af' }} />
          </span>
        </div>
      </div>

      <div className="wizard-form-row">
        <div className="wizard-form-group" style={{ flexDirection: 'row', alignItems: 'center', gap: 16 }}>
          <ToggleSwitch
            label=""
            checked={data.assurance_chomage_bonus_malus || false}
            onChange={val => onChange('assurance_chomage_bonus_malus', val)}
          />
          <span style={{ fontSize: 12, color: '#374151', display: 'flex', alignItems: 'center', gap: 4 }}>
            Assurance Chomage - Appliquer le Bonus/Malus
            <Icon name="help" size="sm" style={{ cursor: 'pointer', color: '#9ca3af' }} />
          </span>
        </div>
      </div>

      <div className="wizard-form-row">
        <div className="wizard-form-group" style={{ flexDirection: 'row', alignItems: 'center', gap: 16 }}>
          <ToggleSwitch
            label=""
            checked={data.mode_declaratif || false}
            onChange={val => onChange('mode_declaratif', val)}
          />
          <span style={{ fontSize: 12, color: '#374151', display: 'flex', alignItems: 'center', gap: 4 }}>
            Appliquer le mode declaratif
            <Icon name="help" size="sm" style={{ cursor: 'pointer', color: '#9ca3af' }} />
          </span>
        </div>
      </div>
    </div>
  );
}

export default SalContrat;
