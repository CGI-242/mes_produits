import React, { useState } from 'react';
import Icon from '../../dashboard/Icon';

function PreparationVersements() {
  const [dateDebut, setDateDebut] = useState('2026-01-01');
  const [dateFin, setDateFin] = useState('2026-01-31');
  const [typeVersements, setTypeVersements] = useState('tous');
  const [periodicite, setPeriodicite] = useState({
    mensuelle: true, semestrielle: true, trimestrielle: true, annuelle: true
  });
  const [trierPar, setTrierPar] = useState('etablissement');

  const togglePeriodicite = (key) => {
    setPeriodicite(prev => ({ ...prev, [key]: !prev[key] }));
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
        <h2 style={{ fontSize: 20, fontWeight: 700, margin: 0 }}>Etat préparatoire des versements</h2>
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

        {/* Périodicité */}
        <div style={{ ...labelRowStyle, alignItems: 'flex-start' }}>
          <span style={labelStyle}>Périodicité</span>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px 40px' }}>
            <label style={{ display: 'flex', alignItems: 'center', fontSize: 13, cursor: 'pointer' }}>
              <input type="checkbox" checked={periodicite.mensuelle} onChange={() => togglePeriodicite('mensuelle')} style={checkboxStyle} />
              Mensuelle
            </label>
            <label style={{ display: 'flex', alignItems: 'center', fontSize: 13, cursor: 'pointer' }}>
              <input type="checkbox" checked={periodicite.semestrielle} onChange={() => togglePeriodicite('semestrielle')} style={checkboxStyle} />
              Semestrielle
            </label>
            <label style={{ display: 'flex', alignItems: 'center', fontSize: 13, cursor: 'pointer' }}>
              <input type="checkbox" checked={periodicite.trimestrielle} onChange={() => togglePeriodicite('trimestrielle')} style={checkboxStyle} />
              Trimestrielle
            </label>
            <label style={{ display: 'flex', alignItems: 'center', fontSize: 13, cursor: 'pointer' }}>
              <input type="checkbox" checked={periodicite.annuelle} onChange={() => togglePeriodicite('annuelle')} style={checkboxStyle} />
              Annuelle
            </label>
          </div>
        </div>

        {/* Trier par */}
        <div style={labelRowStyle}>
          <span style={labelStyle}>Trier par</span>
          <select value={trierPar} onChange={e => setTrierPar(e.target.value)}
            style={{ padding: '5px 8px', fontSize: 13, border: '1px solid #d1d5db', borderRadius: 3, minWidth: 140 }}
          >
            <option value="etablissement">Etablissement</option>
          </select>
        </div>
      </div>

      {/* Button - disabled style */}
      <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: 40 }}>
        <button style={{
          padding: '10px 24px', fontSize: 13, fontWeight: 500,
          color: '#9ca3af', background: '#f3f4f6', border: '1px solid #d1d5db',
          borderRadius: 20, cursor: 'not-allowed'
        }} disabled>
          Afficher l'état préparatoire des versements
        </button>
      </div>
    </div>
  );
}

export default PreparationVersements;
