import React, { useState } from 'react';
import Icon from '../../dashboard/Icon';

function SuiviDsnEnvoyees() {
  const [dateDebut, setDateDebut] = useState('2026-01-01T00:00');
  const [dateFin, setDateFin] = useState('2026-02-18T23:59');

  const [statuts, setStatuts] = useState({
    enCours: true,
    rejetees: true,
    acceptees: true,
  });

  const [types, setTypes] = useState({
    dsnMensuelle: true,
    sadv: true,
    arretTravail: true,
    finContrat: true,
  });

  const toggleStatut = (key) => {
    setStatuts(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const toggleType = (key) => {
    setTypes(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const checkboxStyle = { accentColor: '#00815d', cursor: 'pointer' };
  const labelStyle = { fontSize: 13, color: '#1e293b', cursor: 'pointer', userSelect: 'none' };

  return (
    <div style={{ padding: 24 }}>
      {/* Title */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 20 }}>
        <h2 style={{ fontSize: 18, fontWeight: 600, margin: 0 }}>Suivi des DSN envoyées</h2>
        <Icon name="info" color="green" size="sm" style={{ cursor: 'pointer' }} />
      </div>

      {/* Date filters */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 20 }}>
        <input
          type="datetime-local"
          value={dateDebut}
          onChange={e => setDateDebut(e.target.value)}
          style={{
            fontSize: 13,
            padding: '6px 10px',
            borderRadius: 4,
            border: '1px solid #d1d5db',
          }}
        />
        <input
          type="datetime-local"
          value={dateFin}
          onChange={e => setDateFin(e.target.value)}
          style={{
            fontSize: 13,
            padding: '6px 10px',
            borderRadius: 4,
            border: '1px solid #d1d5db',
          }}
        />
      </div>

      {/* Checkbox row 1 - Statuts */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 20, marginBottom: 16 }}>
        <label style={{ display: 'flex', alignItems: 'center', gap: 6, ...labelStyle }}>
          <input
            type="checkbox"
            checked={statuts.enCours}
            onChange={() => toggleStatut('enCours')}
            style={checkboxStyle}
          />
          En cours
        </label>
        <label style={{ display: 'flex', alignItems: 'center', gap: 6, ...labelStyle }}>
          <input
            type="checkbox"
            checked={statuts.rejetees}
            onChange={() => toggleStatut('rejetees')}
            style={checkboxStyle}
          />
          Rejetées
        </label>
        <label style={{ display: 'flex', alignItems: 'center', gap: 6, ...labelStyle }}>
          <input
            type="checkbox"
            checked={statuts.acceptees}
            onChange={() => toggleStatut('acceptees')}
            style={checkboxStyle}
          />
          Acceptées
        </label>
      </div>

      {/* Checkbox row 2 - Types */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 20, marginBottom: 24 }}>
        <label style={{ display: 'flex', alignItems: 'center', gap: 6, ...labelStyle }}>
          <input
            type="checkbox"
            checked={types.dsnMensuelle}
            onChange={() => toggleType('dsnMensuelle')}
            style={checkboxStyle}
          />
          DSN mensuelle
        </label>
        <label style={{ display: 'flex', alignItems: 'center', gap: 6, ...labelStyle }}>
          <input
            type="checkbox"
            checked={types.sadv}
            onChange={() => toggleType('sadv')}
            style={checkboxStyle}
          />
          SADV
        </label>
        <label style={{ display: 'flex', alignItems: 'center', gap: 6, ...labelStyle }}>
          <input
            type="checkbox"
            checked={types.arretTravail}
            onChange={() => toggleType('arretTravail')}
            style={checkboxStyle}
          />
          Arrêt de travail / Reprise
        </label>
        <label style={{ display: 'flex', alignItems: 'center', gap: 6, ...labelStyle }}>
          <input
            type="checkbox"
            checked={types.finContrat}
            onChange={() => toggleType('finContrat')}
            style={checkboxStyle}
          />
          Fin de contrat
        </label>
      </div>

      {/* Button */}
      <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
        <button
          style={{
            padding: '8px 20px',
            fontSize: 13,
            fontWeight: 500,
            color: '#fff',
            background: '#00815d',
            border: 'none',
            borderRadius: 4,
            cursor: 'pointer',
          }}
        >
          Afficher les déclarations
        </button>
      </div>
    </div>
  );
}

export default SuiviDsnEnvoyees;
