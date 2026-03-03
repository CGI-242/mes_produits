import React from 'react';
import Icon from '../../../dashboard/Icon';
import './WizardPlanning.css';
import { CONFIG_PAYS } from '../../data/configPays';

function EtabTaux({ data, onChange, pays }) {
  const config = CONFIG_PAYS[pays] || CONFIG_PAYS.france;
  const isCongo = pays === 'congo';

  const handleAddAT = () => {
    const newRow = { id: Date.now(), risque: '', taux_at: '0,0000', section_at: '', temoin_bureau: '', ne_plus_utiliser: false };
    onChange({ ...data, taux_at: [...data.taux_at, newRow] });
  };

  const updateAT = (idx, field, value) => {
    const updated = [...data.taux_at];
    updated[idx] = { ...updated[idx], [field]: value };
    onChange({ ...data, taux_at: updated });
  };

  const hasATWarning = data.taux_at && data.taux_at.some(t => !t.taux_at || t.taux_at === '0,0000' || t.taux_at === '0' || !t.risque);

  if (isCongo) {
    return (
      <div className="wizard-form-section">
        <h4>Taux</h4>
        {config.tauxSections.map(section => (
          <div className="taux-section" key={section.key}>
            <h5>{section.label}</h5>
            <table className="wizard-table">
              <thead>
                <tr>
                  <th>Élément</th>
                  <th>Valeur</th>
                  <th>Unité</th>
                </tr>
              </thead>
              <tbody>
                {section.lignes.map((ligne, i) => (
                  <tr key={i}>
                    <td>{ligne.element}</td>
                    <td>{ligne.valeur}</td>
                    <td>{ligne.unite}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="wizard-form-section">
      <h4>Taux</h4>

      {/* Taux AT */}
      <div className="taux-section">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
          <h5 style={{ margin: 0 }}>Taux Accident du Travail</h5>
          <button className="btn-add-etab" onClick={handleAddAT}>
            + Ajouter un taux AT
          </button>
        </div>

        {hasATWarning && data.taux_at.length > 0 && (
          <div className="wizard-alert warning" style={{ marginBottom: 12 }}>
            <span className="wizard-alert-icon"><Icon name="warning" /></span>
            Veuillez renseigner les informations Accident du Travail (Taux AT et Code Risque sur 5 caractères)
          </div>
        )}

        <table className="wizard-table">
          <thead>
            <tr>
              <th style={{ width: 180 }}>Risque</th>
              <th style={{ width: 160 }}>Taux AT</th>
              <th style={{ width: 160 }}>Section AT</th>
              <th style={{ width: 160 }}>Témoin bureau</th>
              <th style={{ width: 120 }}>Ne plus utiliser</th>
            </tr>
          </thead>
          <tbody>
            {data.taux_at.length === 0 ? (
              <tr><td colSpan={5} className="wizard-table-empty">Aucun taux AT</td></tr>
            ) : data.taux_at.map((t, idx) => {
              const tauxEmpty = !t.taux_at || t.taux_at === '0,0000' || t.taux_at === '0';
              return (
                <tr key={t.id || idx}>
                  <td>
                    <input
                      type="text"
                      value={t.risque}
                      onChange={e => updateAT(idx, 'risque', e.target.value)}
                      style={{
                        width: '100%',
                        padding: '6px 8px',
                        border: '1px solid #d1d5db',
                        borderRadius: 4,
                        fontSize: 13,
                        background: '#fff',
                      }}
                    />
                  </td>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                      {tauxEmpty && (
                        <span style={{ color: '#f59e0b', flexShrink: 0 }}><Icon name="warning" size="sm" /></span>
                      )}
                      <input
                        type="text"
                        value={t.taux_at}
                        onChange={e => updateAT(idx, 'taux_at', e.target.value)}
                        style={{
                          flex: 1,
                          padding: '6px 8px',
                          border: '1px solid #d1d5db',
                          borderRadius: 4,
                          fontSize: 13,
                          background: '#fff',
                          textAlign: 'right',
                        }}
                      />
                    </div>
                  </td>
                  <td>
                    <input
                      type="text"
                      value={t.section_at}
                      onChange={e => updateAT(idx, 'section_at', e.target.value)}
                      style={{
                        width: '100%',
                        padding: '6px 8px',
                        border: '1px solid #d1d5db',
                        borderRadius: 4,
                        fontSize: 13,
                        background: '#fff',
                      }}
                    />
                  </td>
                  <td>
                    <select
                      value={t.temoin_bureau}
                      onChange={e => updateAT(idx, 'temoin_bureau', e.target.value)}
                      style={{
                        width: '100%',
                        padding: '6px 8px',
                        border: '1px solid #d1d5db',
                        borderRadius: 4,
                        fontSize: 13,
                        background: '#fff',
                        color: !t.temoin_bureau ? '#9ca3af' : undefined,
                      }}
                    >
                      <option value="">Sélectionnez...</option>
                      <option value="Bureau">Bureau</option>
                      <option value="Atelier">Atelier</option>
                    </select>
                  </td>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8, justifyContent: 'center' }}>
                      <label className="wizard-toggle">
                        <input
                          type="checkbox"
                          checked={t.ne_plus_utiliser}
                          onChange={e => updateAT(idx, 'ne_plus_utiliser', e.target.checked)}
                        />
                        <span className="wizard-toggle-slider"></span>
                      </label>
                      <span style={{ fontSize: 12, fontWeight: 600, color: t.ne_plus_utiliser ? '#00815d' : '#374151' }}>
                        {t.ne_plus_utiliser ? 'OUI' : 'NON'}
                      </span>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Taux retraite apprenti */}
      <div className="taux-section" style={{ marginTop: 24 }}>
        <h5 style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          Taux de retraite apprenti <Icon name="info" size="sm" />
        </h5>
        <table className="wizard-table">
          <thead>
            <tr>
              <th>Élément</th>
              <th style={{ width: 50 }}>Aide</th>
              <th style={{ width: 100 }}>Valeur</th>
              <th style={{ width: 50 }}>Unité</th>
            </tr>
          </thead>
          <tbody>
            {data.taux_retraite_apprenti.map((t, i) => (
              <tr key={i}>
                <td>{t.element}</td>
                <td>{t.aide}</td>
                <td>
                  <input
                    type="text"
                    value={t.valeur}
                    onChange={e => {
                      const updated = [...data.taux_retraite_apprenti];
                      updated[i] = { ...updated[i], valeur: e.target.value };
                      onChange({ ...data, taux_retraite_apprenti: updated });
                    }}
                    style={{
                      width: '100%',
                      padding: '6px 8px',
                      border: '1px solid #d1d5db',
                      borderRadius: 4,
                      fontSize: 13,
                      background: '#fff',
                      textAlign: 'right',
                    }}
                  />
                </td>
                <td>{t.unite}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default EtabTaux;
