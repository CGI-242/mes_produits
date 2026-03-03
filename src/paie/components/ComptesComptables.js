import React, { useState } from 'react';
import Icon from '../../dashboard/Icon';

// ========================================
// DONNEES
// ========================================

const COMPTES_GROUPES = [
  { code: '2', libelle: 'Immobilisations' },
  { code: '4', libelle: 'Tiers' },
  { code: '5', libelle: 'Financiers' },
  { code: '6', libelle: 'Charges' },
  { code: '7', libelle: 'Produits' },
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
  thCenter: {
    background: '#1a3c34',
    color: '#fff',
    padding: '10px 12px',
    fontSize: 13,
    fontWeight: 600,
    textAlign: 'center',
    borderBottom: '1px solid #1a3c34',
  },
  cell: {
    padding: '10px 12px',
    fontSize: 13,
    borderBottom: '1px solid #e2e5ea',
  },
  cellCenter: {
    padding: '10px 12px',
    fontSize: 13,
    borderBottom: '1px solid #e2e5ea',
    textAlign: 'center',
  },
  filterCell: {
    background: '#f9fafb',
    padding: '6px 8px',
    borderBottom: '1px solid #e2e5ea',
  },
  filterInputWrapper: {
    display: 'flex',
    alignItems: 'center',
  },
  filterInput: {
    width: '100%',
    padding: '5px 10px',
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
  chevron: {
    display: 'inline-block',
    marginRight: 8,
    fontSize: 11,
    color: '#6b7280',
    cursor: 'pointer',
    userSelect: 'none',
    transition: 'transform 0.15s',
  },
  groupLabel: {
    fontWeight: 600,
    fontSize: 13,
    color: '#1a2b3c',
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

export default function ComptesComptables() {
  const [searchCode, setSearchCode] = useState('');
  const [searchLibelle, setSearchLibelle] = useState('');
  const [pageSize, setPageSize] = useState(10);

  const filtered = COMPTES_GROUPES.filter((c) => {
    const matchCode = c.code.toLowerCase().includes(searchCode.toLowerCase());
    const matchLibelle = c.libelle.toLowerCase().includes(searchLibelle.toLowerCase());
    return matchCode && matchLibelle;
  });

  const totalItems = filtered.length;
  const totalPages = Math.max(1, Math.ceil(totalItems / pageSize));

  return (
    <div style={styles.container}>
      {/* ======== EN-TETE ======== */}
      <div style={styles.header}>
        <div style={styles.titleRow}>
          <h2 style={styles.pageTitle}>Comptes</h2>
          <span style={styles.helpIcon} title="Aide">?</span>
        </div>
        <button type="button" style={styles.addBtn}>
          + Ajouter un compte
        </button>
      </div>

      {/* ======== TABLEAU ======== */}
      <div style={styles.tableWrapper}>
        <table style={styles.table}>
          <thead>
            {/* Ligne des en-tetes */}
            <tr>
              <th style={{ ...styles.th, width: 400 }}>Code</th>
              <th style={{ ...styles.th, width: 250 }}>Libellé</th>
              <th style={{ ...styles.th, width: 120 }}>Origine</th>
              <th style={{ ...styles.thCenter, width: 80 }}>Débit</th>
              <th style={{ ...styles.thCenter, width: 80 }}>Crédit</th>
              <th style={{ ...styles.thCenter, width: 100 }}>Analytique</th>
              <th style={{ ...styles.th, width: 40 }} />
            </tr>

            {/* Ligne des filtres */}
            <tr>
              <td style={styles.filterCell}>
                <div style={styles.filterInputWrapper}>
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
                <div style={styles.filterInputWrapper}>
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
              <td style={styles.filterCell} />
              <td style={styles.filterCell} />
              <td style={styles.filterCell} />
              <td style={styles.filterCell} />
            </tr>
          </thead>

          <tbody>
            {filtered.map((groupe, idx) => (
              <tr key={groupe.code} style={{ background: idx % 2 === 0 ? '#fff' : '#f9fafb' }}>
                {/* Code avec chevron expandable */}
                <td style={styles.cell}>
                  <span style={styles.chevron}>&#9654;</span>
                  <span style={styles.groupLabel}>{groupe.code} - {groupe.libelle}</span>
                </td>

                {/* Libellé */}
                <td style={styles.cell} />

                {/* Origine */}
                <td style={styles.cell} />

                {/* Débit */}
                <td style={styles.cellCenter} />

                {/* Crédit */}
                <td style={styles.cellCenter} />

                {/* Analytique */}
                <td style={styles.cellCenter} />

                {/* Colonne vide */}
                <td style={styles.cell} />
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
