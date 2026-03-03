import React, { useState } from 'react';
import Icon from '../../dashboard/Icon';

const MOIS = ['Janvier','Février','Mars','Avril','Mai','Juin','Juillet','Août','Septembre','Octobre','Novembre','Décembre'];

export default function EcrituresPaieCompta() {
  const [searchMois, setSearchMois] = useState('');
  const [comptaType, setComptaType] = useState('motua_xml');
  const [pageSize, setPageSize] = useState(25);

  const filteredMois = MOIS.filter(m => m.toLowerCase().includes(searchMois.toLowerCase()));

  const headerStyle = {
    background: '#1a3c34',
    color: '#fff',
    padding: '10px 12px',
    fontSize: 13,
    fontWeight: 600,
    textAlign: 'center'
  };

  const cellStyle = {
    padding: '10px 12px',
    fontSize: 13,
    borderBottom: '1px solid #e2e5ea',
    textAlign: 'center'
  };

  return (
    <div style={{ padding: 24 }}>
      <h2 style={{ fontSize: 20, fontWeight: 700, margin: '0 0 24px' }}>Écritures de paie</h2>

      {/* En-tête : Comptabilité + Exercice */}
      <div style={{ display: 'flex', gap: 32, marginBottom: 24 }}>
        <div>
          <label style={{ display: 'block', fontSize: 13, fontWeight: 600, color: '#374151', marginBottom: 6 }}>
            Comptabilité utilisée
          </label>
          <select
            value={comptaType}
            onChange={e => setComptaType(e.target.value)}
            style={{
              width: 200,
              padding: '6px 10px',
              fontSize: 13,
              border: '1px solid #d1d5db',
              borderRadius: 4,
              background: '#fff'
            }}
          >
            <option value="motua_xml">Motua+ (.xml)</option>
          </select>
        </div>
        <div>
          <label style={{ display: 'block', fontSize: 13, fontWeight: 600, color: '#374151', marginBottom: 6 }}>
            Exercice
          </label>
          <input
            type="text"
            value="2026"
            readOnly
            style={{
              width: 120,
              padding: '6px 10px',
              fontSize: 13,
              border: '1px solid #d1d5db',
              borderRadius: 4,
              background: '#f3f4f6',
              color: '#374151'
            }}
          />
        </div>
      </div>

      {/* Table */}
      <table style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead>
          <tr>
            <th style={{ ...headerStyle, textAlign: 'left' }}>Mois</th>
            <th style={headerStyle}>Fichier d'écritures</th>
            <th style={headerStyle}>Journal de paie</th>
            <th style={headerStyle}>Tout regénérer</th>
          </tr>
          <tr>
            <th style={{ background: '#f9fafb', padding: '6px 12px', textAlign: 'left', borderBottom: '1px solid #e2e5ea' }}>
              <div style={{ position: 'relative', display: 'inline-block', width: '100%' }}>
                <Icon name="search" style={{ position: 'absolute', left: 8, top: '50%', transform: 'translateY(-50%)', fontSize: 13, color: '#9ca3af', pointerEvents: 'none' }} />
                <input
                  type="text"
                  value={searchMois}
                  onChange={e => setSearchMois(e.target.value)}
                  placeholder="Rechercher..."
                  style={{
                    width: '100%',
                    padding: '5px 10px 5px 28px',
                    fontSize: 12,
                    border: '1px solid #d1d5db',
                    borderRadius: 4,
                    boxSizing: 'border-box'
                  }}
                />
              </div>
            </th>
            <th style={{ background: '#f9fafb', borderBottom: '1px solid #e2e5ea' }} />
            <th style={{ background: '#f9fafb', borderBottom: '1px solid #e2e5ea' }} />
            <th style={{ background: '#f9fafb', borderBottom: '1px solid #e2e5ea' }} />
          </tr>
        </thead>
        <tbody>
          {filteredMois.map((mois, idx) => (
            <tr key={mois} style={{ background: idx % 2 === 0 ? '#fff' : '#f9fafb' }}>
              <td style={{ ...cellStyle, textAlign: 'left' }}>{mois}</td>
              <td style={cellStyle}>
                {mois === 'Janvier' && (
                  <Icon
                    name="download"
                    style={{ color: '#00815d', fontSize: 16, cursor: 'pointer' }}
                    title="Télécharger le fichier d'écritures"
                  />
                )}
              </td>
              <td style={cellStyle}>
                {mois === 'Janvier' && (
                  <span style={{ display: 'inline-flex', gap: 12 }}>
                    <Icon
                      name="picture_as_pdf"
                      style={{ color: '#00815d', fontSize: 16, cursor: 'pointer' }}
                      title="Journal de paie PDF"
                    />
                    <Icon
                      name="grid_on"
                      style={{ color: '#00815d', fontSize: 16, cursor: 'pointer' }}
                      title="Journal de paie XLS"
                    />
                  </span>
                )}
              </td>
              <td style={cellStyle} />
            </tr>
          ))}
        </tbody>
      </table>

      {/* Pagination */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '12px 0',
        fontSize: 13,
        color: '#6b7280'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          <span>Voir</span>
          <select
            value={pageSize}
            onChange={e => setPageSize(Number(e.target.value))}
            style={{
              padding: '4px 8px',
              fontSize: 13,
              border: '1px solid #d1d5db',
              borderRadius: 4
            }}
          >
            <option value={10}>10</option>
            <option value={25}>25</option>
            <option value={50}>50</option>
          </select>
          <span>éléments</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          <span>Page</span>
          <input
            type="text"
            value="1"
            readOnly
            style={{
              width: 32,
              textAlign: 'center',
              padding: '4px 6px',
              fontSize: 13,
              border: '1px solid #d1d5db',
              borderRadius: 4
            }}
          />
          <span>sur 1</span>
        </div>
        <div>
          {filteredMois.length} éléments
        </div>
      </div>
    </div>
  );
}
