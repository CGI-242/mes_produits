import React, { useState } from 'react';
import Icon from '../../dashboard/Icon';
import '../Paie.css';

function ActualitesConventionnelles() {
  const [filterIdcc, setFilterIdcc] = useState('');
  const [filterTheme, setFilterTheme] = useState('');

  return (
    <div style={{ padding: 24 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 20 }}>
        <h2 style={{ fontSize: 18, fontWeight: 600, margin: 0 }}>Actualit\u00e9s conventionnelles</h2>
        <Icon name="info" size="sm" style={{ cursor: 'pointer' }} />
      </div>

      <div style={{ display: 'flex', gap: 12, marginBottom: 16 }}>
        <select value={filterIdcc} onChange={e => setFilterIdcc(e.target.value)} style={{ fontSize: 13, padding: '6px 10px', borderRadius: 4, border: '1px solid #d1d5db' }}>
          <option value="">IdCC : Tous</option>
        </select>
        <select value={filterTheme} onChange={e => setFilterTheme(e.target.value)} style={{ fontSize: 13, padding: '6px 10px', borderRadius: 4, border: '1px solid #d1d5db' }}>
          <option value="">Th\u00e8me : Tous</option>
        </select>
      </div>

      <table className="wizard-table" style={{ width: '100%' }}>
        <thead>
          <tr>
            <th>Date</th>
            <th>IdCC</th>
            <th>Description</th>
            <th>Accord</th>
            <th>Th\u00e8me</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td colSpan={5} style={{ textAlign: 'center', padding: 40, color: '#999', fontSize: 13 }}>
              Aucune donn\u00e9e
            </td>
          </tr>
        </tbody>
      </table>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 12, fontSize: 12, color: '#64748b' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <span>Voir</span>
          <select style={{ fontSize: 12, padding: '2px 6px' }}><option>25</option></select>
          <span>\u00e9l\u00e9ments</span>
        </div>
        <span>Page 0 sur 0 \u2014 0 \u00e9l\u00e9ments</span>
      </div>
    </div>
  );
}

export default ActualitesConventionnelles;
