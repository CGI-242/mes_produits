import React from 'react';
import Icon from '../../../../dashboard/Icon';
import { PAYS } from '../../../data/salarieData';
import '../WizardForms.css';

function SalAdresse({ data, onChange }) {
  return (
    <div className="wizard-form-section">
      <h4>Adresse du salarie</h4>

      <div className="wizard-form-row">
        <div className="wizard-form-group">
          <label>Numero et voie</label>
          <input
            type="text"
            value={data.numero_voie || ''}
            onChange={e => onChange('numero_voie', e.target.value)}
            placeholder="Ex: 12 rue de la Paix"
          />
          {data.numero_voie !== undefined && !data.numero_voie && (
            <div className="wizard-alert warning" style={{ marginTop: 4, marginBottom: 0, padding: '4px 8px' }}>
              <span className="wizard-alert-icon"><Icon name="warning" size="sm" /></span>
              Il est recommande de renseigner l'adresse.
            </div>
          )}
        </div>
      </div>

      <div className="wizard-form-row">
        <div className="wizard-form-group">
          <label>Complement</label>
          <input
            type="text"
            value={data.complement || ''}
            onChange={e => onChange('complement', e.target.value)}
            placeholder="Batiment, etage, escalier..."
          />
        </div>
      </div>

      <div className="wizard-form-row">
        <div className="wizard-form-group">
          <label>Code postal</label>
          <input
            type="text"
            value={data.code_postal || ''}
            onChange={e => onChange('code_postal', e.target.value)}
            placeholder="Code postal"
          />
          {data.code_postal !== undefined && !data.code_postal && (
            <div className="wizard-alert warning" style={{ marginTop: 4, marginBottom: 0, padding: '4px 8px' }}>
              <span className="wizard-alert-icon"><Icon name="warning" size="sm" /></span>
              Il est recommande de renseigner le code postal.
            </div>
          )}
        </div>
        <div className="wizard-form-group">
          <label>Ville</label>
          <input
            type="text"
            value={data.ville || ''}
            onChange={e => onChange('ville', e.target.value)}
            placeholder="Ville"
          />
          {data.ville !== undefined && !data.ville && (
            <div className="wizard-alert warning" style={{ marginTop: 4, marginBottom: 0, padding: '4px 8px' }}>
              <span className="wizard-alert-icon"><Icon name="warning" size="sm" /></span>
              Il est recommande de renseigner la ville.
            </div>
          )}
        </div>
      </div>

      <div className="wizard-form-row">
        <div className="wizard-form-group">
          <label>Pays</label>
          <select
            value={data.pays || 'FRANCE'}
            onChange={e => onChange('pays', e.target.value)}
          >
            {PAYS.map(p => (
              <option key={p.value} value={p.value}>{p.label}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="wizard-form-row">
        <div className="wizard-form-group">
          <label>Code de distribution a l'etranger</label>
          <input
            type="text"
            value={data.code_distribution || ''}
            onChange={e => onChange('code_distribution', e.target.value)}
            placeholder=""
          />
        </div>
      </div>

      <div className="wizard-form-row">
        <div className="wizard-form-group">
          <label>Email professionnel</label>
          <input
            type="text"
            value={data.email_pro || ''}
            onChange={e => onChange('email_pro', e.target.value)}
            placeholder="email@entreprise.com"
          />
        </div>
        <div className="wizard-form-group">
          <label>Email personnel</label>
          <input
            type="text"
            value={data.email_perso || ''}
            onChange={e => onChange('email_perso', e.target.value)}
            placeholder="email@personnel.com"
          />
        </div>
      </div>

      <div className="wizard-form-row">
        <div className="wizard-form-group">
          <label>Telephone 1</label>
          <input
            type="text"
            value={data.telephone_1 || ''}
            onChange={e => onChange('telephone_1', e.target.value)}
            placeholder="Telephone 1"
          />
        </div>
        <div className="wizard-form-group">
          <label>Telephone 2</label>
          <input
            type="text"
            value={data.telephone_2 || ''}
            onChange={e => onChange('telephone_2', e.target.value)}
            placeholder="Telephone 2"
          />
        </div>
      </div>
    </div>
  );
}

export default SalAdresse;
