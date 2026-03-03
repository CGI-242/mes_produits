import React from 'react';
import Icon from '../../dashboard/Icon';

function ChangementPeriode() {
  return (
    <div style={{ padding: 24 }}>
      {/* Breadcrumb */}
      <div style={{ fontSize: 12, color: '#6b7280', marginBottom: 12 }}>
        Bulletins / Changer de période
      </div>

      {/* Title */}
      <h2 style={{ fontSize: 18, fontWeight: 600, marginBottom: 20 }}>Changement de période</h2>

      {/* Error banner */}
      <div style={{
        background: '#fef2f2',
        borderLeft: '4px solid #ef4444',
        padding: '16px 20px',
        borderRadius: 4,
        marginBottom: 0,
      }}>
        <p style={{ fontSize: 14, fontWeight: 700, margin: '0 0 8px', color: '#1e293b' }}>
          Vous ne pouvez pas changer de période car vous avez :
        </p>
        <p style={{ fontSize: 14, margin: '0 0 4px', color: '#1e293b' }}>- des établissements incomplets</p>
        <p style={{ fontSize: 14, margin: 0, color: '#1e293b' }}>- des salariés incomplets</p>
      </div>

      {/* Instructions */}
      <div style={{ marginTop: 20 }}>
        <p style={{ fontSize: 14, margin: '0 0 8px', color: '#1e293b' }}>
          Veuillez compléter les établissements incomplets :{' '}
          <a href="#" style={{ color: '#00815d', textDecoration: 'none', fontWeight: 500 }}>
            liste des établissements
          </a>
        </p>
        <p style={{ fontSize: 14, margin: 0, color: '#1e293b' }}>
          Veuillez compléter les salariés incomplets :{' '}
          <a href="#" style={{ color: '#00815d', textDecoration: 'none', fontWeight: 500 }}>
            liste des salariés
          </a>
        </p>
      </div>

      {/* Button bottom-right */}
      <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: 32 }}>
        <button
          style={{
            padding: '8px 20px',
            fontSize: 13,
            fontWeight: 500,
            color: '#00815d',
            background: '#fff',
            border: '1px solid #00815d',
            borderRadius: 4,
            cursor: 'pointer',
          }}
        >
          Retour
        </button>
      </div>
    </div>
  );
}

export default ChangementPeriode;
