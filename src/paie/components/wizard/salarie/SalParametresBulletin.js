import React, { useState } from 'react';
import WizardAccordion from '../WizardAccordion';
import ToggleSwitch from '../params/ToggleSwitch';
import Icon from '../../../../dashboard/Icon';
import { ELEMENTS_BULLETIN_SALARIE, SECTIONS_BULLETIN } from '../../../data/salarieBulletinData';
import '../WizardForms.css';
import '../WizardToggle.css';

function SalParametresBulletin({ data, onChange }) {
  const [search, setSearch] = useState('');
  const val = (key, def) => (data[key] !== undefined ? data[key] : def);
  const set = (key, value) => onChange({ ...data, [key]: value });

  const elements = data.elements || {};
  const setElement = (id, value) => {
    onChange({ ...data, elements: { ...elements, [id]: value } });
  };

  const renderElement = (el) => {
    const currentVal = elements[el.id] !== undefined ? elements[el.id] : el.defaultValue;

    if (el.type === 'percent') {
      return (
        <tr key={el.id}>
          <td style={{ fontSize: 12, lineHeight: 1.4, padding: '8px 12px' }}>{el.label}</td>
          <td style={{ width: 40, textAlign: 'center', padding: '8px 4px' }}>
            {el.hasHelp && <Icon name="info" size="sm" className="icon-help" />}
          </td>
          <td style={{ width: 120, padding: '8px 4px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
              <input type="text" value={currentVal} onChange={e => setElement(el.id, e.target.value)} style={{ width: 60, textAlign: 'right', fontSize: 12 }} />
              <span style={{ fontSize: 12, color: '#64748b' }}>%</span>
            </div>
          </td>
        </tr>
      );
    }
    if (el.type === 'text') {
      return (
        <tr key={el.id}>
          <td style={{ fontSize: 12, lineHeight: 1.4, padding: '8px 12px' }}>{el.label}</td>
          <td style={{ width: 40, textAlign: 'center', padding: '8px 4px' }}>
            {el.hasHelp && <Icon name="info" size="sm" className="icon-help" />}
          </td>
          <td style={{ width: 140, padding: '8px 4px' }}>
            <input type="text" value={currentVal} onChange={e => setElement(el.id, e.target.value)} style={{ width: '100%', fontSize: 12 }} />
          </td>
        </tr>
      );
    }
    if (el.type === 'date') {
      return (
        <tr key={el.id}>
          <td style={{ fontSize: 12, lineHeight: 1.4, padding: '8px 12px' }}>{el.label}</td>
          <td style={{ width: 40, textAlign: 'center', padding: '8px 4px' }}>
            {el.hasHelp && <Icon name="info" size="sm" className="icon-help" />}
          </td>
          <td style={{ width: 140, padding: '8px 4px' }}>
            <input type="date" value={currentVal} onChange={e => setElement(el.id, e.target.value)} style={{ width: '100%', fontSize: 12 }} />
          </td>
        </tr>
      );
    }
    if (el.type === 'text_unit') {
      return (
        <tr key={el.id}>
          <td style={{ fontSize: 12, lineHeight: 1.4, padding: '8px 12px' }}>{el.label}</td>
          <td style={{ width: 40, textAlign: 'center', padding: '8px 4px' }}>
            {el.hasHelp && <Icon name="info" size="sm" className="icon-help" />}
          </td>
          <td style={{ width: 140, padding: '8px 4px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
              <input type="text" value={currentVal} onChange={e => setElement(el.id, e.target.value)} style={{ width: 80, textAlign: 'right', fontSize: 12 }} />
              <span style={{ fontSize: 12, color: '#64748b' }}>{el.unit}</span>
            </div>
          </td>
        </tr>
      );
    }
    // Default: toggle
    return (
      <tr key={el.id}>
        <td style={{ fontSize: 12, lineHeight: 1.4, padding: '8px 12px' }}>{el.label}</td>
        <td style={{ width: 40, textAlign: 'center', padding: '8px 4px' }}>
          {el.hasHelp && <Icon name="info" size="sm" className="icon-help" />}
        </td>
        <td style={{ width: 120, padding: '8px 4px' }}>
          <ToggleSwitch checked={currentVal} onChange={v => setElement(el.id, v)} />
        </td>
      </tr>
    );
  };

  const filterEl = (el) => !search || el.label.toLowerCase().includes(search.toLowerCase());

  return (
    <div className="wizard-form-section">
      <h4>Paramètres du bulletin</h4>

      <div className="wizard-form-row">
        <ToggleSwitch label="Envoyer les bulletins par email" checked={val('envoyer_bulletins_email', false)} onChange={v => set('envoyer_bulletins_email', v)} />
      </div>
      <div className="wizard-form-row">
        <ToggleSwitch label="Imprimer les heures en pied de bulletin" checked={val('imprimer_heures_pied', true)} onChange={v => set('imprimer_heures_pied', v)} />
      </div>
      <div className="wizard-form-row" style={{ marginTop: 8 }}>
        <div className="wizard-form-group" style={{ maxWidth: 400 }}>
          <label className="accordion-title-icon">
            Titre des bulletins <Icon name="info" size="sm" style={{ cursor: 'pointer' }} />
          </label>
          <input type="text" value={val('titre_bulletins', 'BULLETIN DE PAIE')} onChange={e => set('titre_bulletins', e.target.value)} />
        </div>
      </div>

      <div style={{ marginTop: 20 }}>
        <table className="wizard-table" style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr>
              <th className="paie-th">
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <span>Élément</span>
                  <div className="search-input-wrapper" style={{ width: 200 }}>
                    <input type="text" placeholder="" value={search} onChange={e => setSearch(e.target.value)} style={{ paddingLeft: 6, paddingRight: 24, height: 26, boxSizing: 'border-box' }} />
                    <span className="search-input-icon"><Icon name="search" size="sm" /></span>
                  </div>
                </div>
              </th>
              <th className="paie-th" style={{ textAlign: 'center', width: 40 }}>Aide</th>
              <th className="paie-th" style={{ textAlign: 'right', width: 120 }}>Valeur</th>
              <th className="paie-th" style={{ width: 50 }}>Unité</th>
            </tr>
          </thead>
        </table>

        {/* Données du salarié */}
        <WizardAccordion title="Données du salarié" defaultOpen>
          <table className="wizard-table" style={{ width: '100%' }}>
            <tbody>
              {ELEMENTS_BULLETIN_SALARIE.filter(filterEl).map(renderElement)}
            </tbody>
          </table>
        </WizardAccordion>

        {/* Sections supplémentaires */}
        {SECTIONS_BULLETIN.map(section => {
          const filtered = section.elements.filter(filterEl);
          if (search && filtered.length === 0) return null;
          return (
            <WizardAccordion
              key={section.id}
              title={
                <span className="accordion-title-icon">
                  {section.label}
                  {section.hasHelp && <Icon name="info" size="sm" style={{ cursor: 'pointer' }} />}
                </span>
              }
            >
              <table className="wizard-table" style={{ width: '100%' }}>
                <tbody>
                  {filtered.map(renderElement)}
                </tbody>
              </table>
            </WizardAccordion>
          );
        })}
      </div>
    </div>
  );
}

export default SalParametresBulletin;
