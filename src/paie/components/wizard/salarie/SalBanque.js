import React from 'react';
import Icon from '../../../../dashboard/Icon';
import { PAYS } from '../../../data/salarieData';
import '../WizardForms.css';

function SalBanque({ data, onChange }) {
  return (
    <div className="wizard-form-section">
      <h4>Coordonnees bancaires</h4>

      <div className="wizard-form-row">
        <div className="wizard-form-group">
          <label>Code BIC</label>
          <input
            type="text"
            value={data.code_bic || ''}
            onChange={e => onChange('code_bic', e.target.value)}
            placeholder="Code BIC / SWIFT"
          />
        </div>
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
          <label>Nom de la banque</label>
          <input
            type="text"
            value={data.nom_banque || ''}
            onChange={e => onChange('nom_banque', e.target.value)}
            placeholder="Nom de la banque"
          />
        </div>
      </div>

      <div className="wizard-form-row">
        <div className="wizard-form-group">
          <label>Titulaire</label>
          <input
            type="text"
            value={data.titulaire || ''}
            onChange={e => onChange('titulaire', e.target.value)}
            placeholder="Nom du titulaire du compte"
          />
        </div>
      </div>

      <div className="wizard-form-row">
        <div className="wizard-form-group">
          <label style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
            IBAN
            <Icon name="help" size="sm" style={{ cursor: 'pointer', color: '#9ca3af' }} />
          </label>
          <input
            type="text"
            value={data.iban || ''}
            onChange={e => onChange('iban', e.target.value)}
            placeholder="FR76 XXXX XXXX XXXX XXXX XXXX XXX"
          />
        </div>
      </div>

      <div className="wizard-form-row">
        <div className="wizard-form-group">
          <label>Banque</label>
          <input
            type="text"
            value={data.code_banque || ''}
            onChange={e => onChange('code_banque', e.target.value)}
            placeholder="Code banque"
            maxLength={5}
          />
        </div>
        <div className="wizard-form-group">
          <label>Guichet</label>
          <input
            type="text"
            value={data.code_guichet || ''}
            onChange={e => onChange('code_guichet', e.target.value)}
            placeholder="Code guichet"
            maxLength={5}
          />
        </div>
        <div className="wizard-form-group">
          <label>N° de compte</label>
          <input
            type="text"
            value={data.numero_compte || ''}
            onChange={e => onChange('numero_compte', e.target.value)}
            placeholder="Numero de compte"
            maxLength={11}
          />
        </div>
        <div className="wizard-form-group">
          <label>Cle RIB</label>
          <input
            type="text"
            value={data.cle_rib || ''}
            onChange={e => onChange('cle_rib', e.target.value)}
            placeholder="Cle"
            maxLength={2}
          />
        </div>
      </div>
    </div>
  );
}

export default SalBanque;
