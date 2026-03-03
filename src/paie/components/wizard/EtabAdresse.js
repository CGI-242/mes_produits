import React from 'react';

function EtabAdresse({ data, onChange, pays }) {
  const isCongo = pays === 'congo';

  return (
    <div className="wizard-form-section">
      <h4>Adresse de l'etablissement</h4>

      <div className="wizard-form-row">
        <div className="wizard-form-group">
          <label>Numero et voie</label>
          <input
            type="text"
            value={data.numero_voie}
            onChange={e => onChange('numero_voie', e.target.value)}
            placeholder="Ex: 12 rue de la Paix"
          />
        </div>
      </div>

      <div className="wizard-form-row">
        <div className="wizard-form-group">
          <label>Complement</label>
          <input
            type="text"
            value={data.complement}
            onChange={e => onChange('complement', e.target.value)}
            placeholder="Batiment, etage..."
          />
        </div>
      </div>

      <div className="wizard-form-row">
        <div className="wizard-form-group">
          <label>Code postal</label>
          <input
            type="text"
            value={data.code_postal}
            onChange={e => onChange('code_postal', e.target.value)}
            placeholder="Code postal"
          />
        </div>
        <div className="wizard-form-group">
          <label>Ville</label>
          <input
            type="text"
            value={data.ville}
            onChange={e => onChange('ville', e.target.value)}
            placeholder="Ville"
          />
        </div>
      </div>

      <div className="wizard-form-row">
        <div className="wizard-form-group">
          <label>Pays</label>
          <select
            value={data.pays}
            onChange={e => onChange('pays', e.target.value)}
          >
            <option value="FRANCE">FRANCE</option>
            <option value="CONGO">CONGO</option>
          </select>
        </div>
      </div>

      {!isCongo && (
        <div className="wizard-form-row">
          <div className="wizard-form-group">
            <label>Code INSEE commune</label>
            <input
              type="text"
              value={data.code_insee}
              onChange={e => onChange('code_insee', e.target.value)}
              placeholder="5 chiffres"
              maxLength={5}
            />
          </div>
          <div className="wizard-form-group">
            <label>Code de distribution a l'etranger</label>
            <input
              type="text"
              value={data.code_distribution}
              onChange={e => onChange('code_distribution', e.target.value)}
              placeholder=""
            />
          </div>
        </div>
      )}
    </div>
  );
}

export default EtabAdresse;
