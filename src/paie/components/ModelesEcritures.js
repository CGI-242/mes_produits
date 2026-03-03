import React, { useState } from 'react';
import Icon from '../../dashboard/Icon';

// ========================================
// DONNEES
// ========================================

const MODELES = [
  { utilise: false, libelle: 'Écriture', journal: 'OD - Journal des OD de paie', origine: 'Utilisateur', pdf: false },
  { utilise: true, libelle: 'Écriture 2025', journal: 'OD - Journal des OD de paie', origine: 'Utilisateur', pdf: true },
  { utilise: false, libelle: 'Extourne provisions CP', journal: 'OD - Journal des OD de paie', origine: 'Utilisateur', pdf: false },
  { utilise: false, libelle: 'Extourne provisions CP 2025', journal: 'OD - Journal des OD de paie', origine: 'Utilisateur', pdf: false },
  { utilise: false, libelle: 'Extourne provisions RTT', journal: 'OD - Journal des OD de paie', origine: 'Utilisateur', pdf: false },
  { utilise: false, libelle: 'Provisions CP', journal: 'OD - Journal des OD de paie', origine: 'Utilisateur', pdf: false },
  { utilise: false, libelle: 'Provisions CP 2025', journal: 'OD - Journal des OD de paie', origine: 'Utilisateur', pdf: false },
  { utilise: false, libelle: 'Provisions RTT', journal: 'OD - Journal des OD de paie', origine: 'Utilisateur', pdf: false },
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
  pageTitle: {
    fontSize: 18,
    fontWeight: 700,
    color: '#1a2b3c',
    margin: 0,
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
  checkmark: {
    color: '#00815d',
    fontWeight: 700,
    fontSize: 15,
  },
  pdfBadge: {
    display: 'inline-block',
    border: '1px solid #d1d5db',
    borderRadius: 3,
    padding: '2px 6px',
    fontSize: 11,
    color: '#374151',
    background: '#fff',
    lineHeight: 1.3,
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
  navBtn: {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    width: 28,
    height: 28,
    border: '1px solid #d1d5db',
    borderRadius: 4,
    background: '#fff',
    cursor: 'pointer',
    color: '#6b7280',
    fontSize: 13,
    padding: 0,
  },
};

// ========================================
// COMPOSANT PRINCIPAL
// ========================================

export default function ModelesEcritures() {
  const [pageSize, setPageSize] = useState(10);

  const totalItems = MODELES.length;
  const totalPages = Math.max(1, Math.ceil(totalItems / pageSize));
  const [currentPage, setCurrentPage] = useState(1);

  const startIdx = (currentPage - 1) * pageSize;
  const visibleModeles = MODELES.slice(startIdx, startIdx + pageSize);

  const handlePrev = () => {
    if (currentPage > 1) setCurrentPage(currentPage - 1);
  };

  const handleNext = () => {
    if (currentPage < totalPages) setCurrentPage(currentPage + 1);
  };

  return (
    <div style={styles.container}>
      {/* ======== EN-TETE ======== */}
      <div style={styles.header}>
        <h2 style={styles.pageTitle}>Modèles d'écritures</h2>
        <button type="button" style={styles.addBtn}>
          Ajouter un modèle +
        </button>
      </div>

      {/* ======== TABLEAU ======== */}
      <div style={styles.tableWrapper}>
        <table style={styles.table}>
          <thead>
            <tr>
              <th style={{ ...styles.thCenter, width: 70 }}>Utilisé</th>
              <th style={{ ...styles.th, flex: 1 }}>Libellé</th>
              <th style={{ ...styles.th, width: 250 }}>Journal</th>
              <th style={{ ...styles.th, width: 120 }}>Origine</th>
              <th style={{ ...styles.th, width: 150 }}>Journal de paie</th>
              <th style={{ ...styles.thCenter, width: 40 }} />
              <th style={{ ...styles.thCenter, width: 40 }} />
            </tr>
          </thead>
          <tbody>
            {visibleModeles.map((modele, idx) => (
              <tr key={idx} style={{ background: idx % 2 === 0 ? '#fff' : '#f9fafb' }}>
                {/* Utilisé */}
                <td style={styles.cellCenter}>
                  {modele.utilise && (
                    <span style={styles.checkmark}>&#10003;</span>
                  )}
                </td>

                {/* Libellé */}
                <td style={styles.cell}>{modele.libelle}</td>

                {/* Journal */}
                <td style={styles.cell}>{modele.journal}</td>

                {/* Origine */}
                <td style={styles.cell}>{modele.origine}</td>

                {/* Journal de paie */}
                <td style={styles.cell}>
                  {modele.pdf && (
                    <span style={styles.pdfBadge}>PDF</span>
                  )}
                </td>

                {/* Icône edit */}
                <td style={styles.cellCenter}>
                  <Icon
                    name="edit"
                    style={styles.actionIcon}
                  />
                </td>

                {/* Icône refresh */}
                <td style={styles.cellCenter}>
                  <Icon
                    name="refresh"
                    style={styles.actionIcon}
                  />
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
            onChange={(e) => {
              setPageSize(Number(e.target.value));
              setCurrentPage(1);
            }}
            style={styles.paginationSelect}
          >
            <option value={10}>10</option>
            <option value={25}>25</option>
            <option value={50}>50</option>
          </select>
          <span>éléments</span>
        </div>
        <div style={styles.paginationGroup}>
          <button type="button" style={styles.navBtn} onClick={handlePrev} disabled={currentPage <= 1}>
            &#9664;
          </button>
          <span>Page</span>
          <input
            type="text"
            value={currentPage}
            readOnly
            style={styles.paginationInput}
          />
          <span>sur {totalPages}</span>
          <button type="button" style={styles.navBtn} onClick={handleNext} disabled={currentPage >= totalPages}>
            &#9654;
          </button>
        </div>
        <div>
          {totalItems} éléments
        </div>
      </div>
    </div>
  );
}
