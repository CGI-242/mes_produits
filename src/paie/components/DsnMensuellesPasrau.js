import React, { useState } from 'react';
import Icon from '../../dashboard/Icon';

function DsnMensuellesPasrau() {
  const [filters, setFilters] = useState({
    annee: '', mois: '', nic: '', etablissement: '', nature: '',
    type: '', regime: '', echeance: '', fractions: '', statut: ''
  });

  const updateFilter = (key, value) => setFilters(prev => ({ ...prev, [key]: value }));
  const [showActions, setShowActions] = useState(false);

  const thStyle = {
    padding: '10px 12px', fontSize: 13, fontWeight: 600, color: '#fff',
    background: '#1a3c34', textAlign: 'left', whiteSpace: 'nowrap'
  };
  const filterCellStyle = { padding: '6px 4px', background: '#f1f5f0' };
  const inputStyle = {
    width: '100%', padding: '5px 8px', fontSize: 12, border: '1px solid #d1d5db',
    borderRadius: 3, background: '#fff'
  };
  const smallInputStyle = { ...inputStyle, width: 40 };

  return (
    <div style={{ padding: 24 }}>
      <h2 style={{ fontSize: 20, fontWeight: 700, margin: '0 0 4px' }}>DSN mensuelles / PASRAU</h2>
      <hr style={{ border: 'none', borderTop: '1px solid #e2e5ea', margin: '16px 0' }} />

      {/* Buttons */}
      <div style={{ display: 'flex', justifyContent: 'flex-end', alignItems: 'center', gap: 12, marginBottom: 16 }}>
        <button style={{
          display: 'flex', alignItems: 'center', gap: 8,
          padding: '10px 24px', fontSize: 14, fontWeight: 600,
          color: '#fff', background: '#00815d', border: 'none',
          borderRadius: 20, cursor: 'pointer'
        }}>
          + Nouvelle déclaration mensuelle
        </button>
        <div style={{ position: 'relative' }}>
          <button
            onClick={() => setShowActions(!showActions)}
            style={{
              display: 'flex', alignItems: 'center', gap: 6,
              padding: '8px 16px', fontSize: 13, fontWeight: 500,
              color: '#1a3c34', background: '#fff', border: '1px solid #1a3c34',
              borderRadius: 20, cursor: 'pointer'
            }}
          >
            Actions <Icon name="chevron-down" size="sm" />
          </button>
        </div>
        <Icon name="info" size="sm" style={{ cursor: 'pointer', color: '#00815d' }} />
      </div>

      {/* Table */}
      <div style={{ overflowX: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr>
              <th style={{ ...thStyle, width: 50 }}>An...</th>
              <th style={{ ...thStyle, width: 50 }}>Mois</th>
              <th style={{ ...thStyle, width: 50 }}>NIC</th>
              <th style={thStyle}>Etablissement</th>
              <th style={thStyle}>Nature</th>
              <th style={{ ...thStyle, width: 60 }}>Type</th>
              <th style={thStyle}>Régime</th>
              <th style={thStyle}>Échéance</th>
              <th style={thStyle}>Fractions</th>
              <th style={thStyle}>Statut</th>
              <th style={{ ...thStyle, width: 40 }}></th>
              <th style={{ ...thStyle, width: 40 }}></th>
            </tr>
            <tr>
              <td style={filterCellStyle}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                  <input type="text" value={filters.annee} onChange={e => updateFilter('annee', e.target.value)} style={smallInputStyle} />
                  <Icon name="filter" size="sm" style={{ color: '#64748b', flexShrink: 0 }} />
                </div>
              </td>
              <td style={filterCellStyle}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                  <input type="text" value={filters.mois} onChange={e => updateFilter('mois', e.target.value)} style={smallInputStyle} />
                  <Icon name="filter" size="sm" style={{ color: '#64748b', flexShrink: 0 }} />
                </div>
              </td>
              <td style={filterCellStyle}></td>
              <td style={filterCellStyle}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                  <input type="text" value={filters.etablissement} onChange={e => updateFilter('etablissement', e.target.value)} style={inputStyle} />
                  <Icon name="filter" size="sm" style={{ color: '#64748b', flexShrink: 0 }} />
                </div>
              </td>
              <td style={filterCellStyle}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                  <input type="text" value={filters.nature} onChange={e => updateFilter('nature', e.target.value)} style={inputStyle} />
                  <Icon name="filter" size="sm" style={{ color: '#64748b', flexShrink: 0 }} />
                </div>
              </td>
              <td style={filterCellStyle}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                  <input type="text" value={filters.type} onChange={e => updateFilter('type', e.target.value)} style={smallInputStyle} />
                  <Icon name="filter" size="sm" style={{ color: '#64748b', flexShrink: 0 }} />
                </div>
              </td>
              <td style={filterCellStyle}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                  <input type="text" value={filters.regime} onChange={e => updateFilter('regime', e.target.value)} style={smallInputStyle} />
                  <Icon name="filter" size="sm" style={{ color: '#64748b', flexShrink: 0 }} />
                </div>
              </td>
              <td style={filterCellStyle}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                  <input type="text" value={filters.echeance} onChange={e => updateFilter('echeance', e.target.value)} style={smallInputStyle} />
                  <Icon name="filter" size="sm" style={{ color: '#64748b', flexShrink: 0 }} />
                </div>
              </td>
              <td style={filterCellStyle}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                  <input type="text" value={filters.fractions} onChange={e => updateFilter('fractions', e.target.value)} style={smallInputStyle} />
                  <Icon name="filter" size="sm" style={{ color: '#64748b', flexShrink: 0 }} />
                </div>
              </td>
              <td style={filterCellStyle}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                  <input type="text" value={filters.statut} onChange={e => updateFilter('statut', e.target.value)} style={inputStyle} />
                  <Icon name="filter" size="sm" style={{ color: '#64748b', flexShrink: 0 }} />
                </div>
              </td>
              <td style={filterCellStyle}></td>
              <td style={filterCellStyle}></td>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td colSpan={12} style={{ textAlign: 'center', padding: 20, fontSize: 13, color: '#6b7280' }}>
                Aucune donnée
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default DsnMensuellesPasrau;
