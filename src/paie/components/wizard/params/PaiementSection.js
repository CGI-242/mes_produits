import React from 'react';
import Icon from '../../../../dashboard/Icon';
import ToggleSwitch from './ToggleSwitch';

function PaiementSection({ paiement, onChange, pays }) {
  const isCongo = pays === 'congo';
  const update = (field, value) => onChange({ ...paiement, [field]: value });

  return (
    <div>
      <div className="wizard-form-group" style={{ marginBottom: 16 }}>
        <label>Jour de paiement</label>
        <select value={paiement.jour_paiement} onChange={e => update('jour_paiement', e.target.value)}>
          <option value="Dernier jour du mois">Dernier jour du mois</option>
          {Array.from({ length: 28 }, (_, i) => (
            <option key={i + 1} value={String(i + 1)}>{i + 1}</option>
          ))}
        </select>
      </div>

      <div className="wizard-form-group" style={{ marginBottom: 16 }}>
        <label>Mode de paiement</label>
        <select value={paiement.mode_paiement} onChange={e => update('mode_paiement', e.target.value)}>
          <option value="Virement">Virement</option>
          <option value="Chèque">Chèque</option>
          <option value="Espèces">Espèces</option>
        </select>
      </div>

      {!isCongo && (
        <>
          <div className="wizard-form-group" style={{ marginBottom: 16 }}>
            <label style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              Norme SEPA <Icon name="info" size="sm" />
            </label>
            <select value={paiement.norme_sepa} onChange={e => update('norme_sepa', e.target.value)}>
              <option value="Format Pain.001.001.02">Format Pain.001.001.02</option>
              <option value="Format Pain.001.001.03">Format Pain.001.001.03</option>
              <option value="CFONB">CFONB</option>
            </select>
          </div>

          <ToggleSwitch
            label="Format de codage UTF-8 sans BOM"
            checked={paiement.format_utf8}
            onChange={v => update('format_utf8', v)}
          />
        </>
      )}
    </div>
  );
}

export default PaiementSection;
