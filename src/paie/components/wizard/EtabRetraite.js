import React, { useState, useMemo } from 'react';
import Icon from '../../../dashboard/Icon';
import { getRubriques } from '../../data/rubriques-retraite';

function EtabRetraite({ data, onChange, conventionCollective, pays }) {
  const isCongo = pays === 'congo';

  // Extraire le code CC (ex: "0787" depuis "0787 - Experts-comptables...")
  const ccCode = conventionCollective ? conventionCollective.split(' ')[0] || conventionCollective : '';

  // Sections collapsibles
  const [openSections, setOpenSections] = useState({});

  const toggleSection = (key) => {
    setOpenSections(prev => ({ ...prev, [key]: !prev[key] }));
  };

  // Rubriques de référence
  const sections = useMemo(() => getRubriques(ccCode), [ccCode]);

  // Valeurs éditées stockées dans data.rubriques { [code]: { sal, emp } }
  const rubriques = data.rubriques || {};

  const getVal = (code, field, defaultVal) => {
    if (rubriques[code] && rubriques[code][field] !== undefined) return rubriques[code][field];
    return defaultVal;
  };

  const updateVal = (code, field, value, defaultSal, defaultEmp) => {
    const current = rubriques[code] || { sal: defaultSal, emp: defaultEmp };
    onChange({
      ...data,
      rubriques: {
        ...rubriques,
        [code]: { ...current, [field]: value },
      },
    });
  };

  if (isCongo) {
    return (
      <div className="wizard-form-section">
        <h4>Retraite et Prévoyance</h4>
        <div className="wizard-alert info">
          <Icon name="info" size="sm" />
          <span>La retraite au Congo est gérée par la CNSS (branche PVID). Les taux sont configurés dans l'étape Taux.</span>
        </div>
      </div>
    );
  }

  if (!conventionCollective) {
    return (
      <div className="wizard-form-section">
        <h4>Retraite et Prévoyance</h4>
        <div className="wizard-alert warning">
          <Icon name="warning" size="sm" />
          <span>Veuillez choisir une convention collective dans l'étape Identité.</span>
        </div>
      </div>
    );
  }

  return (
    <div className="wizard-form-section">
      <h4>Retraite et Prévoyance</h4>

      {/* Convention collective sélectionnée */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 16, padding: '8px 12px', border: '1px solid #d1d5db', background: '#fff' }}>
        <span style={{ color: '#16a34a', fontSize: 18 }}>&#10004;</span>
        <span style={{ fontSize: 13, color: '#374151', flex: 1 }}>{conventionCollective}</span>
      </div>

      {/* Tableau des rubriques */}
      <table className="wizard-table">
        <thead>
          <tr>
            <th>Rubrique</th>
            <th style={{ width: 90 }}>Tranche</th>
            <th style={{ width: 90 }}>Salarié</th>
            <th style={{ width: 20 }}></th>
            <th style={{ width: 90 }}>Employeur</th>
            <th style={{ width: 20 }}></th>
          </tr>
        </thead>
        <tbody>
          {sections.map(section => {
            const isOpen = openSections[section.key] !== false; // ouvert par défaut
            return (
              <React.Fragment key={section.key}>
                {/* Ligne section collapsible */}
                <tr
                  style={{ background: '#f3f4f6', cursor: 'pointer' }}
                  onClick={() => toggleSection(section.key)}
                >
                  <td colSpan={6} style={{ fontWeight: 600, fontSize: 13, padding: '10px 12px' }}>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
                      <Icon name={isOpen ? 'chevron-down' : 'chevron-right'} size="sm" />
                      {section.label}
                    </span>
                  </td>
                </tr>
                {/* Lignes rubriques */}
                {isOpen && section.lignes.map(ligne => (
                  <tr key={ligne.code}>
                    <td style={{ fontSize: 12, padding: '8px 12px' }}>
                      {ligne.code} - {ligne.rubrique}
                    </td>
                    <td style={{ fontSize: 12, textAlign: 'center' }}>
                      <span style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 4 }}>
                        {ligne.tranche}
                        {ligne.info && <Icon name="info" size="sm" />}
                      </span>
                    </td>
                    <td>
                      <input
                        type="text"
                        value={getVal(ligne.code, 'sal', ligne.sal)}
                        onChange={e => updateVal(ligne.code, 'sal', e.target.value, ligne.sal, ligne.emp)}
                        style={{ width: '100%', padding: '4px 6px', border: '1px solid #d1d5db', fontSize: 12, textAlign: 'right', background: '#fff' }}
                      />
                    </td>
                    <td style={{ fontSize: 11, color: '#6b7280', textAlign: 'center' }}>%</td>
                    <td>
                      <input
                        type="text"
                        value={getVal(ligne.code, 'emp', ligne.emp)}
                        onChange={e => updateVal(ligne.code, 'emp', e.target.value, ligne.sal, ligne.emp)}
                        style={{ width: '100%', padding: '4px 6px', border: '1px solid #d1d5db', fontSize: 12, textAlign: 'right', background: '#fff' }}
                      />
                    </td>
                    <td style={{ fontSize: 11, color: '#6b7280', textAlign: 'center' }}>%</td>
                  </tr>
                ))}
              </React.Fragment>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

export default EtabRetraite;
