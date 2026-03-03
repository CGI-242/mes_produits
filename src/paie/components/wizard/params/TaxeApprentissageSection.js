import React from 'react';
import ToggleSwitch from './ToggleSwitch';

function TaxeApprentissageSection({ taxe, onChange }) {
  return (
    <div>
      <div className="wizard-form-row">
        <ToggleSwitch
          label="Appliquer la taxe d'apprentissage"
          checked={taxe.appliquer}
          onChange={v => onChange({ ...taxe, appliquer: v })}
        />
      </div>
      <div className="wizard-form-row">
        <ToggleSwitch
          label="Forcer l'exoneration"
          checked={taxe.forcer_exoneration}
          onChange={v => onChange({ ...taxe, forcer_exoneration: v })}
        />
      </div>
    </div>
  );
}

export default TaxeApprentissageSection;
