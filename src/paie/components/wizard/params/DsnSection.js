import React from 'react';
import Icon from '../../../../dashboard/Icon';
import ToggleSwitch from './ToggleSwitch';

function DsnSection({ dsn, onChange }) {
  const update = (field, value) => onChange({ ...dsn, [field]: value });

  return (
    <div>
      <div className="wizard-form-group" style={{ marginBottom: 16 }}>
        <label>Échéance déclarative</label>
        <select value={dsn.echeance_declarative} onChange={e => update('echeance_declarative', e.target.value)}>
          <option value="Une Seule">Une Seule</option>
          <option value="Mixte">Mixte</option>
        </select>
      </div>

      <div className="wizard-form-group" style={{ marginBottom: 16 }}>
        <label>Échéance mensuelle</label>
        <select value={dsn.echeance_mensuelle} onChange={e => update('echeance_mensuelle', e.target.value)}>
          <option value="Automatique">Automatique</option>
          <option value="5 du mois sans décalage de paie">5 du mois sans décalage de paie</option>
          <option value="15 du mois sans décalage de paie">15 du mois sans décalage de paie</option>
          <option value="15 du mois avec décalage de paie">15 du mois avec décalage de paie</option>
        </select>
      </div>

      <div className="wizard-form-group" style={{ marginBottom: 16 }}>
        <label>Paramètre DSN / PASRAU</label>
        <select value={dsn.parametre_dsn} onChange={e => update('parametre_dsn', e.target.value)}>
          <option value="DSN Normale">DSN Normale</option>
          <option value="DSN Sans Individu">DSN Sans Individu</option>
          <option value="Ne pas déclarer">Ne pas déclarer</option>
          <option value="PASRAU Normale">PASRAU Normale</option>
          <option value="PASRAU Sans Individu">PASRAU Sans Individu</option>
        </select>
      </div>

      <ToggleSwitch label="Régime mixte" checked={dsn.regime_mixte} onChange={v => update('regime_mixte', v)} />
      <ToggleSwitch label="Assujetti à la CVAE" checked={dsn.assujetti_cvae} onChange={v => update('assujetti_cvae', v)} />

      <div className="wizard-form-group" style={{ marginTop: 12, marginBottom: 16 }}>
        <label style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          Date cessation <Icon name="info" size="sm" />
        </label>
        <input
          type="date"
          value={dsn.date_cessation}
          onChange={e => update('date_cessation', e.target.value)}
          style={{ width: 160 }}
        />
      </div>

      <div className="wizard-form-group" style={{ marginBottom: 16 }}>
        <label style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          Nombre de fractions DSN <Icon name="info" size="sm" />
        </label>
        <select value={dsn.nb_fractions} onChange={e => update('nb_fractions', e.target.value)}>
          <option value="1">1</option>
          <option value="2">2</option>
          <option value="3">3</option>
          <option value="4">4</option>
          <option value="5">5</option>
        </select>
      </div>

      <ToggleSwitch
        label="OETH (Obligation d'emploi des travailleurs handicapés)"
        checked={dsn.oeth}
        onChange={v => update('oeth', v)}
        info
      />
    </div>
  );
}

export default DsnSection;
