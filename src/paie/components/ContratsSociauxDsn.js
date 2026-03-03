import React, { useState } from 'react';
import Icon from '../../dashboard/Icon';

function ContratsSociauxDsn() {
  const [filters, setFilters] = useState({
    reference: '', designation: '', organisme: '', codePopulation: ''
  });
  const [pageSize, setPageSize] = useState(25);
  const [showActions, setShowActions] = useState(false);

  const updateFilter = (key, value) => setFilters(prev => ({ ...prev, [key]: value }));

  const thStyle = {
    padding: '10px 12px', fontSize: 13, fontWeight: 600, color: '#fff',
    background: '#1a3c34', textAlign: 'left', whiteSpace: 'nowrap'
  };
  const filterCellStyle = { padding: '6px 8px', background: '#f1f5f0' };
  const searchInputStyle = {
    width: '100%', padding: '5px 28px 5px 8px', fontSize: 12, border: '1px solid #d1d5db',
    borderRadius: 3, background: '#fff'
  };

  return (
    <div style={{ padding: 24 }}>
      {/* Title */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
        <h2 style={{ fontSize: 20, fontWeight: 700, margin: 0 }}>Contrats sociaux</h2>
        <Icon name="info" size="sm" style={{ cursor: 'pointer', color: '#00815d' }} />
      </div>

      <hr style={{ border: 'none', borderTop: '1px solid #e2e5ea', margin: '16px 0' }} />

      {/* Info banner */}
      <div style={{
        display: 'flex', gap: 12, padding: '14px 16px', marginBottom: 20,
        background: '#f0fdf4', borderLeft: '4px solid #00815d', borderRadius: 4
      }}>
        <Icon name="info" size="sm" style={{ color: '#00815d', flexShrink: 0, marginTop: 2 }} />
        <div style={{ fontSize: 13, color: '#374151', lineHeight: 1.5 }}>
          Munissez-vous de la fiche de paramétrage DSN fournie par votre organisme (prévoyance, mutuelle et assurance) afin de compléter les champs requis dans l'onglet Informations. Vous pouvez mettre à jour ou créer vos contrats sociaux via le bouton <strong>Actions\Importer</strong>.
          <br />
          Pour cela, vous devez télécharger la fiche de paramétrage au format .xml sur le tableau de bord de votre compte Net-Entreprises.{' '}
          <a href="#" style={{ color: '#00815d', fontWeight: 500 }}>Plus d'informations...</a>
        </div>
      </div>

      {/* Buttons */}
      <div style={{ display: 'flex', justifyContent: 'flex-end', alignItems: 'center', gap: 12, marginBottom: 16 }}>
        <button style={{
          display: 'flex', alignItems: 'center', gap: 8,
          padding: '10px 24px', fontSize: 14, fontWeight: 600,
          color: '#fff', background: '#00815d', border: 'none',
          borderRadius: 20, cursor: 'pointer'
        }}>
          + Ajouter un contrat social
        </button>
        <div style={{ position: 'relative' }}>
          <button
            onClick={() => setShowActions(!showActions)}
            style={{
              display: 'flex', alignItems: 'center', gap: 6,
              padding: '8px 16px', fontSize: 13, fontWeight: 500,
              color: '#1a3c34', background: '#fff', border: '1px solid #1a3c34',
              borderRadius: 20, cursor: 'pointer'
            }}
          >
            Actions <Icon name="chevron-down" size="sm" />
          </button>
        </div>
      </div>

      {/* Table */}
      <div style={{ overflowX: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr>
              <th style={thStyle}>Référence contrat</th>
              <th style={thStyle}>Désignation</th>
              <th style={thStyle}>Organisme</th>
              <th style={thStyle}>Code population</th>
              <th style={thStyle}>Début de validité</th>
              <th style={thStyle}>Fin de validité</th>
              <th style={thStyle}>Nb Rubriques</th>
              <th style={thStyle}>Nb Salariés</th>
              <th style={{ ...thStyle, width: 40 }}></th>
            </tr>
            <tr>
              {['reference', 'designation', 'organisme', 'codePopulation'].map(key => (
                <td key={key} style={filterCellStyle}>
                  <div style={{ position: 'relative' }}>
                    <input type="text" value={filters[key]} onChange={e => updateFilter(key, e.target.value)} style={searchInputStyle} />
                    <Icon name="search" size="sm" style={{
                      position: 'absolute', right: 8, top: '50%', transform: 'translateY(-50%)',
                      color: '#94a3b8', pointerEvents: 'none'
                    }} />
                  </div>
                </td>
              ))}
              <td style={filterCellStyle}></td>
              <td style={filterCellStyle}></td>
              <td style={filterCellStyle}></td>
              <td style={filterCellStyle}></td>
              <td style={filterCellStyle}></td>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td colSpan={9} style={{ textAlign: 'center', padding: 20, fontSize: 13, color: '#6b7280' }}>
                Aucune donnée
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div style={{
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        padding: '10px 0', fontSize: 13, color: '#374151'
      }}>
        <span>
          Voir{' '}
          <select value={pageSize} onChange={e => setPageSize(Number(e.target.value))}
            style={{ padding: '2px 4px', fontSize: 13, borderRadius: 3, border: '1px solid #d1d5db' }}>
            <option value={25}>25</option>
            <option value={50}>50</option>
          </select>
          {' '}éléments
        </span>
        <span>
          Page{' '}
          <input type="text" value="0" readOnly style={{ width: 30, textAlign: 'center', padding: '2px 4px', fontSize: 13, border: '1px solid #d1d5db', borderRadius: 3 }} />
          {' '}sur 0
        </span>
        <span>0 éléments</span>
      </div>
    </div>
  );
}

export default ContratsSociauxDsn;
