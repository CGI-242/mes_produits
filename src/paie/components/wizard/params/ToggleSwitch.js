import React from 'react';
import Icon from '../../../../dashboard/Icon';
import '../WizardToggle.css';

function ToggleSwitch({ label, checked, onChange, info }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '6px 0' }}>
      <label className="wizard-toggle-sage">
        <input type="checkbox" checked={checked} onChange={e => onChange(e.target.checked)} />
        <span className="wizard-toggle-sage-track">
          <span className="wizard-toggle-sage-label">{checked ? 'OUI' : 'NON'}</span>
          <span className="wizard-toggle-sage-thumb" />
        </span>
      </label>
      <span style={{ fontSize: 13, color: '#374151' }}>{label}</span>
      {info && <Icon name="info" size="sm" />}
    </div>
  );
}

export default ToggleSwitch;
