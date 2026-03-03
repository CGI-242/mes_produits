import React from 'react';
import WizardAccordion from '../WizardAccordion';
import Icon from '../../../../dashboard/Icon';
import '../WizardForms.css';

const thStyle = {
  background: '#1a3c34',
  color: '#fff',
  padding: '8px 12px',
  fontSize: 12,
  fontWeight: 600,
  textAlign: 'left',
  whiteSpace: 'nowrap',
};

function SalOrganismes({ data, onChange }) {
  const items = data.items || [];

  const toggleApplicable = (index) => {
    const updated = [...items];
    updated[index] = { ...updated[index], applicable: !updated[index].applicable };
    onChange({ ...data, items: updated });
  };

  return (
    <div className="wizard-form-section">
      <h4 style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        Organismes
        <Icon name="info" size="sm" style={{ cursor: 'pointer' }} />
      </h4>

      {items.length > 0 ? (
        <WizardAccordion title="DGFIP" defaultOpen>
          <table className="wizard-table" style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr>
                <th style={{ ...thStyle, width: 80, textAlign: 'center' }}>Applicable</th>
                <th style={{ ...thStyle, width: 120 }}>Défaut établissement</th>
                <th style={thStyle}>Code</th>
                <th style={thStyle}>Raison sociale</th>
              </tr>
            </thead>
            <tbody>
              {items.map((item, i) => (
                <tr key={i}>
                  <td style={{ textAlign: 'center', padding: '8px 12px' }}>
                    <input type="checkbox" checked={item.applicable} onChange={() => toggleApplicable(i)} />
                  </td>
                  <td style={{ textAlign: 'center', fontSize: 13, padding: '8px 12px' }}>
                    {item.etablissement ? '✓' : '—'}
                  </td>
                  <td style={{ fontSize: 13, padding: '8px 12px' }}>{item.code}</td>
                  <td style={{ fontSize: 13, padding: '8px 12px' }}>{item.raison_sociale}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </WizardAccordion>
      ) : (
        <p className="wizard-table-empty" style={{ textAlign: 'center', padding: 20, color: '#999', fontSize: 13 }}>
          Aucun organisme configuré
        </p>
      )}
    </div>
  );
}

export default SalOrganismes;
