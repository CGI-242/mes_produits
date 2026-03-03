import React, { useState } from 'react';
import Icon from '../../dashboard/Icon';

// ========================================
// STYLES
// ========================================

const styles = {
  container: {
    padding: 24,
  },
  breadcrumb: {
    fontSize: 12,
    color: '#6b7280',
    marginBottom: 16,
  },
  breadcrumbActive: {
    color: '#1a2b3c',
    fontWeight: 600,
  },
  pageTitle: {
    fontSize: 18,
    fontWeight: 700,
    color: '#1a2b3c',
    margin: '0 0 16px',
  },
  selectorBar: {
    display: 'flex',
    alignItems: 'center',
    gap: 12,
    marginBottom: 16,
    flexWrap: 'wrap',
  },
  selectorLabel: {
    fontSize: 13,
    fontWeight: 500,
    color: '#374151',
  },
  selectorDropdown: {
    fontSize: 13,
    padding: '6px 10px',
    borderRadius: 4,
    border: '1px solid #d1d5db',
    minWidth: 250,
    color: '#1a2b3c',
    background: '#fff',
  },
  refreshBtn: {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    width: 26,
    height: 26,
    border: '1px solid #f59e0b',
    borderRadius: 4,
    background: '#fff',
    cursor: 'pointer',
    color: '#f59e0b',
    padding: 0,
    fontSize: 14,
  },
  dropdownArrowBtn: {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    width: 26,
    height: 26,
    border: '1px solid #d1d5db',
    borderRadius: 4,
    background: '#fff',
    cursor: 'pointer',
    color: '#6b7280',
    padding: 0,
    fontSize: 12,
  },
  listIconBtn: {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    width: 26,
    height: 26,
    border: '1px solid #d1d5db',
    borderRadius: 4,
    background: '#fff',
    cursor: 'pointer',
    color: '#6b7280',
    padding: 0,
  },
  filterGroup: {
    display: 'flex',
    alignItems: 'center',
    gap: 6,
    marginLeft: 8,
    fontSize: 13,
    color: '#374151',
  },
  actionsRow: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'flex-end',
    gap: 8,
    marginBottom: 16,
  },
  btnSolid: {
    padding: '8px 18px',
    background: '#00815d',
    color: '#fff',
    border: 'none',
    borderRadius: 6,
    fontSize: 13,
    fontWeight: 600,
    cursor: 'pointer',
    transition: 'background 0.15s',
  },
  btnOutline: {
    padding: '8px 18px',
    background: '#fff',
    color: '#00815d',
    border: '1px solid #00815d',
    borderRadius: 6,
    fontSize: 13,
    fontWeight: 500,
    cursor: 'pointer',
    transition: 'background 0.15s, color 0.15s',
  },
  sectionTitle: {
    fontSize: 15,
    fontWeight: 700,
    color: '#1a2b3c',
    margin: '0 0 12px',
  },
  tableHeaderTh: {
    background: '#1a3c34',
    color: '#fff',
    padding: '10px 12px',
    fontSize: 12,
    fontWeight: 600,
    textAlign: 'left',
    borderBottom: '1px solid #1a3c34',
  },
  emptyRow: {
    textAlign: 'center',
    padding: 30,
    color: '#999',
    fontSize: 13,
    fontStyle: 'italic',
  },
  checkboxRow: {
    display: 'flex',
    alignItems: 'center',
    gap: 8,
    marginTop: 16,
    fontSize: 13,
    color: '#374151',
  },
};

// ========================================
// COMPOSANT PRINCIPAL
// ========================================

function SectionsAnalytiques({ salaries = [] }) {
  const [selectedSalarie, setSelectedSalarie] = useState(salaries.length > 0 ? '0' : '');
  const [filtreActif, setFiltreActif] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [reportCles, setReportCles] = useState(false);

  // Sections analytiques data (empty by default)
  const [sections] = useState([]);

  // Formatage du nom pour le dropdown
  const formatSalarieName = (s, index) => {
    const code = String(index + 1).padStart(4, '0');
    const nom = s.identite?.nom || s.nom || '';
    const prenom = s.identite?.prenom || s.prenom || '';
    return `${code} - ${nom.toUpperCase()} ${prenom}`;
  };

  const handleEnregistrer = () => {
    setIsEditing(false);
  };

  const handleAnnuler = () => {
    setIsEditing(false);
  };

  return (
    <div style={styles.container}>
      {/* ======== BREADCRUMB ======== */}
      <div style={styles.breadcrumb}>
        <span>Bulletins</span>
        <span style={{ margin: '0 6px' }}>/</span>
        <span style={styles.breadcrumbActive}>Sections analytiques</span>
      </div>

      {/* ======== TITRE ======== */}
      <h2 style={styles.pageTitle}>Sections analytiques</h2>

      {/* ======== BARRE SELECTION SALARIE ======== */}
      <div style={styles.selectorBar}>
        <label style={styles.selectorLabel}>Salarié :</label>
        <select
          value={selectedSalarie}
          onChange={(e) => setSelectedSalarie(e.target.value)}
          style={styles.selectorDropdown}
        >
          <option value="">Sélectionnez...</option>
          {salaries.map((s, i) => (
            <option key={i} value={String(i)}>
              {formatSalarieName(s, i)}
            </option>
          ))}
        </select>

        {/* Bouton refresh (orange) */}
        <button type="button" style={styles.refreshBtn} title="Rafraîchir">
          <Icon name="refresh" color="orange" size="sm" />
        </button>

        {/* Bouton fleche dropdown */}
        <button type="button" style={styles.dropdownArrowBtn} title="Liste déroulante">
          &#9660;
        </button>

        {/* Bouton icone liste */}
        <button type="button" style={styles.listIconBtn} title="Vue liste">
          <Icon name="list" size="sm" />
        </button>

        {/* Filtre */}
        <div style={styles.filterGroup}>
          <input
            type="checkbox"
            checked={filtreActif}
            onChange={(e) => setFiltreActif(e.target.checked)}
            id="sections-filtre"
          />
          <label htmlFor="sections-filtre" style={{ cursor: 'pointer' }}>
            Filtre :
          </label>
          <span style={{ color: '#9ca3af' }}>Aucun</span>
        </div>
      </div>

      {/* ======== BOUTONS D'ACTION ======== */}
      <div style={styles.actionsRow}>
        {isEditing ? (
          <>
            <button type="button" style={styles.btnSolid} onClick={handleEnregistrer}>
              Enregistrer
            </button>
            <button type="button" style={styles.btnOutline} onClick={handleAnnuler}>
              Annuler
            </button>
          </>
        ) : (
          <button type="button" style={styles.btnSolid} onClick={() => setIsEditing(true)}>
            Modifier
          </button>
        )}
      </div>

      {/* ======== TITRE DE SECTION ======== */}
      <h3 style={styles.sectionTitle}>Sections analytiques</h3>

      {/* ======== TABLEAU ======== */}
      <table className="wizard-table" style={{ width: '100%' }}>
        <thead>
          <tr>
            <th style={styles.tableHeaderTh}>Code</th>
            <th style={styles.tableHeaderTh}>Libellé</th>
            <th style={{ ...styles.tableHeaderTh, textAlign: 'right' }}>Clé (%)</th>
          </tr>
        </thead>
        <tbody>
          {sections.length === 0 ? (
            <tr>
              <td colSpan={3} style={styles.emptyRow}>
                Aucune section analytique active.
              </td>
            </tr>
          ) : (
            sections.map((section, i) => (
              <tr key={i}>
                <td style={{ fontSize: 13 }}>{section.code}</td>
                <td style={{ fontSize: 13 }}>{section.libelle}</td>
                <td style={{ fontSize: 13, textAlign: 'right' }}>{section.cle}</td>
              </tr>
            ))
          )}
        </tbody>
      </table>

      {/* ======== CHECKBOX REPORT ======== */}
      <div style={styles.checkboxRow}>
        <input
          type="checkbox"
          checked={reportCles}
          onChange={(e) => setReportCles(e.target.checked)}
          disabled={!isEditing}
          id="report-cles"
          style={{ cursor: isEditing ? 'pointer' : 'default', opacity: isEditing ? 1 : 0.5 }}
        />
        <label
          htmlFor="report-cles"
          style={{
            cursor: isEditing ? 'pointer' : 'default',
            color: isEditing ? '#374151' : '#9ca3af',
          }}
        >
          Report des clés de répartition
        </label>
      </div>
    </div>
  );
}

export default SectionsAnalytiques;
