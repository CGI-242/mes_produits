import React from 'react';
import Icon from '../../../../dashboard/Icon';
import { CATEGORIES_SALARIE } from '../../../data/salarieData';
import '../WizardForms.css';

function SalEmploi({ data, onChange, etablissements, pays }) {

  const handleEtablissementChange = (value) => {
    onChange('etablissement', value);
    // Auto-déduire la convention collective de l'établissement sélectionné
    const etab = (etablissements || []).find(e => String(e.value || e.id) === String(value));
    if (etab) {
      onChange('convention_collective', etab.convention_collective || etab.convention || '');
      onChange('etablissement_nom', etab.label || etab.raison_sociale || etab.nom || '');
    } else {
      onChange('convention_collective', '');
      onChange('etablissement_nom', '');
    }
  };

  return (
    <div className="wizard-form-section">
      <h4>Emploi</h4>

      <div className="wizard-form-row">
        <div className="wizard-form-group" style={{ flex: 1 }}>
          <label>Établissement <span className="required">*</span></label>
          <select
            value={data.etablissement || ''}
            onChange={e => handleEtablissementChange(e.target.value)}
          >
            <option value="">Sélectionnez...</option>
            {(etablissements || []).map(etab => (
              <option key={etab.value || etab.id} value={etab.value || etab.id}>
                {etab.label || etab.raison_sociale || etab.nom}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="wizard-form-row">
        <div className="wizard-form-group" style={{ flex: 1 }}>
          <label style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
            Convention collective <span className="required">*</span>
            {data.etablissement && <span style={{ fontSize: 11, color: '#888', fontWeight: 'normal' }}>(auto)</span>}
            <Icon name="help" size="sm" style={{ cursor: 'pointer', color: '#9ca3af' }} />
          </label>
          <input
            type="text"
            value={data.convention_collective || ''}
            onChange={e => onChange('convention_collective', e.target.value)}
            placeholder="Convention collective de l'établissement"
            readOnly={!!data.etablissement}
            style={data.etablissement ? { background: '#f3f4f6', cursor: 'default' } : {}}
          />
        </div>
      </div>

      <div className="wizard-form-row">
        <div className="wizard-form-group">
          <label style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
            Emploi
            <Icon name="help" size="sm" style={{ cursor: 'pointer', color: '#9ca3af' }} />
          </label>
          <input
            type="text"
            value={data.emploi || ''}
            onChange={e => onChange('emploi', e.target.value)}
            placeholder="Emploi"
          />
        </div>
        <div className="wizard-form-group">
          <label>Qualification</label>
          <input
            type="text"
            value={data.qualification || ''}
            onChange={e => onChange('qualification', e.target.value)}
            placeholder="Qualification"
          />
        </div>
      </div>

      <div className="wizard-form-row">
        <div className="wizard-form-group">
          <label style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
            Profil du salarié <span className="required">*</span>
            <Icon name="help" size="sm" style={{ cursor: 'pointer', color: '#9ca3af' }} />
          </label>
          <select
            value={data.profil || ''}
            onChange={e => onChange('profil', e.target.value)}
          >
            <option value="">Sélectionnez...</option>
          </select>
        </div>
        <div className="wizard-form-group">
          <label>Catégorie du salarié <span className="required">*</span></label>
          <select
            value={data.categorie || ''}
            onChange={e => onChange('categorie', e.target.value)}
          >
            {CATEGORIES_SALARIE.map(c => (
              <option key={c.value} value={c.value}>{c.label}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="wizard-form-row">
        <div className="wizard-form-group">
          <label style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
            Taux AT <span className="required">*</span>
            <Icon name="help" size="sm" style={{ cursor: 'pointer', color: '#9ca3af' }} />
          </label>
          <input
            type="text"
            value={data.taux_at || ''}
            onChange={e => onChange('taux_at', e.target.value)}
            placeholder="0,0000"
          />
          {(data.taux_at === '0,0000' || data.taux_at === '0' || data.taux_at === 0) && (
            <div className="wizard-alert warning" style={{ marginTop: 4, marginBottom: 0, padding: '4px 8px' }}>
              <span className="wizard-alert-icon"><Icon name="warning" size="sm" /></span>
              Le taux AT est à 0. Veuillez vérifier cette valeur.
            </div>
          )}
        </div>
        <div className="wizard-form-group">
          <label>Risque</label>
          <input
            type="text"
            value={data.risque || ''}
            onChange={e => onChange('risque', e.target.value)}
            placeholder="Risque"
          />
        </div>
        <div className="wizard-form-group">
          <label>Section AT</label>
          <input
            type="text"
            value={data.section_at || ''}
            onChange={e => onChange('section_at', e.target.value)}
            placeholder="Section AT"
          />
        </div>
      </div>
    </div>
  );
}

export default SalEmploi;
