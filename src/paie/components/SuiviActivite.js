import React from 'react';
import Icon from '../../dashboard/Icon';

const MOIS = ['Mars', 'Avr.', 'Mai', 'Juin', 'Juil.', 'Août', 'Sept.', 'Oct.', 'Nov.', 'Déc.', 'Janv.', 'Févr.'];

const INDICATEURS = [
  { label: 'Nb de salariés entrés', values: [0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0] },
  { label: 'Nb de salariés sortis', values: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0] },
  { label: 'Nb de bulletins du contrat', values: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0] },
  { label: 'Nb de bulletins du contrat précédent', values: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0] },
];

export default function SuiviActivite() {
  return (
    <div style={{ padding: 24, fontFamily: "'Segoe UI', Roboto, sans-serif" }}>
      {/* Titre */}
      <h2 style={{ fontSize: 20, fontWeight: 700, margin: '0 0 12px', color: '#1a3c34' }}>
        Tableau de bord
      </h2>

      {/* Texte descriptif */}
      <p style={{ fontSize: 13, color: '#374151', margin: '0 0 24px', lineHeight: 1.5 }}>
        Ci-dessous, les principaux indicateurs de l'activité de votre contrat en cours du 01/03/2025 au 01/02/2026 ainsi que la production des bulletins du contrat précédent.
      </p>

      {/* Table des indicateurs */}
      <div style={{ overflowX: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr>
              <th
                style={{
                  background: '#1a3c34',
                  color: '#fff',
                  padding: '10px 12px',
                  fontSize: 13,
                  fontWeight: 600,
                  textAlign: 'left',
                  width: 350,
                }}
              >
                Indicateurs / Périodes
              </th>
              {MOIS.map((m) => (
                <th
                  key={m}
                  style={{
                    background: '#1a3c34',
                    color: '#fff',
                    padding: '10px 12px',
                    fontSize: 13,
                    fontWeight: 600,
                    textAlign: 'center',
                  }}
                >
                  {m}
                </th>
              ))}
              <th
                style={{
                  background: '#1a3c34',
                  color: '#fff',
                  padding: '10px 12px',
                  fontSize: 13,
                  fontWeight: 600,
                  textAlign: 'center',
                }}
              >
                Total
              </th>
            </tr>
          </thead>
          <tbody>
            {INDICATEURS.map((ind, rowIdx) => {
              const total = ind.values.reduce((acc, v) => acc + v, 0);
              return (
                <tr
                  key={ind.label}
                  style={{
                    background: rowIdx % 2 === 0 ? '#f9fafb' : '#fff',
                  }}
                >
                  <td
                    style={{
                      padding: '10px 12px',
                      fontSize: 13,
                      textAlign: 'left',
                      fontWeight: 500,
                      borderBottom: '1px solid #e2e5ea',
                    }}
                  >
                    {ind.label}
                  </td>
                  {ind.values.map((val, colIdx) => (
                    <td
                      key={colIdx}
                      style={{
                        padding: '10px 12px',
                        fontSize: 13,
                        textAlign: 'center',
                        borderBottom: '1px solid #e2e5ea',
                        color: val > 0 ? '#00815d' : undefined,
                        fontWeight: val > 0 ? 600 : undefined,
                      }}
                    >
                      {val}
                    </td>
                  ))}
                  <td
                    style={{
                      padding: '10px 12px',
                      fontSize: 13,
                      textAlign: 'center',
                      borderBottom: '1px solid #e2e5ea',
                      color: total > 0 ? '#00815d' : undefined,
                      fontWeight: total > 0 ? 600 : undefined,
                    }}
                  >
                    {total}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
