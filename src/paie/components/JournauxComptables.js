import React, { useState } from 'react';
import Icon from '../../dashboard/Icon';

// ========================================
// DONNEES
// ========================================

const JOURNAUX = [
  { code: 'BQ', libelle: 'Journal de banque', origine: 'Utilisateur' },
  { code: 'OD', libelle: 'Journal des OD de paie', origine: 'Utilisateur' },
];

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
    display: 'flex',
    alignItems: 'center',
    gap: 8,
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
    fontSize: 13,
    fontWeight: 600,
    textAlign: 'left',
    borderBottom: '1px solid #1a3c34',
  },
  cell: {
    padding: '10px 12px',
    fontSize: 13,
    borderBottom: '1px solid #e2e5ea',
  },
  filterCell: {
    background: '#f9fafb',
    padding: '6px 8px',
    borderBottom: '1px solid #e2e5ea',
  },
  filterInputWrapper: {
    position: 'relative',
    display: 'flex',
    alignItems: 'center',
  },
  filterInput: {
    width: '100%',
    padding: '5px 10px 5px 28px',
    fontSize: 12,
    border: '1px solid #d1d5db',
    borderRadius: 4,
    boxSizing: 'border-box',
  },
  searchIcon: {
    position: 'absolute',
    left: 8,
    color: '#9ca3af',
    fontSize: 12,
    pointerEvents: 'none',
  },
  sortArrow: {
    marginLeft: 4,
    fontSize: 10,
  },
  actionCell: {
    padding: '10px 12px',
    fontSize: 13,
    borderBottom: '1px solid #e2e5ea',
    textAlign: 'center',
  },
  actionIcons: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
  },
  actionIcon: {
    color: '#00815d',
    cursor: 'pointer',
    fontSize: 16,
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

export default function JournauxComptables() {
  const [searchCode, setSearchCode] = useState('');
  const [searchLibelle, setSearchLibelle] = useState('');
  const [pageSize, setPageSize] = useState(25);
  const [sortAsc, setSortAsc] = useState(true);

  const filtered = JOURNAUX.filter((j) => {
    const matchCode = j.code.toLowerCase().includes(searchCode.toLowerCase());
    const matchLibelle = j.libelle.toLowerCase().includes(searchLibelle.toLowerCase());
    return matchCode && matchLibelle;
  });

  const sorted = [...filtered].sort((a, b) =>
    sortAsc ? a.code.localeCompare(b.code) : b.code.localeCompare(a.code)
  );

  const totalItems = sorted.length;
  const totalPages = Math.max(1, Math.ceil(totalItems / pageSize));

  return (
    <div style={styles.container}>
      {/* ======== EN-TETE ======== */}
      <div style={styles.header}>
        <div style={styles.titleRow}>
          <h2 style={styles.pageTitle}>Journaux comptables</h2>
          <span style={styles.helpIcon} title="Aide">?</span>
        </div>
        <button type="button" style={styles.addBtn}>
          + Ajouter un journal comptable
        </button>
      </div>

      {/* ======== TABLEAU ======== */}
      <div style={styles.tableWrapper}>
        <table style={styles.table}>
          <thead>
            {/* Ligne des en-tetes */}
            <tr>
              <th
                style={{ ...styles.th, width: 200, cursor: 'pointer', userSelect: 'none' }}
                onClick={() => setSortAsc(!sortAsc)}
              >
                Code
                <span style={styles.sortArrow}>{sortAsc ? '\u2191' : '\u2193'}</span>
              </th>
              <th style={{ ...styles.th }}>Libellé</th>
              <th style={{ ...styles.th, width: 150 }}>Origine</th>
              <th style={{ ...styles.th, width: 80, textAlign: 'center' }} />
            </tr>

            {/* Ligne des filtres */}
            <tr>
              <td style={styles.filterCell}>
                <div style={styles.filterInputWrapper}>
                  <span style={styles.searchIcon}>&#128269;</span>
                  <input
                    type="text"
                    value={searchCode}
                    onChange={(e) => setSearchCode(e.target.value)}
                    placeholder="Rechercher..."
                    style={styles.filterInput}
                  />
                </div>
              </td>
              <td style={styles.filterCell}>
                <div style={styles.filterInputWrapper}>
                  <span style={styles.searchIcon}>&#128269;</span>
                  <input
                    type="text"
                    value={searchLibelle}
                    onChange={(e) => setSearchLibelle(e.target.value)}
                    placeholder="Rechercher..."
                    style={styles.filterInput}
                  />
                </div>
              </td>
              <td style={styles.filterCell} />
              <td style={styles.filterCell} />
            </tr>
          </thead>

          <tbody>
            {sorted.map((journal, idx) => (
              <tr key={journal.code} style={{ background: idx % 2 === 0 ? '#fff' : '#f9fafb' }}>
                {/* Code */}
                <td style={styles.cell}>{journal.code}</td>

                {/* Libellé */}
                <td style={styles.cell}>{journal.libelle}</td>

                {/* Origine */}
                <td style={styles.cell}>{journal.origine}</td>

                {/* Actions */}
                <td style={styles.actionCell}>
                  <div style={styles.actionIcons}>
                    <Icon
                      name="edit"
                      style={styles.actionIcon}
                    />
                    <Icon
                      name="refresh"
                      style={styles.actionIcon}
                    />
                  </div>
                </td>
              </tr>
            ))}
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
            value="1"
            readOnly
            style={styles.paginationInput}
          />
          <span>sur {totalPages}</span>
        </div>
        <div>
          {totalItems} éléments
        </div>
      </div>
    </div>
  );
}
