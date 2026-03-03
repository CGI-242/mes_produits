import React, { useState } from 'react';
import Icon from '../../dashboard/Icon';

// ========================================
// STYLES
// ========================================

const styles = {
  container: {
    padding: 24,
  },
  header: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  titleRow: {
    display: 'flex',
    alignItems: 'center',
    gap: 8,
  },
  pageTitle: {
    fontSize: 18,
    fontWeight: 700,
    color: '#1a2b3c',
    margin: 0,
  },
  helpIcon: {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    width: 20,
    height: 20,
    borderRadius: '50%',
    border: '1px solid #9ca3af',
    color: '#6b7280',
    fontSize: 12,
    fontWeight: 700,
    cursor: 'pointer',
    background: '#fff',
    lineHeight: 1,
  },
  addBtn: {
    background: '#00815d',
    color: '#fff',
    border: 'none',
    borderRadius: 20,
    padding: '10px 24px',
    fontSize: 14,
    fontWeight: 600,
    cursor: 'pointer',
    whiteSpace: 'nowrap',
  },
  tableWrapper: {
    border: '1px solid #e2e5ea',
    borderRadius: 4,
    overflow: 'hidden',
  },
  table: {
    width: '100%',
    borderCollapse: 'collapse',
  },
  th: {
    background: '#1a3c34',
    color: '#fff',
    padding: '10px 12px',
    fontSize: 12,
    fontWeight: 600,
    textAlign: 'left',
    borderBottom: '1px solid #1a3c34',
  },
  thCenter: {
    background: '#1a3c34',
    color: '#fff',
    padding: '10px 12px',
    fontSize: 12,
    fontWeight: 600,
    textAlign: 'center',
    borderBottom: '1px solid #1a3c34',
  },
  filterCell: {
    background: '#f9fafb',
    padding: '6px 8px',
    borderBottom: '1px solid #e2e5ea',
  },
  filterInput: {
    width: '100%',
    padding: '5px 10px 5px 10px',
    fontSize: 12,
    border: '1px solid #d1d5db',
    borderRadius: 4,
    boxSizing: 'border-box',
  },
  filterIconBtn: {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    background: 'none',
    border: 'none',
    color: '#6b7280',
    fontSize: 10,
    cursor: 'pointer',
    padding: 0,
    marginLeft: 4,
  },
  emptyRow: {
    textAlign: 'center',
    fontSize: 13,
    color: '#6b7280',
    padding: 16,
  },
  sortArrow: {
    marginLeft: 4,
    fontSize: 10,
  },
  pagination: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: '12px 0',
    fontSize: 13,
    color: '#6b7280',
  },
  paginationGroup: {
    display: 'flex',
    alignItems: 'center',
    gap: 6,
  },
  paginationSelect: {
    padding: '4px 8px',
    fontSize: 13,
    border: '1px solid #d1d5db',
    borderRadius: 4,
  },
  paginationInput: {
    width: 32,
    textAlign: 'center',
    padding: '4px 6px',
    fontSize: 13,
    border: '1px solid #d1d5db',
    borderRadius: 4,
  },
};

// ========================================
// COMPOSANT PRINCIPAL
// ========================================

export default function SectionsAnalytiquesCompta() {
  const [searchCode, setSearchCode] = useState('');
  const [searchLibelle, setSearchLibelle] = useState('');
  const [pageSize, setPageSize] = useState(10);
  const [sortAsc, setSortAsc] = useState(true);

  // Sections analytiques data (empty by default)
  const sections = [];

  return (
    <div style={styles.container}>
      {/* ======== EN-TETE ======== */}
      <div style={styles.header}>
        <div style={styles.titleRow}>
          <h2 style={styles.pageTitle}>Sections analytiques</h2>
          <span style={styles.helpIcon} title="Aide">?</span>
        </div>
        <button type="button" style={styles.addBtn}>
          + Ajouter une section analytique
        </button>
      </div>

      {/* ======== TABLEAU ======== */}
      <div style={styles.tableWrapper}>
        <table style={styles.table}>
          <thead>
            {/* Ligne des en-tetes */}
            <tr>
              <th style={{ ...styles.thCenter, width: 80 }}>Active</th>
              <th
                style={{ ...styles.th, width: 250, cursor: 'pointer', userSelect: 'none' }}
                onClick={() => setSortAsc(!sortAsc)}
              >
                Code
                <span style={styles.sortArrow}>{sortAsc ? '\u2191' : '\u2193'}</span>
              </th>
              <th style={{ ...styles.th, flex: 1 }}>Libellé</th>
              <th style={{ ...styles.th, width: 40 }} />
            </tr>

            {/* Ligne des filtres */}
            <tr>
              <td style={styles.filterCell} />
              <td style={styles.filterCell}>
                <div style={{ display: 'flex', alignItems: 'center' }}>
                  <input
                    type="text"
                    value={searchCode}
                    onChange={(e) => setSearchCode(e.target.value)}
                    placeholder="Rechercher..."
                    style={styles.filterInput}
                  />
                  <button type="button" style={styles.filterIconBtn} title="Filtrer">
                    &#9660;
                  </button>
                </div>
              </td>
              <td style={styles.filterCell}>
                <div style={{ display: 'flex', alignItems: 'center' }}>
                  <input
                    type="text"
                    value={searchLibelle}
                    onChange={(e) => setSearchLibelle(e.target.value)}
                    placeholder="Rechercher..."
                    style={styles.filterInput}
                  />
                  <button type="button" style={styles.filterIconBtn} title="Filtrer">
                    &#9660;
                  </button>
                </div>
              </td>
              <td style={styles.filterCell} />
            </tr>
          </thead>

          <tbody>
            {sections.length === 0 ? (
              <tr>
                <td colSpan={4} style={styles.emptyRow}>
                  Aucune donnée
                </td>
              </tr>
            ) : (
              sections.map((section, idx) => (
                <tr key={idx} style={{ background: idx % 2 === 0 ? '#fff' : '#f9fafb' }}>
                  <td style={{ padding: '10px 12px', fontSize: 13, textAlign: 'center', borderBottom: '1px solid #e2e5ea' }}>
                    {section.active && (
                      <span style={{ color: '#00815d', fontWeight: 700 }}>&#10003;</span>
                    )}
                  </td>
                  <td style={{ padding: '10px 12px', fontSize: 13, borderBottom: '1px solid #e2e5ea' }}>
                    {section.code}
                  </td>
                  <td style={{ padding: '10px 12px', fontSize: 13, borderBottom: '1px solid #e2e5ea' }}>
                    {section.libelle}
                  </td>
                  <td style={{ padding: '10px 12px', fontSize: 13, borderBottom: '1px solid #e2e5ea' }} />
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* ======== PAGINATION ======== */}
      <div style={styles.pagination}>
        <div style={styles.paginationGroup}>
          <span>Voir</span>
          <select
            value={pageSize}
            onChange={(e) => setPageSize(Number(e.target.value))}
            style={styles.paginationSelect}
          >
            <option value={10}>10</option>
            <option value={25}>25</option>
            <option value={50}>50</option>
          </select>
          <span>éléments</span>
        </div>
        <div style={styles.paginationGroup}>
          <span>Page</span>
          <input
            type="text"
            value="0"
            readOnly
            style={styles.paginationInput}
          />
          <span>sur 0</span>
        </div>
        <div>
          0 éléments
        </div>
      </div>
    </div>
  );
}
