import React from 'react';
import WizardAccordion from '../WizardAccordion';
import ToggleSwitch from '../params/ToggleSwitch';
import Icon from '../../../../dashboard/Icon';
import { TYPES_FORFAIT, ABSENCES_CONGES_PAYEES } from '../../../data/salarieData';
import '../WizardForms.css';
import '../WizardToggle.css';

function SalParametres({ data, onChange }) {
  const val = (key, def) => (data[key] !== undefined ? data[key] : def);
  const set = (key, value) => onChange({ ...data, [key]: value });

  const congesAnt = data.conges_anterieurs || {};
  const setCongesAnt = (key, value) => {
    onChange({ ...data, conges_anterieurs: { ...congesAnt, [key]: value } });
  };

  const absences = data.absences_retenues || {};
  const setAbsence = (id, checked) => {
    onChange({ ...data, absences_retenues: { ...absences, [id]: checked } });
  };

  return (
    <div className="wizard-form-section">
      <h4>Paramètres</h4>

      <div className="wizard-alert info" style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 16 }}>
        <span className="wizard-alert-icon"><Icon name="info" /></span>
        <span style={{ fontSize: 13 }}>- Nous vous conseillons de renseigner les congés antérieurs de votre salarié</span>
      </div>

      {/* Forfait */}
      <WizardAccordion title="Forfait">
        <div className="wizard-form-row">
          <div className="wizard-form-group">
            <label>Type de forfait</label>
            <select value={val('type_forfait', '')} onChange={e => set('type_forfait', e.target.value)}>
              {TYPES_FORFAIT.map(t => (
                <option key={t.value} value={t.value}>{t.label}</option>
              ))}
            </select>
          </div>
          <div className="wizard-form-group">
            <label>Valeur du forfait</label>
            <input type="text" value={val('valeur_forfait', '')} onChange={e => set('valeur_forfait', e.target.value)} />
          </div>
        </div>
      </WizardAccordion>

      {/* Paramétrage Congés payés */}
      <WizardAccordion title="Paramétrage Congés payés">
        <div className="wizard-form-row">
          <ToggleSwitch
            label="Imprimer les congés payés"
            checked={val('imprimer_cp', true)}
            onChange={v => set('imprimer_cp', v)}
          />
        </div>
        <div className="wizard-form-row" style={{ marginTop: 12 }}>
          <div className="wizard-form-group" style={{ maxWidth: 240 }}>
            <label>Durée du report (en mois)</label>
            <input type="text" value={val('duree_report', '15')} onChange={e => set('duree_report', e.target.value)} />
          </div>
        </div>
        <div style={{ marginTop: 16 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 10 }}>
            <span style={{ fontWeight: 500, fontSize: 13 }}>Absences retenues dans la proratisation des congés payés</span>
            <Icon name="info" size="sm" style={{ cursor: 'pointer' }} />
          </div>
          <table className="wizard-table" style={{ width: '100%' }}>
            <thead>
              <tr>
                <th style={{ width: 30 }}></th>
                <th>Type d'absence</th>
              </tr>
            </thead>
            <tbody>
              {ABSENCES_CONGES_PAYEES.map(a => (
                <tr key={a.id}>
                  <td>
                    <input
                      type="checkbox"
                      checked={!!absences[a.id]}
                      onChange={e => setAbsence(a.id, e.target.checked)}
                    />
                  </td>
                  <td style={{ fontSize: 13 }}>{a.label}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </WizardAccordion>

      {/* Compteur Congés payés */}
      <WizardAccordion title="Compteur Congés payés">
        <div className="wizard-form-row">
          <ToggleSwitch
            label="Masquer les périodes soldées"
            checked={val('masquer_periodes_soldees', true)}
            onChange={v => set('masquer_periodes_soldees', v)}
          />
        </div>
        <div style={{ marginTop: 12 }}>
          <table className="wizard-table" style={{ width: '100%' }}>
            <thead>
              <tr>
                <th>Période</th>
                <th>Acquis</th>
                <th>Pris</th>
                <th>Solde</th>
                <th>Date limite de prise</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td colSpan={5} className="wizard-table-empty" style={{ textAlign: 'center', padding: 20, color: '#999', fontSize: 13 }}>
                  Aucune donnée
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </WizardAccordion>

      {/* Congés payés antérieurs */}
      <WizardAccordion title="Congés payés antérieurs">
        <div className="grid-2col">
          <div>
            <p className="subsection-title">Congés payés N-1</p>
          </div>
          <div>
            <p className="subsection-title">Congés payés N</p>
          </div>
          <div className="wizard-form-group">
            <label>Jours de congés acquis</label>
            <input type="text" value={congesAnt.n1_jours_acquis || '0,00'} onChange={e => setCongesAnt('n1_jours_acquis', e.target.value)} />
          </div>
          <div className="wizard-form-group">
            <label>Jours de congés acquis</label>
            <input type="text" value={congesAnt.n_jours_acquis || '0,00'} onChange={e => setCongesAnt('n_jours_acquis', e.target.value)} />
          </div>
          <div className="wizard-form-group">
            <label>Brut congés payés</label>
            <input type="text" value={congesAnt.n1_brut_cp || '0,0000'} onChange={e => setCongesAnt('n1_brut_cp', e.target.value)} />
          </div>
          <div className="wizard-form-group">
            <label>Brut congés payés</label>
            <input type="text" value={congesAnt.n_brut_cp || '0,0000'} onChange={e => setCongesAnt('n_brut_cp', e.target.value)} />
          </div>
          <div className="wizard-form-group">
            <label>Jours de congés pris (période en cours)</label>
            <input type="text" value={congesAnt.n1_jours_pris || '0,00'} onChange={e => setCongesAnt('n1_jours_pris', e.target.value)} />
          </div>
          <div className="wizard-form-group">
            <label>Jours de congés pris (anticipation)</label>
            <input type="text" value={congesAnt.n_jours_pris || '0,00'} onChange={e => setCongesAnt('n_jours_pris', e.target.value)} />
          </div>
        </div>
      </WizardAccordion>

      {/* Comptabilité */}
      <WizardAccordion title="Comptabilité">
        <div className="wizard-form-row">
          <div className="wizard-form-group">
            <label>Compte auxiliaire</label>
            <input type="text" value={val('compte_auxiliaire', '')} onChange={e => set('compte_auxiliaire', e.target.value)} />
          </div>
        </div>
      </WizardAccordion>

      {/* Prélèvement à la source */}
      <WizardAccordion title="Prélèvement à la source">
        <div className="wizard-form-row">
          <div className="wizard-form-group">
            <label>Taux prélèvement</label>
            <input type="text" value={val('taux_prelevement', '0,00')} onChange={e => set('taux_prelevement', e.target.value)} />
          </div>
          <div className="wizard-form-group">
            <label>Identifiant du taux</label>
            <input type="text" value={val('identifiant_taux', '')} onChange={e => set('identifiant_taux', e.target.value)} />
          </div>
        </div>
        <div className="wizard-form-row">
          <div className="wizard-form-group">
            <label>Date de validité</label>
            <input type="date" value={val('date_validite', '')} onChange={e => set('date_validite', e.target.value)} />
          </div>
          <div className="wizard-form-group">
            <label>Date lecture CRM</label>
            <input type="date" value={val('date_lecture_crm', '')} onChange={e => set('date_lecture_crm', e.target.value)} />
          </div>
        </div>
        <div className="wizard-form-row" style={{ marginTop: 8 }}>
          <ToggleSwitch
            label={
              <span className="accordion-title-icon">
                Salarié exclu du calcul du prélèvement à la source
                <Icon name="info" size="sm" style={{ cursor: 'pointer' }} />
              </span>
            }
            checked={val('exclu_prelevement', false)}
            onChange={v => set('exclu_prelevement', v)}
          />
        </div>
      </WizardAccordion>

      {/* Motua+ Services RH */}
      <WizardAccordion title="Motua+ Services RH">
        <div className="wizard-form-row">
          <ToggleSwitch
            label="Motua+ Services RH"
            checked={val('services_rh', false)}
            onChange={v => set('services_rh', v)}
          />
        </div>
      </WizardAccordion>
    </div>
  );
}

export default SalParametres;
