import React from 'react';
import Icon from '../../dashboard/Icon';

function BeneficiairesHonoraires() {
  const thStyle = {
    padding: '10px 12px', fontSize: 13, fontWeight: 600, color: '#fff',
    background: '#1a3c34', textAlign: 'left'
  };

  return (
    <div style={{ padding: 24 }}>
      <h2 style={{ fontSize: 20, fontWeight: 700, margin: '0 0 4px' }}>Bénéficiaires des honoraires</h2>
      <hr style={{ border: 'none', borderTop: '1px solid #e2e5ea', margin: '16px 0' }} />

      {/* Buttons */}
      <div style={{ display: 'flex', justifyContent: 'flex-end', alignItems: 'center', gap: 12, marginBottom: 16 }}>
        <Icon name="info" size="sm" style={{ cursor: 'pointer', color: '#00815d' }} />
        <button style={{
          display: 'flex', alignItems: 'center', gap: 8,
          padding: '10px 24px', fontSize: 14, fontWeight: 600,
          color: '#fff', background: '#00815d', border: 'none',
          borderRadius: 20, cursor: 'pointer'
        }}>
          Ajouter un bénéficiaire +
        </button>
      </div>

      {/* Table */}
      <table style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead>
          <tr>
            <th style={thStyle}>Nom</th>
            <th style={thStyle}>SIRET</th>
            <th style={{ ...thStyle, width: 120 }}></th>
            <th style={{ ...thStyle, width: 60 }}></th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td colSpan={4} style={{ padding: '16px 12px', fontSize: 13, color: '#6b7280' }}>
              Aucune donnée
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}

export default BeneficiairesHonoraires;
