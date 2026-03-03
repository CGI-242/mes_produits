import React, { useState } from 'react';
import Icon from '../../dashboard/Icon';
import { EXERCICES } from '../comptaData';

function FECPage({ onClose }) {
  const [checked, setChecked] = useState(false);
  const [showActions, setShowActions] = useState(false);

  const exercice = EXERCICES.find(e => e.value === '2026') || EXERCICES[0];

  return (
    <div style={{ padding: 24, display: 'flex', flexDirection: 'column', height: '100%' }}>
      <h1 style={{ fontSize: 20, fontWeight: 600, marginBottom: 8 }}>G&eacute;n&eacute;ration du FEC</h1>
      <p style={{ color: '#666', fontSize: 14, marginBottom: 24 }}>
        G&eacute;n&eacute;rez un FEC au format exig&eacute; par la DGFiP tel que pr&eacute;cis&eacute; dans l&apos;article A47-1 du livre des proc&eacute;dures fiscales.
      </p>

      <div className="compta-table-wrapper" style={{ flex: 1 }}>
        <table className="compta-table">
          <thead>
            <tr>
              <th style={{ width: 40 }}>&Agrave; g&eacute;n&eacute;rer</th>
              <th>Exercice</th>
              <th>Mois</th>
              <th>Statut</th>
              <th style={{ width: 50 }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>
                <input
                  type="checkbox"
                  checked={checked}
                  onChange={() => setChecked(!checked)}
                />
              </td>
              <td>{exercice.label}</td>
              <td>01/01/2026 - 31/12/2026</td>
              <td>
                <span style={{
                  background: '#f0f0f0',
                  color: '#888',
                  borderRadius: 12,
                  padding: '3px 12px',
                  fontSize: 12,
                  fontWeight: 500
                }}>
                  Non g&eacute;n&eacute;r&eacute;
                </span>
              </td>
              <td style={{ position: 'relative' }}>
                <button
                  style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: 18, color: '#666' }}
                  onClick={() => setShowActions(!showActions)}
                >
                  &#8942;
                </button>
                {showActions && (
                  <div style={{
                    position: 'absolute',
                    right: 0,
                    top: '100%',
                    background: '#fff',
                    border: '1px solid #ddd',
                    borderRadius: 6,
                    boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
                    zIndex: 10,
                    minWidth: 140
                  }}>
                    <button
                      style={{ display: 'block', width: '100%', padding: '8px 16px', border: 'none', background: 'none', textAlign: 'left', cursor: 'pointer', fontSize: 13 }}
                      onClick={() => setShowActions(false)}
                    >
                      T&eacute;l&eacute;charger
                    </button>
                  </div>
                )}
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <div className="ecriture-footer">
        <div></div>
        <div className="ecriture-footer-actions">
          <button className="compta-btn-secondary" onClick={onClose}>Annuler</button>
          <button className="compta-btn-primary" disabled>G&eacute;n&eacute;rer</button>
        </div>
      </div>
    </div>
  );
}

export default FECPage;
