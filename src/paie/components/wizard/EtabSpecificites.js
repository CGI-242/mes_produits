import React, { useState } from 'react';
import Icon from '../../../dashboard/Icon';
import SECTIONS_FRANCE from './specificites/sectionsData';
import SECTIONS_CONGO from './specificites/sectionsDataCongo';
import './WizardToggle.css';
import './WizardForms.css';

function EtabSpecificites({ data, onChange, pays }) {
  const sections = pays === 'congo' ? SECTIONS_CONGO : SECTIONS_FRANCE;
  const val = (key, def) => (data[key] !== undefined ? data[key] : def);
  const set = (key, value) => onChange({ ...data, [key]: value });

  const [openSections, setOpenSections] = useState({});
  const toggleSection = (idx) => {
    setOpenSections(prev => ({ ...prev, [idx]: !prev[idx] }));
  };

  const renderField = (field) => {
    const isWarn = field.aide === 'warn';

    return (
      <tr key={field.key}>
        <td style={{ fontSize: 13, padding: '8px 12px' }}>{field.label}</td>
        <td style={{ textAlign: 'center', width: 40 }}>
          {isWarn ? (
            <Icon name="warning" size="sm" />
          ) : (
            <Icon name="info" size="sm" />
          )}
        </td>
        <td style={{ width: 120 }}>
          {field.type === 'toggle' ? (
            <label className="wizard-toggle-sage" style={{ margin: 0 }}>
              <input
                type="checkbox"
                checked={val(field.key, field.default)}
                onChange={e => set(field.key, e.target.checked)}
              />
              <span className="wizard-toggle-sage-track">
                <span className="wizard-toggle-sage-label">{val(field.key, field.default) ? 'OUI' : 'NON'}</span>
                <span className="wizard-toggle-sage-thumb" />
              </span>
            </label>
          ) : field.type === 'date' ? (
            <input
              type="date"
              value={val(field.key, '')}
              onChange={e => set(field.key, e.target.value)}
              style={{
                width: '100%',
                padding: '4px 6px',
                border: '1px solid #d1d5db',
                borderRadius: 0,
                fontSize: 12,
                background: '#fff',
              }}
            />
          ) : (
            <input
              type="text"
              value={val(field.key, field.default)}
              onChange={e => set(field.key, e.target.value)}
              style={{
                width: '100%',
                padding: '4px 6px',
                border: isWarn ? '1px solid #f59e0b' : '1px solid #d1d5db',
                borderRadius: 0,
                fontSize: 12,
                textAlign: 'right',
                background: isWarn ? '#fffbeb' : '#fff',
              }}
            />
          )}
        </td>
        <td style={{ fontSize: 12, color: '#6b7280', textAlign: 'center', width: 60 }}>
          {field.unite || ''}
        </td>
      </tr>
    );
  };

  return (
    <div className="wizard-form-section">
      <h4>Spécificités</h4>

      <table className="wizard-table">
        <thead>
          <tr>
            <th>Élément</th>
            <th style={{ width: 50 }}>Aide</th>
            <th style={{ width: 120 }}>Valeur</th>
            <th style={{ width: 60 }}>Unité</th>
          </tr>
        </thead>
        <tbody>
          {sections.map((section, idx) => {
            const isOpen = openSections[idx] !== false;
            return (
              <React.Fragment key={idx}>
                <tr
                  style={{ background: '#f3f4f6', cursor: 'pointer' }}
                  onClick={() => toggleSection(idx)}
                >
                  <td colSpan={4} style={{ fontWeight: 600, fontSize: 13, padding: '10px 12px' }}>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
                      <Icon name={isOpen ? 'chevron-down' : 'chevron-right'} size="sm" />
                      {section.title}
                    </span>
                  </td>
                </tr>
                {isOpen && section.fields.map(renderField)}
              </React.Fragment>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

export default EtabSpecificites;
