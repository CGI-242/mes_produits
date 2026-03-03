import React from 'react';

function EtabServiceSante({ data, onChange }) {
  const update = (field, value) => onChange({ ...data, [field]: value });

  return (
    <div className="wizard-form-section">
      <h4>Service de sante au travail</h4>

      <div className="wizard-form-row">
        <div className="wizard-form-group">
          <label>Nom du service de sante</label>
          <input
            type="text"
            value={data.nom_service || ''}
            onChange={e => update('nom_service', e.target.value)}
            placeholder="Nom du SST"
          />
        </div>
      </div>

      <div className="wizard-form-row">
        <div className="wizard-form-group">
          <label>Adresse</label>
          <input
            type="text"
            value={data.adresse || ''}
            onChange={e => update('adresse', e.target.value)}
            placeholder="Adresse du service"
          />
        </div>
      </div>

      <div className="wizard-form-row">
        <div className="wizard-form-group">
          <label>Telephone</label>
          <input
            type="text"
            value={data.telephone || ''}
            onChange={e => update('telephone', e.target.value)}
          />
        </div>
        <div className="wizard-form-group">
          <label>Numero d'adhesion</label>
          <input
            type="text"
            value={data.num_adhesion || ''}
            onChange={e => update('num_adhesion', e.target.value)}
          />
        </div>
      </div>
    </div>
  );
}

export default EtabServiceSante;
