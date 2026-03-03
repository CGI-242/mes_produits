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
  pageTitleRow: {
    display: 'flex',
    alignItems: 'center',
    gap: 8,
    marginBottom: 16,
  },
  pageTitle: {
    fontSize: 18,
    fontWeight: 700,
    color: '#1a2b3c',
    margin: 0,
  },
  infoIcon: {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    width: 20,
    height: 20,
    borderRadius: '50%',
    background: '#00815d',
    color: '#fff',
    fontSize: 12,
    fontWeight: 700,
    cursor: 'help',
    lineHeight: 1,
    flexShrink: 0,
  },
  filterRow: {
    display: 'flex',
    alignItems: 'center',
    gap: 12,
    marginBottom: 16,
  },
  filterLabel: {
    fontSize: 13,
    fontWeight: 600,
    color: '#00815d',
  },
  filterSelect: {
    fontSize: 13,
    padding: '6px 10px',
    borderRadius: 4,
    border: '1px solid #d1d5db',
    minWidth: 180,
    color: '#1a2b3c',
    background: '#fff',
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
  },
  // Modal
  modalOverlay: {
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    background: 'rgba(0,0,0,0.4)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 1000,
  },
  modalCard: {
    background: '#fff',
    borderRadius: 10,
    width: '90%',
    maxWidth: 640,
    maxHeight: '85vh',
    overflow: 'auto',
    boxShadow: '0 8px 32px rgba(0,0,0,0.18)',
  },
  modalHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '20px 24px 0 24px',
  },
  modalTitle: {
    fontSize: 16,
    fontWeight: 700,
    color: '#1a2b3c',
    margin: 0,
  },
  modalCloseBtn: {
    background: 'none',
    border: 'none',
    fontSize: 18,
    cursor: 'pointer',
    color: '#6b7280',
    padding: 4,
  },
  modalBody: {
    padding: '16px 24px 24px 24px',
  },
  tabsRow: {
    display: 'flex',
    marginBottom: 16,
  },
  tabActive: {
    flex: 1,
    padding: '10px 16px',
    fontSize: 13,
    fontWeight: 600,
    background: '#1a3c34',
    color: '#fff',
    border: '1px solid #1a3c34',
    borderRadius: '6px 0 0 6px',
    cursor: 'pointer',
    textAlign: 'center',
  },
  tabInactive: {
    flex: 1,
    padding: '10px 16px',
    fontSize: 13,
    fontWeight: 500,
    background: '#fff',
    color: '#374151',
    border: '1px solid #d1d5db',
    borderRadius: '0 6px 6px 0',
    cursor: 'pointer',
    textAlign: 'center',
  },
  instructionText: {
    fontSize: 13,
    color: '#374151',
    marginBottom: 16,
    lineHeight: 1.5,
  },
  formGroup: {
    marginBottom: 14,
  },
  formLabel: {
    fontSize: 12,
    fontWeight: 600,
    color: '#4b5563',
    marginBottom: 4,
    display: 'block',
  },
  formRequired: {
    color: '#ef4444',
    marginLeft: 2,
  },
  formDateRow: {
    display: 'flex',
    alignItems: 'center',
    gap: 8,
  },
  formInput: {
    padding: '8px 10px',
    border: '1px solid #d1d5db',
    borderRadius: 6,
    fontSize: 13,
    color: '#1a2b3c',
    background: '#fff',
    transition: 'border-color 0.15s',
  },
  formSelect: {
    padding: '8px 10px',
    border: '1px solid #d1d5db',
    borderRadius: 6,
    fontSize: 13,
    color: '#1a2b3c',
    background: '#fff',
    width: '100%',
  },
  formInputError: {
    borderColor: '#ef4444',
  },
  errorIcon: {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    width: 16,
    height: 16,
    borderRadius: '50%',
    background: '#ef4444',
    color: '#fff',
    fontSize: 10,
    fontWeight: 700,
    marginLeft: 6,
    flexShrink: 0,
  },
  errorText: {
    fontSize: 12,
    color: '#ef4444',
    marginTop: 4,
  },
  modalFooter: {
    display: 'flex',
    justifyContent: 'flex-end',
    gap: 8,
    padding: '0 24px 20px 24px',
  },
  btnDisabled: {
    padding: '8px 18px',
    background: '#e2e8f0',
    color: '#94a3b8',
    border: 'none',
    borderRadius: 6,
    fontSize: 13,
    fontWeight: 600,
    cursor: 'default',
  },
};

// Type d'organisme options
const TYPES_ORGANISME = [
  { value: '', label: '' },
  { value: 'prevoyance', label: 'Prévoyance' },
  { value: 'retraite', label: 'Retraite' },
  { value: 'securite_sociale', label: 'Sécurité Sociale' },
  { value: 'autre', label: 'Autre' },
];

// ========================================
// COMPOSANT PRINCIPAL
// ========================================

function RegularisationsCotisations({ salaries = [] }) {
  const [periodePaie, setPeriodePaie] = useState('mois_en_cours');
  const [regularisations] = useState([]);
  const [showModal, setShowModal] = useState(false);

  // Modal state
  const [activeTab, setActiveTab] = useState('cotisations');
  const [dateRegulDebut, setDateRegulDebut] = useState('2025-12-01');
  const [dateRegulFin, setDateRegulFin] = useState('2025-12-31');
  const [typeOrganisme, setTypeOrganisme] = useState('prevoyance');
  const [rubrique, setRubrique] = useState('');
  const [rubriqueSubmitted, setRubriqueSubmitted] = useState(false);

  const handleOpenModal = () => {
    setActiveTab('cotisations');
    setDateRegulDebut('2025-12-01');
    setDateRegulFin('2025-12-31');
    setTypeOrganisme('prevoyance');
    setRubrique('');
    setRubriqueSubmitted(false);
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
  };

  const handleSuivant = () => {
    setRubriqueSubmitted(true);
    if (!rubrique) return;
    setShowModal(false);
  };

  // Format date for display in input
  const formatDateDisplay = (dateStr) => {
    if (!dateStr) return '';
    const parts = dateStr.split('-');
    if (parts.length === 3) return `${parts[2]}/${parts[1]}/${parts[0]}`;
    return dateStr;
  };

  const isRubriqueError = rubriqueSubmitted && !rubrique;

  return (
    <div style={styles.container}>
      {/* ======== BREADCRUMB ======== */}
      <div style={styles.breadcrumb}>
        <span>Bulletins</span>
        <span style={{ margin: '0 6px' }}>/</span>
        <span>Régularisations</span>
        <span style={{ margin: '0 6px' }}>/</span>
        <span style={styles.breadcrumbActive}>Régularisations cotisations et prélèvement à la source</span>
      </div>

      {/* ======== TITRE ======== */}
      <div style={styles.pageTitleRow}>
        <h2 style={styles.pageTitle}>Régularisations cotisations et prélèvement à la source</h2>
        <span style={styles.infoIcon} title="Informations">?</span>
      </div>

      {/* ======== FILTRE PERIODE ======== */}
      <div style={styles.filterRow}>
        <label style={styles.filterLabel}>Période de paie</label>
        <select
          value={periodePaie}
          onChange={(e) => setPeriodePaie(e.target.value)}
          style={styles.filterSelect}
        >
          <option value="mois_en_cours">Mois en cours</option>
          <option value="mois_precedent">Mois précédent</option>
          <option value="tous">Tous</option>
        </select>
      </div>

      {/* ======== BOUTON AJOUTER ======== */}
      <div style={styles.actionsRow}>
        <button type="button" style={styles.btnSolid} onClick={handleOpenModal}>
          + Ajouter une régularisation
        </button>
      </div>

      {/* ======== TABLEAU ======== */}
      <table className="wizard-table" style={{ width: '100%' }}>
        <thead>
          <tr>
            <th style={styles.tableHeaderTh}>Rubrique</th>
            <th style={styles.tableHeaderTh}>Période de régularisation</th>
            <th style={styles.tableHeaderTh}>Période de paie</th>
            <th style={styles.tableHeaderTh}>Type d'organisme</th>
            <th style={styles.tableHeaderTh}>Type de régularisation</th>
            <th style={{ ...styles.tableHeaderTh, width: 60, textAlign: 'center' }}></th>
          </tr>
        </thead>
        <tbody>
          {regularisations.length === 0 ? (
            <tr>
              <td colSpan={6} style={styles.emptyRow}>
                Aucune donnée
              </td>
            </tr>
          ) : (
            regularisations.map((r, i) => (
              <tr key={i}>
                <td style={{ fontSize: 13 }}>{r.rubrique}</td>
                <td style={{ fontSize: 13 }}>{r.periodeRegul}</td>
                <td style={{ fontSize: 13 }}>{r.periodePaie}</td>
                <td style={{ fontSize: 13 }}>{r.typeOrganisme}</td>
                <td style={{ fontSize: 13 }}>{r.typeRegul}</td>
                <td style={{ fontSize: 13, textAlign: 'center' }}>
                  <button
                    type="button"
                    style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#ef4444', fontSize: 14 }}
                    title="Supprimer"
                  >
                    &#10005;
                  </button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>

      {/* ======== MODAL CREATION ======== */}
      {showModal && (
        <div style={styles.modalOverlay}>
          <div style={styles.modalCard}>
            {/* Header */}
            <div style={styles.modalHeader}>
              <h3 style={styles.modalTitle}>Création d'une régularisation sur Janvier 2026</h3>
              <button type="button" style={styles.modalCloseBtn} onClick={handleCloseModal}>
                &#10005;
              </button>
            </div>

            {/* Body */}
            <div style={styles.modalBody}>
              {/* Tabs */}
              <div style={styles.tabsRow}>
                <button
                  type="button"
                  style={activeTab === 'cotisations' ? styles.tabActive : { ...styles.tabInactive, borderRadius: '6px 0 0 6px' }}
                  onClick={() => setActiveTab('cotisations')}
                >
                  Régularisation des cotisations
                </button>
                <button
                  type="button"
                  style={activeTab === 'prelevement' ? { ...styles.tabActive, borderRadius: '0 6px 6px 0' } : styles.tabInactive}
                  onClick={() => setActiveTab('prelevement')}
                >
                  Régularisation du prélèvement à la source
                </button>
              </div>

              {/* Instruction */}
              <p style={styles.instructionText}>
                Sélectionnez la rubrique à régulariser sur la période choisie.
              </p>

              {/* Période de régularisation */}
              <div style={styles.formGroup} className="wizard-form-group">
                <label style={styles.formLabel}>Période de régularisation</label>
                <div style={styles.formDateRow}>
                  <input
                    type="date"
                    value={dateRegulDebut}
                    onChange={(e) => setDateRegulDebut(e.target.value)}
                    style={{ ...styles.formInput, width: 160 }}
                  />
                  <span style={{ fontSize: 13, color: '#374151' }}>au</span>
                  <input
                    type="date"
                    value={dateRegulFin}
                    onChange={(e) => setDateRegulFin(e.target.value)}
                    style={{ ...styles.formInput, width: 160 }}
                  />
                </div>
              </div>

              {/* Type d'organisme */}
              <div style={styles.formGroup} className="wizard-form-group">
                <label style={styles.formLabel}>
                  Type d'organisme <span style={styles.formRequired}>*</span>
                </label>
                <select
                  value={typeOrganisme}
                  onChange={(e) => setTypeOrganisme(e.target.value)}
                  style={styles.formSelect}
                >
                  {TYPES_ORGANISME.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>

              {/* Rubrique */}
              <div style={styles.formGroup} className="wizard-form-group">
                <label style={styles.formLabel}>
                  Rubrique <span style={styles.formRequired}>*</span>
                </label>
                <div style={{ display: 'flex', alignItems: 'center' }}>
                  <select
                    value={rubrique}
                    onChange={(e) => {
                      setRubrique(e.target.value);
                      setRubriqueSubmitted(false);
                    }}
                    style={{
                      ...styles.formSelect,
                      ...(isRubriqueError ? styles.formInputError : {}),
                    }}
                  >
                    <option value=""></option>
                  </select>
                  {isRubriqueError && (
                    <span style={styles.errorIcon}>!</span>
                  )}
                </div>
                {isRubriqueError && (
                  <span style={styles.errorText}>La rubrique est obligatoire.</span>
                )}
              </div>
            </div>

            {/* Footer */}
            <div style={styles.modalFooter}>
              <button
                type="button"
                style={!rubrique ? styles.btnDisabled : styles.btnSolid}
                disabled={!rubrique}
                onClick={handleSuivant}
              >
                Suivant
              </button>
              <button type="button" style={styles.btnOutline} onClick={handleCloseModal}>
                Annuler
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default RegularisationsCotisations;
