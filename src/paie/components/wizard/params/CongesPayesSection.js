import React from 'react';
import ToggleSwitch from './ToggleSwitch';

function CongesPayesSection({ conges, onChange }) {
  return (
    <div>
      <div className="wizard-form-row">
        <ToggleSwitch
          label="Appliquer le mode declaratif des conges payes"
          checked={conges.mode_declaratif}
          onChange={v => onChange({ ...conges, mode_declaratif: v })}
        />
      </div>
    </div>
  );
}

export default CongesPayesSection;
