import React, { useState } from 'react';
import Icon from '../../dashboard/Icon';

function VersementsOrganisme() {
  const [dateDebut, setDateDebut] = useState('2026-01-01');
  const [dateFin, setDateFin] = useState('2026-01-31');
  const [typeVersements, setTypeVersements] = useState('tous');
  const [options, setOptions] = useState({
    totalParBanque: true,
    montantsZero: true,
    organismeParPage: false
  });

  const toggleOption = (key) => {
    setOptions(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const labelRowStyle = {
    display: 'flex', alignItems: 'center', marginBottom: 16, fontSize: 13
  };
  const labelStyle = { width: 180, fontWeight: 500, color: '#374151' };
  const checkboxStyle = { accentColor: '#00815d', cursor: 'pointer', marginRight: 6 };

  return (
    <div style={{ padding: 24 }}>
      {/* Title */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
        <h2 style={{ fontSize: 20, fontWeight: 700, margin: 0 }}>Etat des versements par organisme</h2>
        <Icon name="info" size="sm" style={{ cursor: 'pointer', color: '#00815d' }} />
      </div>

      <hr style={{ border: 'none', borderTop: '1px solid #e2e5ea', margin: '16px 0' }} />

      {/* Warning banner */}
      <div style={{
        display: 'flex', alignItems: 'center', gap: 12,
        padding: '12px 16px', marginBottom: 24,
        background: '#fef2f2', borderLeft: '4px solid #ef4444',
        borderRadius: 4, fontSize: 13, color: '#374151'
      }}>
        Aucun versement sur la période sélectionnée, veuillez créer votre DSN pour afficher l'état de versements.
      </div>

      {/* Form */}
      <div style={{ maxWidth: 800 }}>
        {/* Période */}
        <div style={labelRowStyle}>
          <span style={labelStyle}>Période</span>
          <span style={{ marginRight: 8 }}>De</span>
          <input type="date" value={dateDebut} onChange={e => setDateDebut(e.target.value)}
            style={{ padding: '5px 8px', fontSize: 13, border: '1px solid #d1d5db', borderRadius: 3, marginRight: 16 }}
          />
          <span style={{ marginRight: 8 }}>A</span>
          <input type="date" value={dateFin} onChange={e => setDateFin(e.target.value)}
            style={{ padding: '5px 8px', fontSize: 13, border: '1px solid #d1d5db', borderRadius: 3 }}
          />
        </div>

        {/* Type de versements */}
        <div style={labelRowStyle}>
          <span style={labelStyle}>Type de versements</span>
          <select value={typeVersements} onChange={e => setTypeVersements(e.target.value)}
            style={{ padding: '5px 8px', fontSize: 13, border: '1px solid #d1d5db', borderRadius: 3, minWidth: 140 }}
          >
            <option value="tous">Tous</option>
          </select>
        </div>

        {/* Checkboxes */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginTop: 8 }}>
          <label style={{ display: 'flex', alignItems: 'center', fontSize: 13, cursor: 'pointer' }}>
            <input type="checkbox" checked={options.totalParBanque} onChange={() => toggleOption('totalParBanque')} style={checkboxStyle} />
            Afficher le total par banque
          </label>
          <label style={{ display: 'flex', alignItems: 'center', fontSize: 13, cursor: 'pointer' }}>
            <input type="checkbox" checked={options.montantsZero} onChange={() => toggleOption('montantsZero')} style={checkboxStyle} />
            Afficher les montants de versement à 0
          </label>
          <label style={{ display: 'flex', alignItems: 'center', fontSize: 13, cursor: 'pointer' }}>
            <input type="checkbox" checked={options.organismeParPage} onChange={() => toggleOption('organismeParPage')} style={checkboxStyle} />
            Afficher un organisme par page
          </label>
        </div>
      </div>

      {/* Buttons */}
      <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 12, marginTop: 40 }}>
        <button style={{
          padding: '10px 24px', fontSize: 13, fontWeight: 500,
          color: '#9ca3af', background: '#f3f4f6', border: '1px solid #d1d5db',
          borderRadius: 20, cursor: 'not-allowed'
        }} disabled>
          Afficher l'état des versements par organisme
        </button>
        <button style={{
          padding: '10px 24px', fontSize: 13, fontWeight: 500,
          color: '#00815d', background: '#fff', border: '1px solid #00815d',
          borderRadius: 20, cursor: 'pointer'
        }}>
          Export au format Excel
        </button>
      </div>
    </div>
  );
}

export default VersementsOrganisme;
