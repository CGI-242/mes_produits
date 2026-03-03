import React, { useState } from 'react';
import Icon from '../../dashboard/Icon';

function CotisationsEtablissement() {
  const [filters, setFilters] = useState({
    type: '', etablissement: '', rubrique: '', organisme: '',
    du: '', au: '', codeCotisation: '', montant: '', periodicite: ''
  });
  const [pageSize, setPageSize] = useState(10);

  const updateFilter = (key, value) => setFilters(prev => ({ ...prev, [key]: value }));

  const thStyle = {
    padding: '10px 12px', fontSize: 13, fontWeight: 600, color: '#fff',
    background: '#1a3c34', textAlign: 'left', whiteSpace: 'nowrap'
  };
  const filterCellStyle = {
    padding: '6px 4px', background: '#f1f5f0'
  };
  const inputStyle = {
    width: '100%', padding: '5px 8px', fontSize: 12, border: '1px solid #d1d5db',
    borderRadius: 3, background: '#fff'
  };

  return (
    <div style={{ padding: 24 }}>
      {/* Title */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
        <h2 style={{ fontSize: 20, fontWeight: 700, margin: 0 }}>Cotisations établissement</h2>
        <Icon name="info" size="sm" style={{ cursor: 'pointer', color: '#00815d' }} />
      </div>

      <hr style={{ border: 'none', borderTop: '1px solid #e2e5ea', margin: '16px 0' }} />

      {/* Add button */}
      <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: 16 }}>
        <button style={{
          display: 'flex', alignItems: 'center', gap: 8,
          padding: '10px 24px', fontSize: 14, fontWeight: 600,
          color: '#fff', background: '#00815d', border: 'none',
          borderRadius: 20, cursor: 'pointer'
        }}>
          + Ajouter une cotisation établissement
        </button>
      </div>

      {/* Table */}
      <div style={{ overflowX: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr>
              <th style={thStyle}>Type</th>
              <th style={thStyle}>Etablissement</th>
              <th style={thStyle}>Rubrique</th>
              <th style={thStyle}>Organisme</th>
              <th style={thStyle}>Du</th>
              <th style={thStyle}>au</th>
              <th style={thStyle}>Code cotisation D...</th>
              <th style={thStyle}>Montant</th>
              <th style={thStyle}>Périodicité</th>
              <th style={{ ...thStyle, width: 40 }}></th>
            </tr>
            <tr>
              <td style={filterCellStyle}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                  <input type="text" value={filters.type} onChange={e => updateFilter('type', e.target.value)} style={inputStyle} />
                  <Icon name="filter" size="sm" style={{ color: '#64748b', flexShrink: 0 }} />
                </div>
              </td>
              <td style={filterCellStyle}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                  <input type="text" value={filters.etablissement} onChange={e => updateFilter('etablissement', e.target.value)} style={inputStyle} />
                  <Icon name="filter" size="sm" style={{ color: '#64748b', flexShrink: 0 }} />
                </div>
              </td>
              <td style={filterCellStyle}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                  <input type="text" value={filters.rubrique} onChange={e => updateFilter('rubrique', e.target.value)} style={inputStyle} />
                  <Icon name="filter" size="sm" style={{ color: '#64748b', flexShrink: 0 }} />
                </div>
              </td>
              <td style={filterCellStyle}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                  <input type="text" value={filters.organisme} onChange={e => updateFilter('organisme', e.target.value)} style={inputStyle} />
                  <Icon name="filter" size="sm" style={{ color: '#64748b', flexShrink: 0 }} />
                </div>
              </td>
              <td style={filterCellStyle}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                  <input type="date" value={filters.du} onChange={e => updateFilter('du', e.target.value)} style={{ ...inputStyle, width: 130 }} placeholder="jj/mm/aaaa" />
                  <Icon name="filter" size="sm" style={{ color: '#64748b', flexShrink: 0 }} />
                </div>
              </td>
              <td style={filterCellStyle}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                  <input type="date" value={filters.au} onChange={e => updateFilter('au', e.target.value)} style={{ ...inputStyle, width: 130 }} placeholder="jj/mm/aaaa" />
                  <Icon name="filter" size="sm" style={{ color: '#64748b', flexShrink: 0 }} />
                </div>
              </td>
              <td style={filterCellStyle}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                  <input type="text" value={filters.codeCotisation} onChange={e => updateFilter('codeCotisation', e.target.value)} style={inputStyle} />
                  <Icon name="filter" size="sm" style={{ color: '#64748b', flexShrink: 0 }} />
                </div>
              </td>
              <td style={filterCellStyle}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                  <input type="text" value={filters.montant} onChange={e => updateFilter('montant', e.target.value)} style={inputStyle} />
                  <Icon name="filter" size="sm" style={{ color: '#64748b', flexShrink: 0 }} />
                </div>
              </td>
              <td style={filterCellStyle}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                  <input type="text" value={filters.periodicite} onChange={e => updateFilter('periodicite', e.target.value)} style={inputStyle} />
                  <Icon name="filter" size="sm" style={{ color: '#64748b', flexShrink: 0 }} />
                </div>
              </td>
              <td style={filterCellStyle}></td>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td colSpan={10} style={{ textAlign: 'center', padding: 20, fontSize: 13, color: '#6b7280' }}>
                Aucune donnée
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div style={{
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        padding: '10px 0', fontSize: 13, color: '#374151'
      }}>
        <span>
          Voir{' '}
          <select value={pageSize} onChange={e => setPageSize(Number(e.target.value))}
            style={{ padding: '2px 4px', fontSize: 13, borderRadius: 3, border: '1px solid #d1d5db' }}>
            <option value={10}>10</option>
            <option value={25}>25</option>
            <option value={50}>50</option>
          </select>
          {' '}éléments
        </span>
        <span>
          Page{' '}
          <input type="text" value="0" readOnly
            style={{ width: 30, textAlign: 'center', padding: '2px 4px', fontSize: 13, border: '1px solid #d1d5db', borderRadius: 3 }}
          />
          {' '}sur 0
        </span>
        <span>0 éléments</span>
      </div>
    </div>
  );
}

export default CotisationsEtablissement;
