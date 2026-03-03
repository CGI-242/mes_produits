import React, { useState } from 'react';
import Icon from '../../dashboard/Icon';

const MOIS_COURTS = ['Janv.', 'Févr.', 'Mars', 'Avr.', 'Mai', 'Juin', 'Juil.', 'Août', 'Sept.', 'Oct.', 'Nov.', 'Déc.'];

function ConsultationBulletins({ salaries = [] }) {
  const [selectedSalarie, setSelectedSalarie] = useState(salaries.length > 0 ? '0' : '');

  const salarie = salaries[parseInt(selectedSalarie)] || null;

  return (
    <div style={{ padding: 24 }}>
      <h2 style={{ fontSize: 18, fontWeight: 600, marginBottom: 16 }}>Bulletins précédents</h2>

      <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 20 }}>
        <label style={{ fontSize: 13, fontWeight: 500 }}>Salarié :</label>
        <select
          value={selectedSalarie}
          onChange={e => setSelectedSalarie(e.target.value)}
          style={{ fontSize: 13, padding: '6px 10px', borderRadius: 4, border: '1px solid #d1d5db', minWidth: 250 }}
        >
          <option value="">Sélectionnez...</option>
          {salaries.map((s, i) => (
            <option key={i} value={String(i)}>
              {String(i + 1).padStart(4, '0')} - {s.nom} {s.prenom}
            </option>
          ))}
        </select>
        <span style={{ fontSize: 12, color: '#64748b' }}>Filtre : Aucun</span>
      </div>

      {salarie && (
        <div style={{ overflowX: 'auto' }}>
          <table className="wizard-table" style={{ width: '100%' }}>
            <thead>
              <tr>
                <th style={{ width: 60 }}>Année</th>
                {MOIS_COURTS.map(m => (
                  <th key={m} style={{ textAlign: 'center', fontSize: 12 }}>{m}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              <tr>
                <td style={{ fontWeight: 600, fontSize: 13 }}>2026</td>
                {MOIS_COURTS.map((m, i) => (
                  <td key={m} style={{ textAlign: 'center', background: '#dcfce7', padding: 8 }}>
                    <div style={{ width: 24, height: 24, borderRadius: 4, background: '#bbf7d0', margin: '0 auto' }} />
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
      )}

      {!salarie && (
        <p style={{ textAlign: 'center', color: '#999', fontSize: 13, marginTop: 40 }}>
          Sélectionnez un salarié pour consulter ses bulletins.
        </p>
      )}
    </div>
  );
}

export default ConsultationBulletins;
