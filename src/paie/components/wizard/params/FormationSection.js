import React from 'react';

function FormationSection({ formation, onChange }) {
  return (
    <div>
      <div className="wizard-form-row">
        <div className="wizard-form-group">
          <label>Organisme Paritaire Collecteur de Fond OPCA</label>
          <input
            type="text"
            value={formation.opca}
            onChange={e => onChange({ ...formation, opca: e.target.value })}
            placeholder="Nom de l'OPCA"
          />
        </div>
      </div>
    </div>
  );
}

export default FormationSection;
