import React from 'react';
import WizardAccordion from '../WizardAccordion';
import Icon from '../../../../dashboard/Icon';
import { FACTEURS_PENIBILITE, APTITUDES } from '../../../data/salarieData';
import '../WizardForms.css';

function SalAdministratif({ data, onChange }) {
  const penibilite = data.penibilite || {};
  const sante = data.sante_travail || {};
  const permis = data.permis || [{}, {}];
  const cpf = data.formation_cpf || {};
  const entretien = data.entretien || {};

  const setPenibilite = (id, value) => {
    onChange({ ...data, penibilite: { ...penibilite, [id]: value } });
  };

  const setSante = (key, value) => {
    onChange({ ...data, sante_travail: { ...sante, [key]: value } });
  };

  const setPermis = (index, key, value) => {
    const updated = [...permis];
    updated[index] = { ...updated[index], [key]: value };
    onChange({ ...data, permis: updated });
  };

  const setCpf = (key, value) => {
    onChange({ ...data, formation_cpf: { ...cpf, [key]: value } });
  };

  const setEntretien = (key, value) => {
    onChange({ ...data, entretien: { ...entretien, [key]: value } });
  };

  return (
    <div className="wizard-form-section">
      <h4>Administratif</h4>

      {/* Compte professionnel de prévention de la pénibilité */}
      <WizardAccordion title={
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
          Compte professionnel de prévention de la pénibilité
          <Icon name="info" size="sm" style={{ cursor: 'pointer' }} />
        </span>
      }>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px 24px' }}>
          {FACTEURS_PENIBILITE.map(f => (
            <div key={f.id} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <button
                type="button"
                onClick={() => setPenibilite(f.id, !penibilite[f.id])}
                style={{
                  padding: '3px 10px',
                  borderRadius: 4,
                  border: 'none',
                  fontSize: 11,
                  fontWeight: 600,
                  cursor: 'pointer',
                  minWidth: 36,
                  background: penibilite[f.id] ? '#00815d' : '#e2e8f0',
                  color: penibilite[f.id] ? '#fff' : '#64748b',
                }}
              >
                {penibilite[f.id] ? 'OUI' : 'NON'}
              </button>
              <span style={{ fontSize: 13, color: '#334155' }}>{f.label}</span>
            </div>
          ))}
        </div>
      </WizardAccordion>

      {/* Service de santé au travail */}
      <WizardAccordion title="Service de santé au travail">
        <div className="wizard-form-row">
          <div className="wizard-form-group">
            <label>Dernière visite</label>
            <div style={{ position: 'relative' }}>
              <input type="date" value={sante.derniere_visite || ''} onChange={e => setSante('derniere_visite', e.target.value)} />
            </div>
          </div>
          <div className="wizard-form-group">
            <label>Prochaine visite médicale</label>
            <div style={{ position: 'relative' }}>
              <input type="date" value={sante.prochaine_visite || ''} onChange={e => setSante('prochaine_visite', e.target.value)} />
            </div>
          </div>
          <div className="wizard-form-group">
            <label>Heure de visite médicale</label>
            <input type="time" value={sante.heure_visite || ''} onChange={e => setSante('heure_visite', e.target.value)} />
          </div>
          <div className="wizard-form-group">
            <label>Aptitude</label>
            <select value={sante.aptitude || ''} onChange={e => setSante('aptitude', e.target.value)}>
              {APTITUDES.map(a => (
                <option key={a.value} value={a.value}>{a.label}</option>
              ))}
            </select>
          </div>
        </div>
        <div style={{ marginTop: 12, display: 'flex', alignItems: 'center', gap: 8 }}>
          <button
            type="button"
            onClick={() => setSante('salarie_handicape', !sante.salarie_handicape)}
            style={{
              padding: '3px 10px',
              borderRadius: 4,
              border: 'none',
              fontSize: 11,
              fontWeight: 600,
              cursor: 'pointer',
              minWidth: 36,
              background: sante.salarie_handicape ? '#00815d' : '#e2e8f0',
              color: sante.salarie_handicape ? '#fff' : '#64748b',
            }}
          >
            {sante.salarie_handicape ? 'OUI' : 'NON'}
          </button>
          <span style={{ fontSize: 13, color: '#334155' }}>Salarié handicapé</span>
        </div>
      </WizardAccordion>

      {/* Permis de conduire */}
      <WizardAccordion title="Permis de conduire">
        {permis.map((p, i) => (
          <div key={i} style={{ marginBottom: i < permis.length - 1 ? 16 : 0 }}>
            <div className="wizard-form-row">
              <div className="wizard-form-group">
                <label>Catégorie</label>
                <input type="text" value={p.categorie || ''} onChange={e => setPermis(i, 'categorie', e.target.value)} />
              </div>
              <div className="wizard-form-group">
                <label>Numéro</label>
                <input type="text" value={p.numero || ''} onChange={e => setPermis(i, 'numero', e.target.value)} />
              </div>
              <div className="wizard-form-group">
                <label>Date d'obtention</label>
                <input type="date" value={p.date_obtention || ''} onChange={e => setPermis(i, 'date_obtention', e.target.value)} />
              </div>
              <div className="wizard-form-group">
                <label>Date d'expiration</label>
                <input type="date" value={p.date_expiration || ''} onChange={e => setPermis(i, 'date_expiration', e.target.value)} />
              </div>
            </div>
          </div>
        ))}
      </WizardAccordion>

      {/* Droit individuel à la formation - CPF */}
      <WizardAccordion title="Droit individuel à la formation - Compte personnel de formation">
        <div className="wizard-form-row">
          <div className="wizard-form-group">
            <label>Solde DIF disponible</label>
            <input type="text" value={cpf.solde_dif || '0,00'} onChange={e => setCpf('solde_dif', e.target.value)} />
          </div>
          <div className="wizard-form-group">
            <label>Solde CPF disponible</label>
            <input type="text" value={cpf.solde_cpf || '0,00'} onChange={e => setCpf('solde_cpf', e.target.value)} />
          </div>
        </div>
      </WizardAccordion>

      {/* Entretien professionnel */}
      <WizardAccordion title="Entretien professionnel">
        <div className="wizard-form-row">
          <div className="wizard-form-group">
            <label>Dernier entretien</label>
            <input type="date" value={entretien.dernier_entretien || ''} onChange={e => setEntretien('dernier_entretien', e.target.value)} />
          </div>
          <div className="wizard-form-group">
            <label>Prochain entretien</label>
            <input type="date" value={entretien.prochain_entretien || ''} onChange={e => setEntretien('prochain_entretien', e.target.value)} />
          </div>
        </div>
        <div className="wizard-form-row" style={{ marginTop: 8 }}>
          <div className="wizard-form-group" style={{ flex: 1 }}>
            <label>Commentaire</label>
            <textarea
              rows={4}
              value={entretien.commentaire || ''}
              onChange={e => setEntretien('commentaire', e.target.value)}
              style={{ width: '100%', resize: 'vertical' }}
            />
          </div>
        </div>
      </WizardAccordion>
    </div>
  );
}

export default SalAdministratif;
