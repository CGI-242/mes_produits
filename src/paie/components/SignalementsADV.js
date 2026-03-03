import React, { useState } from 'react';
import Icon from '../../dashboard/Icon';

function SignalementsADV() {
  const [filters, setFilters] = useState({
    code: '', nom: '', date: '', natureAmorcage: '', type: '', statut: ''
  });
  const [pageSize, setPageSize] = useState(25);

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
        <h2 style={{ fontSize: 20, fontWeight: 700, margin: 0 }}>Signalements d'Amorçage Données Variables (SADV)</h2>
        <Icon name="info" size="sm" style={{ cursor: 'pointer', color: '#00815d' }} />
      </div>

      <hr style={{ border: 'none', borderTop: '1px solid #e2e5ea', margin: '16px 0' }} />

      {/* Table */}
      <div style={{ overflowX: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr>
              <th style={thStyle}>Code</th>
              <th style={thStyle}>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                  Nom <span style={{ fontSize: 11 }}>{'\u2191'}</span>
                </span>
              </th>
              <th style={thStyle}>Date</th>
              <th style={thStyle}>Nature d'amorçage</th>
              <th style={thStyle}>Type</th>
              <th style={thStyle}>Statut</th>
              <th style={{ ...thStyle, width: 40 }}></th>
            </tr>
            <tr>
              <td style={filterCellStyle}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                  <input type="text" value={filters.code} onChange={e => updateFilter('code', e.target.value)} style={inputStyle} />
                  <Icon name="filter" size="sm" style={{ color: '#64748b', flexShrink: 0 }} />
                </div>
              </td>
              <td style={filterCellStyle}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                  <input type="text" value={filters.nom} onChange={e => updateFilter('nom', e.target.value)} style={inputStyle} />
                  <Icon name="filter" size="sm" style={{ color: '#64748b', flexShrink: 0 }} />
                </div>
              </td>
              <td style={filterCellStyle}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                  <input type="date" value={filters.date} onChange={e => updateFilter('date', e.target.value)} style={{ ...inputStyle, width: 130 }} placeholder="jj/mm/aaaa" />
                  <Icon name="filter" size="sm" style={{ color: '#64748b', flexShrink: 0 }} />
                </div>
              </td>
              <td style={filterCellStyle}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                  <input type="text" value={filters.natureAmorcage} onChange={e => updateFilter('natureAmorcage', e.target.value)} style={inputStyle} />
                  <Icon name="filter" size="sm" style={{ color: '#64748b', flexShrink: 0 }} />
                </div>
              </td>
              <td style={filterCellStyle}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                  <input type="text" value={filters.type} onChange={e => updateFilter('type', e.target.value)} style={inputStyle} />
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
            </tr>
          </thead>
          <tbody>
            <tr>
              <td colSpan={7} style={{ textAlign: 'center', padding: 20, fontSize: 13, color: '#6b7280' }}>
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

export default SignalementsADV;
