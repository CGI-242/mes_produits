import React from 'react';
import Icon from '../../../../dashboard/Icon';
import ToggleSwitch from '../params/ToggleSwitch';
import { CIVILITES, SITUATIONS_FAMILIALES, PAYS } from '../../../data/salarieData';
import '../WizardForms.css';

function SalIdentite({ data, onChange }) {
  return (
    <div className="wizard-form-section">
      <h4>Identité du salarié</h4>

      <div className="wizard-form-row">
        <div className="wizard-form-group">
          <label>Code</label>
          <input
            type="text"
            value={data.code || ''}
            onChange={e => onChange('code', e.target.value)}
            placeholder="Code salarié"
          />
        </div>
        <div className="wizard-form-group">
          <label>Civilité</label>
          <select
            value={data.civilite || ''}
            onChange={e => onChange('civilite', e.target.value)}
          >
            <option value="">Sélectionnez...</option>
            {CIVILITES.map(c => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        </div>
        <div className="wizard-form-group" style={{ flex: '0 0 100px', alignItems: 'center' }}>
          <div className="photo-placeholder">
            Ajouter une photo
          </div>
        </div>
      </div>

      <div className="wizard-form-row">
        <div className="wizard-form-group">
          <label>Nom <span className="required">*</span></label>
          <input
            type="text"
            value={data.nom || ''}
            onChange={e => onChange('nom', e.target.value)}
            placeholder="Nom du salarié"
          />
          {data.nom !== undefined && data.nom.trim() === '' && (
            <span style={{ color: '#ef4444', fontSize: 11, marginTop: 2 }}>Le nom est obligatoire.</span>
          )}
        </div>
        <div className="wizard-form-group">
          <label>Prénom</label>
          <input
            type="text"
            value={data.prenom || ''}
            onChange={e => onChange('prenom', e.target.value)}
            placeholder="Prénom du salarié"
          />
          {data.prenom !== undefined && data.prenom.trim() === '' && (
            <div className="wizard-alert warning" style={{ marginTop: 4, marginBottom: 0, padding: '4px 8px' }}>
              <span className="wizard-alert-icon"><Icon name="warning" size="sm" /></span>
              Il est recommandé de renseigner le prénom.
            </div>
          )}
        </div>
      </div>

      <div className="wizard-form-row">
        <div className="wizard-form-group">
          <label>Nom de jeune fille</label>
          <input
            type="text"
            value={data.nom_jeune_fille || ''}
            onChange={e => onChange('nom_jeune_fille', e.target.value)}
            placeholder="Nom de jeune fille"
          />
        </div>
      </div>

      <div className="wizard-form-row">
        <div className="wizard-form-group">
          <label>Situation familiale</label>
          <select
            value={data.situation_familiale || ''}
            onChange={e => onChange('situation_familiale', e.target.value)}
          >
            <option value="">Sélectionnez...</option>
            {SITUATIONS_FAMILIALES.map(s => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
        </div>
        <div className="wizard-form-group">
          <label>Nombre d'enfants à charge</label>
          <input
            type="number"
            min="0"
            value={data.nb_enfants || ''}
            onChange={e => onChange('nb_enfants', e.target.value)}
          />
        </div>
      </div>

      <div className="wizard-form-row">
        <div className="wizard-form-group">
          <label>Date de naissance</label>
          <input
            type="date"
            value={data.date_naissance || ''}
            onChange={e => onChange('date_naissance', e.target.value)}
          />
          {data.date_naissance !== undefined && !data.date_naissance && (
            <div className="wizard-alert warning" style={{ marginTop: 4, marginBottom: 0, padding: '4px 8px' }}>
              <span className="wizard-alert-icon"><Icon name="warning" size="sm" /></span>
              Il est recommandé de renseigner la date de naissance.
            </div>
          )}
        </div>
      </div>

      <div className="wizard-form-row">
        <div className="wizard-form-group">
          <label className="label-with-icon">
            N° de Sécurité Sociale
            <Icon name="help" size="sm" className="icon-help" />
          </label>
          <input
            type="text"
            value={data.num_ss || ''}
            onChange={e => onChange('num_ss', e.target.value)}
            placeholder="N° de Sécurité Sociale"
            maxLength={15}
          />
          {data.num_ss !== undefined && !data.num_ss && (
            <div className="wizard-alert warning" style={{ marginTop: 4, marginBottom: 0, padding: '4px 8px' }}>
              <span className="wizard-alert-icon"><Icon name="warning" size="sm" /></span>
              Il est recommandé de renseigner le numéro de sécurité sociale.
            </div>
          )}
        </div>
      </div>

      <div className="wizard-form-row">
        <ToggleSwitch
          label="Numéro provisoire"
          checked={data.num_provisoire || false}
          onChange={val => onChange('num_provisoire', val)}
        />
      </div>

      <div className="wizard-form-row">
        <div className="wizard-form-group">
          <label>Nationalité</label>
          <select
            value={data.nationalite || 'FRANCE'}
            onChange={e => onChange('nationalite', e.target.value)}
          >
            {PAYS.map(p => (
              <option key={p.value} value={p.value}>{p.label}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="wizard-form-row">
        <div className="wizard-form-group">
          <label className="label-with-icon">
            Commune de naissance
            <Icon name="info" size="sm" className="icon-help" />
          </label>
          <input
            type="text"
            value={data.commune_naissance || ''}
            onChange={e => onChange('commune_naissance', e.target.value)}
            placeholder="Commune de naissance"
          />
        </div>
        <div className="wizard-form-group">
          <label className="label-with-icon">
            Département de naissance
            <Icon name="info" size="sm" className="icon-help" />
          </label>
          <input
            type="text"
            value={data.departement_naissance || ''}
            onChange={e => onChange('departement_naissance', e.target.value)}
            placeholder="Département de naissance"
          />
        </div>
      </div>

      <div className="wizard-form-row">
        <div className="wizard-form-group">
          <label>Pays de naissance</label>
          <select
            value={data.pays_naissance || 'FRANCE'}
            onChange={e => onChange('pays_naissance', e.target.value)}
          >
            {PAYS.map(p => (
              <option key={p.value} value={p.value}>{p.label}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="wizard-form-row">
        <ToggleSwitch
          label="Salarié étranger"
          checked={data.salarie_etranger || false}
          onChange={val => onChange('salarie_etranger', val)}
        />
      </div>

      {data.salarie_etranger && (
        <>
          <div className="wizard-form-row">
            <div className="wizard-form-group">
              <label>N° Carte de séjour</label>
              <input
                type="text"
                value={data.num_carte_sejour || ''}
                onChange={e => onChange('num_carte_sejour', e.target.value)}
                placeholder="N° Carte de séjour"
              />
            </div>
          </div>
          <div className="wizard-form-row">
            <div className="wizard-form-group">
              <label>Délivrée par</label>
              <input
                type="text"
                value={data.delivree_par || ''}
                onChange={e => onChange('delivree_par', e.target.value)}
                placeholder="Délivrée par"
              />
            </div>
            <div className="wizard-form-group">
              <label>Expire le</label>
              <input
                type="date"
                value={data.expire_le || ''}
                onChange={e => onChange('expire_le', e.target.value)}
              />
            </div>
          </div>
        </>
      )}
    </div>
  );
}

export default SalIdentite;
