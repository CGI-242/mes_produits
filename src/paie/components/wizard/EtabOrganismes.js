import React, { useState } from 'react';
import Icon from '../../../dashboard/Icon';
import WizardAccordion from './WizardAccordion';
import OrganismeSelectModal from './OrganismeSelectModal';
import { CONFIG_PAYS } from '../../data/configPays';
import organismesData from '../../data/organismes-france.json';

function EtabOrganismes({ organismes = {}, onChange, pays }) {
  const config = CONFIG_PAYS[pays] || CONFIG_PAYS.france;
  const sections = config.organismes;
  const [modalSection, setModalSection] = useState(null);

  const handleSelectOrganismes = (sectionKey, selected) => {
    const updated = { ...organismes, [sectionKey]: [...(organismes[sectionKey] || []), ...selected] };
    onChange(updated);
  };

  const handleDeleteOrganisme = (sectionKey, idx) => {
    const updated = { ...organismes, [sectionKey]: (organismes[sectionKey] || []).filter((_, i) => i !== idx) };
    onChange(updated);
  };

  const handleToggleDef = (sectionKey, idx) => {
    const items = [...(organismes[sectionKey] || [])];
    items[idx] = { ...items[idx], def: !items[idx].def };
    onChange({ ...organismes, [sectionKey]: items });
  };

  const handleAffiliationChange = (sectionKey, idx, value) => {
    const items = [...(organismes[sectionKey] || [])];
    items[idx] = { ...items[idx], affiliation: value };
    onChange({ ...organismes, [sectionKey]: items });
  };

  const renderSecuSocialeTable = (sec, items) => {
    const isEmpty = items.length === 0;
    return (
      <table className="wizard-table">
        <thead>
          <tr>
            <th style={{ width: 50 }}>Déf.</th>
            <th style={{ width: 140 }}>Code</th>
            <th>Description</th>
            <th style={{ width: 50 }}></th>
          </tr>
        </thead>
        <tbody>
          {isEmpty ? (
            <tr><td colSpan={4} className="wizard-table-empty">Aucune donnée</td></tr>
          ) : items.map((org, idx) => (
            <React.Fragment key={org.id || idx}>
              <tr style={{ borderBottom: 'none' }}>
                <td style={{ borderBottom: '1px solid #e5e7eb', verticalAlign: 'bottom', paddingBottom: 4 }}></td>
                <td style={{ borderBottom: '1px solid #e5e7eb', verticalAlign: 'bottom', paddingBottom: 4 }}></td>
                <td style={{ borderBottom: '1px solid #e5e7eb', verticalAlign: 'bottom', paddingBottom: 4, fontWeight: 500 }}>{org.description}</td>
                <td style={{ borderBottom: '1px solid #e5e7eb', verticalAlign: 'middle', textAlign: 'center' }} rowSpan={2}>
                  <button onClick={() => handleDeleteOrganisme(sec.key, idx)} title="Supprimer"
                    style={{ background: 'none', border: 'none', cursor: 'pointer', padding: '4px 8px', color: '#ef4444', fontSize: 16 }}>
                    <Icon name="trash" size="sm" />
                  </button>
                </td>
              </tr>
              <tr style={{ background: '#f9fafb' }}>
                <td style={{ textAlign: 'center', borderBottom: '2px solid #e2e5ea', paddingTop: 6, paddingBottom: 10 }}>
                  <input
                    type="checkbox"
                    checked={!!org.def}
                    onChange={() => handleToggleDef(sec.key, idx)}
                    style={{ width: 16, height: 16, cursor: 'pointer', accentColor: '#00815d' }}
                  />
                </td>
                <td style={{ borderBottom: '2px solid #e2e5ea', paddingTop: 6, paddingBottom: 10, fontSize: 12 }}>{org.code}</td>
                <td style={{ borderBottom: '2px solid #e2e5ea', paddingTop: 6, paddingBottom: 10 }}>
                  <div style={{ fontSize: 12, color: '#4b5563', marginBottom: 4 }}>N° affiliation</div>
                  <input
                    type="text"
                    value={org.affiliation || ''}
                    onChange={(e) => handleAffiliationChange(sec.key, idx, e.target.value)}
                    style={{
                      width: '100%',
                      padding: '6px 10px',
                      border: '1px solid #d1d5db',
                      borderRadius: 4,
                      fontSize: 13,
                      background: '#fff',
                    }}
                  />
                </td>
                <td style={{ borderBottom: '2px solid #e2e5ea' }}></td>
              </tr>
            </React.Fragment>
          ))}
        </tbody>
      </table>
    );
  };

  const renderDgfipTable = (sec, items) => {
    const isEmpty = items.length === 0;
    return (
      <table className="wizard-table">
        <thead>
          <tr>
            <th style={{ width: 50 }}>Déf.</th>
            <th>Description</th>
            <th style={{ width: 50 }}></th>
          </tr>
        </thead>
        <tbody>
          {isEmpty ? (
            <tr><td colSpan={3} className="wizard-table-empty">Aucune donnée</td></tr>
          ) : items.map((org, idx) => (
            <tr key={org.id || idx}>
              <td style={{ textAlign: 'center' }}>
                <input
                  type="checkbox"
                  checked={!!org.def}
                  onChange={() => handleToggleDef(sec.key, idx)}
                  style={{ width: 16, height: 16, cursor: 'pointer', accentColor: '#00815d' }}
                />
              </td>
              <td>{org.description}</td>
              <td style={{ textAlign: 'center' }}>
                <button onClick={() => handleDeleteOrganisme(sec.key, idx)} title="Supprimer"
                  style={{ background: 'none', border: 'none', cursor: 'pointer', padding: '4px 8px', color: '#ef4444', fontSize: 16 }}>
                  <Icon name="trash" size="sm" />
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    );
  };

  const renderStandardTable = (sec, items) => {
    const isEmpty = items.length === 0;
    return (
      <table className="wizard-table">
        <thead>
          <tr>
            <th style={{ width: 50 }}>Déf.</th>
            <th style={{ width: 140 }}>Type</th>
            <th>Description</th>
            <th style={{ width: 50 }}></th>
          </tr>
        </thead>
        <tbody>
          {isEmpty ? (
            <tr><td colSpan={4} className="wizard-table-empty">Aucune donnée</td></tr>
          ) : items.map((org, idx) => (
            <tr key={org.id || idx}>
              <td style={{ textAlign: 'center' }}>
                <input
                  type="checkbox"
                  checked={!!org.def}
                  onChange={() => handleToggleDef(sec.key, idx)}
                  style={{ width: 16, height: 16, cursor: 'pointer', accentColor: '#00815d' }}
                />
              </td>
              <td>{org.type}</td>
              <td>{org.description}</td>
              <td style={{ textAlign: 'center' }}>
                <button onClick={() => handleDeleteOrganisme(sec.key, idx)} title="Supprimer"
                  style={{ background: 'none', border: 'none', cursor: 'pointer', padding: '4px 8px', color: '#ef4444', fontSize: 16 }}>
                  <Icon name="trash" size="sm" />
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    );
  };

  return (
    <div className="wizard-form-section">
      <h4 style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
        Organismes <Icon name="info" size="sm" />
      </h4>

      {sections.map(sec => {
        const items = organismes[sec.key] || [];
        const isEmpty = items.length === 0;
        const badge = isEmpty ? (sec.optional ? null : 'warning') : 'ok';

        return (
          <WizardAccordion
            key={sec.key}
            title={sec.label}
            badge={badge}
          >
            {isEmpty && !sec.optional && (
              <div className="wizard-alert warning" style={{ marginBottom: 12 }}>
                <span className="wizard-alert-icon"><Icon name="warning" /></span>
                Veuillez renseigner au moins un organisme de {sec.label.toLowerCase()}.
              </div>
            )}

            <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: 12 }}>
              <button className="btn-add-etab" onClick={() => setModalSection(sec.key)}>
                {sec.btnLabel}
              </button>
            </div>

            {sec.key === 'securite_sociale'
              ? renderSecuSocialeTable(sec, items)
              : sec.key === 'dgfip'
                ? renderDgfipTable(sec, items)
                : renderStandardTable(sec, items)
            }
          </WizardAccordion>
        );
      })}

      {modalSection && (
        <OrganismeSelectModal
          title={sections.find(s => s.key === modalSection)?.btnLabel.replace('+ ', '') || 'Organismes'}
          organismes={organismesData[modalSection] || []}
          onSelect={(selected) => handleSelectOrganismes(modalSection, selected)}
          onClose={() => setModalSection(null)}
        />
      )}
    </div>
  );
}

export default EtabOrganismes;
