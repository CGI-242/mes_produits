import React, { useState } from 'react';
import Icon from '../../../../dashboard/Icon';
import { ANCIENNETE_LIGNES } from '../../../data/salarieData';
import '../WizardForms.css';

function SalAnciennetes({ data, onChange }) {
  const lignesData = data.lignes || {};
  const [searchElement, setSearchElement] = useState('');
  const [showAutres, setShowAutres] = useState(true);
  const [showCibtp, setShowCibtp] = useState(true);

  const handleLigneChange = (id, value) => {
    onChange('lignes', { ...lignesData, [id]: value });
  };

  const filteredLignes = ANCIENNETE_LIGNES.filter(l =>
    !searchElement || l.label.toLowerCase().includes(searchElement.toLowerCase())
  );

  return (
    <div className="wizard-form-section">
      <h4>Anciennetés</h4>

      <p style={{ fontSize: 12, color: '#6b7280', marginBottom: 16, lineHeight: 1.5 }}>
        En création d'un nouveau salarié, si la date d'embauche correspond aux dates d'ancienneté,
        vous pouvez laisser la Date d'ancienneté vide et à l'enregistrement toutes les dates de
        l'onglet Ancienneté seront automatiquement alimentées avec la date d'embauche.
      </p>

      <div className="wizard-form-row">
        <div className="wizard-form-group">
          <label>Date d'ancienneté</label>
          <input
            type="date"
            value={data.date_anciennete || ''}
            onChange={e => onChange('date_anciennete', e.target.value)}
          />
        </div>
      </div>

      {/* Tableau anciennetés */}
      <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: 12 }}>
        <thead>
          <tr style={{ background: '#1e293b', color: '#fff' }}>
            <th style={{ padding: '8px 12px', textAlign: 'left', fontSize: 12, fontWeight: 600 }}>Élément</th>
            <th style={{ padding: '8px 12px', textAlign: 'center', fontSize: 12, fontWeight: 600, width: 40 }}>Aide</th>
            <th style={{ padding: '8px 12px', textAlign: 'right', fontSize: 12, fontWeight: 600, width: 140 }}>Valeur</th>
            <th style={{ padding: '8px 12px', textAlign: 'center', fontSize: 12, fontWeight: 600, width: 50 }}>Unité</th>
          </tr>
        </thead>
        <tbody>
          {/* Barre de recherche */}
          <tr>
            <td colSpan={4} style={{ padding: '6px 12px', borderBottom: '1px solid #e5e7eb' }}>
              <div style={{ position: 'relative' }}>
                <input
                  type="text"
                  value={searchElement}
                  onChange={e => setSearchElement(e.target.value)}
                  placeholder=""
                  style={{ width: '100%', padding: '6px 30px 6px 8px', fontSize: 12, border: '1px solid #d1d5db', borderRadius: 3 }}
                />
                <span style={{ position: 'absolute', right: 8, top: '50%', transform: 'translateY(-50%)' }}>
                  <Icon name="search" size="sm" style={{ color: '#9ca3af' }} />
                </span>
              </div>
            </td>
          </tr>

          {/* Section: Autres types d'ancienneté */}
          <tr
            style={{ background: '#f8fafc', cursor: 'pointer' }}
            onClick={() => setShowAutres(!showAutres)}
          >
            <td colSpan={4} style={{ padding: '8px 12px', fontSize: 13, fontWeight: 600, color: '#1e293b', borderBottom: '1px solid #e5e7eb' }}>
              <span style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                <Icon name={showAutres ? 'chevron-down' : 'chevron-right'} size="sm" />
                Autres types d'ancienneté
              </span>
            </td>
          </tr>

          {showAutres && filteredLignes.map(ligne => (
            <tr key={ligne.id} style={{ borderBottom: '1px solid #f1f5f9' }}>
              <td style={{ padding: '6px 12px', fontSize: 12, color: '#374151' }}>
                {ligne.label}
              </td>
              <td style={{ padding: '6px 12px', textAlign: 'center' }}>
                {ligne.hasHelp && <Icon name="help" size="sm" style={{ color: '#0ea5e9', cursor: 'pointer' }} />}
              </td>
              <td style={{ padding: '4px 12px', textAlign: 'right' }}>
                <input
                  type="date"
                  value={lignesData[ligne.id] || ''}
                  onChange={e => handleLigneChange(ligne.id, e.target.value)}
                  style={{ fontSize: 12, padding: '3px 6px', border: '1px solid #d1d5db', borderRadius: 3, width: '100%' }}
                />
              </td>
              <td></td>
            </tr>
          ))}

          {/* Section: Ancienneté pour DSN CIBTP */}
          <tr
            style={{ background: '#f8fafc', cursor: 'pointer' }}
            onClick={() => setShowCibtp(!showCibtp)}
          >
            <td colSpan={4} style={{ padding: '8px 12px', fontSize: 13, fontWeight: 600, color: '#1e293b', borderBottom: '1px solid #e5e7eb' }}>
              <span style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                <Icon name={showCibtp ? 'chevron-down' : 'chevron-right'} size="sm" />
                Ancienneté pour DSN CIBTP
                <Icon name="help" size="sm" style={{ color: '#0ea5e9', cursor: 'pointer' }} />
              </span>
            </td>
          </tr>

          {showCibtp && (
            <>
              <tr style={{ borderBottom: '1px solid #f1f5f9' }}>
                <td style={{ padding: '6px 12px', fontSize: 12, color: '#374151' }}>
                  Nombre de mois d'ancienneté dans la profession à déduire
                </td>
                <td style={{ padding: '6px 12px', textAlign: 'center' }}>
                  <Icon name="help" size="sm" style={{ color: '#0ea5e9', cursor: 'pointer' }} />
                </td>
                <td style={{ padding: '4px 12px', textAlign: 'right' }}>
                  <input
                    type="text"
                    value={data.mois_anciennete_profession || '0,000'}
                    onChange={e => onChange('mois_anciennete_profession', e.target.value)}
                    style={{ fontSize: 12, padding: '3px 6px', border: '1px solid #d1d5db', borderRadius: 3, width: '100%', textAlign: 'right' }}
                  />
                </td>
                <td></td>
              </tr>
              <tr style={{ borderBottom: '1px solid #f1f5f9' }}>
                <td style={{ padding: '6px 12px', fontSize: 12, color: '#374151' }}>
                  Nombre de mois d'ancienneté dans l'entreprise à déduire
                </td>
                <td style={{ padding: '6px 12px', textAlign: 'center' }}>
                  <Icon name="help" size="sm" style={{ color: '#0ea5e9', cursor: 'pointer' }} />
                </td>
                <td style={{ padding: '4px 12px', textAlign: 'right' }}>
                  <input
                    type="text"
                    value={data.mois_anciennete_entreprise || '0,000'}
                    onChange={e => onChange('mois_anciennete_entreprise', e.target.value)}
                    style={{ fontSize: 12, padding: '3px 6px', border: '1px solid #d1d5db', borderRadius: 3, width: '100%', textAlign: 'right' }}
                  />
                </td>
                <td></td>
              </tr>
            </>
          )}
        </tbody>
      </table>
    </div>
  );
}

export default SalAnciennetes;
