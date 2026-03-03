import React, { useState } from 'react';
import Icon from '../../dashboard/Icon';

function HonorairesDsn() {
  const [dateDu, setDateDu] = useState('2026-01-01');
  const [dateAu, setDateAu] = useState('2026-12-31');

  const thStyle = {
    padding: '10px 12px', fontSize: 13, fontWeight: 600, color: '#fff',
    background: '#1a3c34', textAlign: 'left'
  };

  return (
    <div style={{ padding: 24 }}>
      <h2 style={{ fontSize: 20, fontWeight: 700, margin: '0 0 4px' }}>Honoraires</h2>
      <hr style={{ border: 'none', borderTop: '1px solid #e2e5ea', margin: '16px 0' }} />

      {/* Date filter + button */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13 }}>
          <span>du</span>
          <input type="date" value={dateDu} onChange={e => setDateDu(e.target.value)}
            style={{ padding: '5px 8px', fontSize: 13, border: '1px solid #d1d5db', borderRadius: 3 }}
          />
          <span>au</span>
          <input type="date" value={dateAu} onChange={e => setDateAu(e.target.value)}
            style={{ padding: '5px 8px', fontSize: 13, border: '1px solid #d1d5db', borderRadius: 3 }}
          />
          <button style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 4 }}>
            <Icon name="search" size="sm" style={{ color: '#00815d' }} />
          </button>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <Icon name="info" size="sm" style={{ cursor: 'pointer', color: '#00815d' }} />
          <button style={{
            display: 'flex', alignItems: 'center', gap: 8,
            padding: '10px 24px', fontSize: 14, fontWeight: 600,
            color: '#fff', background: '#00815d', border: 'none',
            borderRadius: 20, cursor: 'pointer'
          }}>
            Ajouter un honoraire +
          </button>
        </div>
      </div>

      {/* Table */}
      <table style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead>
          <tr>
            <th style={thStyle}>Bénéficiaire</th>
            <th style={thStyle}>Date</th>
            <th style={thStyle}>Etablissement</th>
            <th style={{ ...thStyle, width: 100 }}></th>
            <th style={{ ...thStyle, textAlign: 'right' }}>Honoraires</th>
            <th style={{ ...thStyle, textAlign: 'right' }}>Avantages</th>
            <th style={{ ...thStyle, textAlign: 'right' }}>Indemnités</th>
            <th style={{ ...thStyle, width: 40 }}></th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td colSpan={8} style={{ padding: '16px 12px', fontSize: 13, color: '#6b7280' }}>
              Aucune donnée
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}

export default HonorairesDsn;
