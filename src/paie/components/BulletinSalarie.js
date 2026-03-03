import React, { useState, useEffect } from 'react';
import Icon from '../../dashboard/Icon';
import WizardAccordion from './wizard/WizardAccordion';
import {
  ELEMENTS_REMUNERATION,
  VALEURS_REFERENCE,
  EGALITE_FH_FIELDS,
  LIGNES_BULLETIN_CLARIFIEE,
  LIGNES_BULLETIN_DETAILLEE,
  AVERTISSEMENTS_BULLETIN,
  ERREURS_CONTROLE_ETABLISSEMENT,
  MODES_PAIEMENT,
  BULLETIN_ACTION_BUTTONS,
  BULLETIN_TOOLBAR_ICONS,
} from '../data/bulletinData';

// ========================================
// STYLES
// ========================================

const styles = {
  container: {
    padding: 24,
    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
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
  toolbarWrapper: {
    display: 'flex',
    gap: 4,
  },
  toolbarBtn: {
    position: 'relative',
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    width: 30,
    height: 30,
    border: '1px solid #d1d5db',
    borderRadius: 4,
    background: '#fff',
    cursor: 'pointer',
    color: '#6b7280',
    padding: 0,
    transition: 'border-color 0.15s, background 0.15s',
  },
  tooltipText: {
    visibility: 'hidden',
    position: 'absolute',
    bottom: '100%',
    left: '50%',
    transform: 'translateX(-50%)',
    background: '#1f2937',
    color: '#fff',
    fontSize: 11,
    padding: '4px 8px',
    borderRadius: 4,
    whiteSpace: 'nowrap',
    marginBottom: 4,
    zIndex: 10,
    pointerEvents: 'none',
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
    flexWrap: 'wrap',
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
  warningBanner: {
    background: '#fffbeb',
    borderLeft: '4px solid #ef4444',
    borderRadius: 6,
    padding: '14px 18px',
    marginBottom: 20,
  },
  warningTitle: {
    fontSize: 13,
    fontWeight: 700,
    color: '#92400e',
    marginBottom: 8,
    display: 'flex',
    alignItems: 'center',
    gap: 6,
  },
  warningItem: {
    fontSize: 12,
    color: '#92400e',
    lineHeight: 1.6,
    marginBottom: 4,
  },
  // Modal overlay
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
    padding: '28px 32px',
    maxWidth: 520,
    width: '90%',
    boxShadow: '0 8px 32px rgba(0,0,0,0.18)',
  },
  modalTitle: {
    fontSize: 14,
    fontWeight: 700,
    color: '#1a2b3c',
    marginBottom: 14,
    lineHeight: 1.5,
  },
  modalItem: {
    fontSize: 13,
    color: '#374151',
    lineHeight: 1.6,
    marginBottom: 4,
  },
  modalActions: {
    display: 'flex',
    justifyContent: 'flex-end',
    gap: 10,
    marginTop: 20,
  },
  btnModalOk: {
    padding: '8px 24px',
    background: '#b8860b',
    color: '#fff',
    border: 'none',
    borderRadius: 6,
    fontSize: 13,
    fontWeight: 600,
    cursor: 'pointer',
  },
  // Section
  sectionTitle: {
    fontSize: 13,
    fontWeight: 700,
    color: '#1a2b3c',
    margin: '0 0 12px',
    paddingBottom: 8,
    borderBottom: '1px solid #e2e5ea',
  },
  section: {
    marginBottom: 20,
  },
  fieldRow: {
    display: 'flex',
    alignItems: 'center',
    gap: 12,
    flexWrap: 'wrap',
    marginBottom: 12,
  },
  fieldLabel: {
    fontSize: 12,
    fontWeight: 600,
    color: '#4b5563',
    whiteSpace: 'nowrap',
  },
  fieldInput: {
    padding: '8px 10px',
    border: '1px solid #d1d5db',
    borderRadius: 6,
    fontSize: 13,
    color: '#1a2b3c',
    background: '#fff',
    transition: 'border-color 0.15s',
  },
  fieldSelect: {
    padding: '8px 10px',
    border: '1px solid #d1d5db',
    borderRadius: 6,
    fontSize: 13,
    color: '#1a2b3c',
    background: '#fff',
  },
  helpIcon: {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    width: 16,
    height: 16,
    borderRadius: '50%',
    border: '1px solid #9ca3af',
    fontSize: 10,
    color: '#9ca3af',
    cursor: 'help',
    marginLeft: 4,
    fontWeight: 600,
    lineHeight: 1,
    flexShrink: 0,
  },
  twoColumn: {
    display: 'flex',
    gap: 24,
    alignItems: 'flex-start',
  },
  columnLeft: {
    flex: '0 0 320px',
    display: 'flex',
    flexDirection: 'column',
    gap: 12,
  },
  columnRight: {
    flex: 1,
    minWidth: 0,
  },
  inputWithUnit: {
    display: 'flex',
    alignItems: 'center',
    gap: 6,
  },
  unitLabel: {
    fontSize: 12,
    color: '#6b7280',
  },
  tableInput: {
    padding: '6px 8px',
    border: '1px solid #d1d5db',
    borderRadius: 4,
    fontSize: 13,
    color: '#1a2b3c',
    background: '#fff',
    width: 100,
    textAlign: 'right',
  },
  elementLabel: {
    display: 'flex',
    alignItems: 'center',
    gap: 4,
    fontSize: 12,
    color: '#374151',
  },
  periodeNote: {
    display: 'flex',
    alignItems: 'center',
    gap: 8,
    fontSize: 12,
    color: '#6b7280',
    marginTop: 4,
  },
  readOnlyText: {
    fontSize: 13,
    color: '#1a2b3c',
    fontWeight: 500,
  },
  // Bulletin table (vue clarifiee / detaillee)
  bulletinTableHeader: {
    background: '#1a3c34',
    color: '#fff',
  },
  bulletinTh: {
    padding: '10px 12px',
    fontSize: 11,
    fontWeight: 600,
    color: '#fff',
    textAlign: 'left',
    borderBottom: '1px solid #1a3c34',
  },
  bulletinTd: {
    padding: '8px 12px',
    fontSize: 12,
    color: '#374151',
    borderBottom: '1px solid #f3f4f6',
  },
  bulletinFilterInput: {
    padding: '5px 8px',
    border: '1px solid #d1d5db',
    borderRadius: 4,
    fontSize: 12,
    width: '100%',
    color: '#1a2b3c',
    background: '#fff',
  },
  separatorRow: {
    height: 6,
    background: '#f3f4f6',
  },
  totalRow: {
    fontWeight: 700,
    color: '#1a2b3c',
  },
  sectionRow: {
    fontWeight: 700,
    color: '#1a2b3c',
    background: '#f8fafc',
    textTransform: 'uppercase',
    fontSize: 11,
    letterSpacing: '0.3px',
  },
  // Congés table with dark header
  congesHeader: {
    background: '#1a3c34',
    color: '#fff',
  },
  congesTh: {
    padding: '8px 12px',
    fontSize: 11,
    fontWeight: 600,
    color: '#fff',
    textAlign: 'center',
    borderBottom: '1px solid #1a3c34',
  },
  // Scroll to top
  scrollToTop: {
    position: 'fixed',
    bottom: 24,
    right: 24,
    width: 40,
    height: 40,
    borderRadius: '50%',
    background: '#00815d',
    color: '#fff',
    border: 'none',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    boxShadow: '0 2px 8px rgba(0,0,0,0.2)',
    zIndex: 100,
    transition: 'background 0.15s',
  },
  // Comment input row
  commentRow: {
    display: 'flex',
    alignItems: 'center',
    gap: 8,
    marginBottom: 8,
  },
  commentInput: {
    flex: 1,
    padding: '8px 10px',
    border: '1px solid #d1d5db',
    borderRadius: 6,
    fontSize: 13,
    color: '#1a2b3c',
    background: '#fff',
  },
};

// ========================================
// COMPOSANT PRINCIPAL
// ========================================

function BulletinSalarie({ salaries = [], etablissements = [] }) {
  // --- View mode ---
  const [viewMode, setViewMode] = useState('edit');

  // --- Etat salarie selectionne ---
  const [selectedSalarieIndex, setSelectedSalarieIndex] = useState(
    salaries.length > 0 ? '0' : ''
  );

  // --- Etat filtre ---
  const [filtreActif, setFiltreActif] = useState(false);

  // --- Warning modal ---
  const [showWarningModal, setShowWarningModal] = useState(false);

  // Show warning modal on first load
  useEffect(() => {
    setShowWarningModal(true);
  }, []);

  // --- Etat periode du bulletin ---
  const [periodeDu, setPeriodeDu] = useState('2026-01-01');
  const [periodeAu, setPeriodeAu] = useState('2026-01-31');
  const [paiementLe, setPaiementLe] = useState('2026-01-31');
  const [modePaiement, setModePaiement] = useState('Virement');
  const [virementRealise, setVirementRealise] = useState(false);

  // --- Etat remuneration ---
  const [horaireMensuel, setHoraireMensuel] = useState('151,670');
  const [salaireMensuel, setSalaireMensuel] = useState('0,00');

  // --- Etat elements de remuneration ---
  const [elementsValues, setElementsValues] = useState(() => {
    const initial = {};
    ELEMENTS_REMUNERATION.forEach((el) => {
      initial[el.id] = el.defaultValue;
    });
    return initial;
  });

  // --- Etat valeurs de reference ---
  const [valeursRefValues, setValeursRefValues] = useState(() => {
    const initial = {};
    VALEURS_REFERENCE.forEach((el) => {
      initial[el.id] = el.defaultValue;
    });
    return initial;
  });

  // --- Etat egalite FH ---
  const [egaliteFhValues, setEgaliteFhValues] = useState(() => {
    const initial = {};
    EGALITE_FH_FIELDS.forEach((el) => {
      initial[el.id] = el.defaultValue;
    });
    return initial;
  });

  // --- Etat commentaires ---
  const [commentHaut1, setCommentHaut1] = useState('');
  const [commentHaut2, setCommentHaut2] = useState('');
  const [commentPied1, setCommentPied1] = useState('');
  const [commentPied2, setCommentPied2] = useState('');
  const [reportHaut1, setReportHaut1] = useState(false);
  const [reportHaut2, setReportHaut2] = useState(false);
  const [reportPied1, setReportPied1] = useState(false);
  const [reportPied2, setReportPied2] = useState(false);

  // --- Etat filtres bulletin (clarifiee/detaillee) ---
  const [filterCode, setFilterCode] = useState('');
  const [filterLibelle, setFilterLibelle] = useState('');

  // --- Hover tooltip state ---
  const [hoveredIcon, setHoveredIcon] = useState(null);

  const handleElementChange = (id, value) => {
    setElementsValues((prev) => ({ ...prev, [id]: value }));
  };

  const handleValeurRefChange = (id, value) => {
    setValeursRefValues((prev) => ({ ...prev, [id]: value }));
  };

  const handleEgaliteFhChange = (id, value) => {
    setEgaliteFhValues((prev) => ({ ...prev, [id]: value }));
  };

  // Formatage du nom pour le dropdown
  const formatSalarieName = (s, index) => {
    const code = String(index + 1).padStart(4, '0');
    const nom = s.identite?.nom || s.nom || '';
    const prenom = s.identite?.prenom || s.prenom || '';
    return `${code} - ${nom.toUpperCase()} ${prenom}`;
  };

  // Format date for display
  const formatDateDisplay = (dateStr) => {
    if (!dateStr) return '';
    const parts = dateStr.split('-');
    if (parts.length === 3) return `${parts[2]}/${parts[1]}/${parts[0]}`;
    return dateStr;
  };

  // Dynamic year for "Vue XXXX" button
  const vueAnneeLabel = `Vue ${new Date().getFullYear() + 1}`;

  // ========================================
  // RENDER: COMMON HEADER
  // ========================================

  const renderHeader = () => (
    <>
      {/* Breadcrumb */}
      <div style={styles.breadcrumb}>
        <span>Bulletins</span>
        <span style={{ margin: '0 6px' }}>/</span>
        <span style={styles.breadcrumbActive}>Bulletin du salarié</span>
      </div>

      {/* Barre selection salarie */}
      <div style={styles.selectorBar}>
        <label style={styles.selectorLabel}>Salarié :</label>
        <select
          value={selectedSalarieIndex}
          onChange={(e) => setSelectedSalarieIndex(e.target.value)}
          style={styles.selectorDropdown}
        >
          <option value="">Sélectionnez...</option>
          {salaries.map((s, i) => (
            <option key={i} value={String(i)}>
              {formatSalarieName(s, i)}
            </option>
          ))}
        </select>

        {/* Toolbar icons */}
        <div style={styles.toolbarWrapper}>
          {BULLETIN_TOOLBAR_ICONS.map((item) => (
            <button
              key={item.icon}
              type="button"
              style={styles.toolbarBtn}
              onMouseEnter={() => setHoveredIcon(item.icon)}
              onMouseLeave={() => setHoveredIcon(null)}
            >
              <Icon name={item.icon} size="sm" />
              <span
                style={{
                  ...styles.tooltipText,
                  visibility: hoveredIcon === item.icon ? 'visible' : 'hidden',
                }}
              >
                {item.tooltip}
              </span>
            </button>
          ))}
        </div>

        {/* Filtre */}
        <div style={styles.filterGroup}>
          <input
            type="checkbox"
            checked={filtreActif}
            onChange={(e) => setFiltreActif(e.target.checked)}
            id="bulletin-filtre"
          />
          <label htmlFor="bulletin-filtre" style={{ cursor: 'pointer' }}>
            Filtre :
          </label>
          <span style={{ color: '#9ca3af' }}>Aucun</span>
        </div>
      </div>
    </>
  );

  // ========================================
  // RENDER: WARNING MODAL
  // ========================================

  const renderWarningModal = () => {
    if (!showWarningModal) return null;
    return (
      <div style={styles.modalOverlay}>
        <div style={styles.modalCard}>
          <div style={styles.modalTitle}>
            Attention ! Le contrôle de cet établissement a détecté les erreurs ou anomalies suivantes :
          </div>
          {ERREURS_CONTROLE_ETABLISSEMENT.map((err, i) => (
            <div key={i} style={styles.modalItem}>
              - {err}
            </div>
          ))}
          <div style={styles.modalActions}>
            <button
              type="button"
              style={styles.btnOutline}
              onClick={() => setShowWarningModal(false)}
            >
              Annuler
            </button>
            <button
              type="button"
              style={styles.btnModalOk}
              onClick={() => setShowWarningModal(false)}
            >
              OK
            </button>
          </div>
        </div>
      </div>
    );
  };

  // ========================================
  // RENDER: PERIODE DU BULLETIN
  // ========================================

  const renderPeriode = (readOnly) => (
    <div style={styles.section} className="wizard-form-section">
      <h4 style={styles.sectionTitle}>Période du bulletin</h4>

      {readOnly ? (
        <div style={styles.fieldRow}>
          <span style={styles.fieldLabel}>Du</span>
          <span style={styles.readOnlyText}>{formatDateDisplay(periodeDu)}</span>

          <span style={styles.fieldLabel}>au</span>
          <span style={styles.readOnlyText}>{formatDateDisplay(periodeAu)}</span>

          <span style={styles.fieldLabel}>Paiement, le</span>
          <span style={styles.readOnlyText}>{formatDateDisplay(paiementLe)}</span>

          <span style={styles.fieldLabel}>Par</span>
          <span style={styles.readOnlyText}>{modePaiement}</span>

          <span style={styles.readOnlyText}>
            {virementRealise ? 'Virement réalisé' : ''}
          </span>
        </div>
      ) : (
        <>
          <div style={styles.fieldRow}>
            <span style={styles.fieldLabel}>Du</span>
            <input
              type="date"
              value={periodeDu}
              onChange={(e) => setPeriodeDu(e.target.value)}
              style={{ ...styles.fieldInput, width: 150 }}
            />

            <span style={styles.fieldLabel}>au</span>
            <input
              type="date"
              value={periodeAu}
              onChange={(e) => setPeriodeAu(e.target.value)}
              style={{ ...styles.fieldInput, width: 150 }}
            />

            <span style={styles.fieldLabel}>Paiement, le</span>
            <input
              type="date"
              value={paiementLe}
              onChange={(e) => setPaiementLe(e.target.value)}
              style={{ ...styles.fieldInput, width: 150 }}
            />

            <span style={styles.fieldLabel}>Par</span>
            <select
              value={modePaiement}
              onChange={(e) => setModePaiement(e.target.value)}
              style={{ ...styles.fieldSelect, width: 130 }}
            >
              {MODES_PAIEMENT.map((mode) => (
                <option key={mode} value={mode}>
                  {mode}
                </option>
              ))}
            </select>

            <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <input
                type="checkbox"
                checked={virementRealise}
                onChange={(e) => setVirementRealise(e.target.checked)}
                id="virement-realise"
              />
              <label htmlFor="virement-realise" style={{ fontSize: 12, color: '#374151', cursor: 'pointer' }}>
                Virement réalisé
              </label>
            </div>
          </div>

          <div style={styles.periodeNote}>
            <span>Pour créer un bulletin sur le mois suivant, cliquez sur :</span>
            <button type="button" style={{ ...styles.btnOutline, padding: '5px 12px', fontSize: 12 }}>
              Changer de période
            </button>
            <Icon name="info" size="sm" style={{ color: '#9ca3af', cursor: 'help' }} />
          </div>
        </>
      )}
    </div>
  );

  // ========================================
  // RENDER: CONGES ET ABSENCES
  // ========================================

  const renderConges = (useColoredHeader) => (
    <div style={styles.section} className="wizard-form-section">
      <h4 style={styles.sectionTitle}>Congés et absences du mois</h4>

      <div style={styles.twoColumn}>
        {/* Left: absences */}
        <div style={styles.columnLeft}>
          <div style={{ fontSize: 12, fontWeight: 600, color: '#4b5563', marginBottom: 8 }}>
            Liste des absences du mois
          </div>
          <div style={{ fontSize: 12, color: '#9ca3af', fontStyle: 'italic' }}>
            Aucune absence.
          </div>
        </div>

        {/* Right: soldes */}
        <div style={styles.columnRight}>
          <table className="wizard-table" style={{ width: '100%' }}>
            <thead style={useColoredHeader ? styles.congesHeader : undefined}>
              <tr>
                <th style={useColoredHeader ? styles.congesTh : { textAlign: 'left' }}>Soldes</th>
                <th style={useColoredHeader ? { ...styles.congesTh, textAlign: 'center' } : { textAlign: 'center' }}>N-1</th>
                <th style={useColoredHeader ? { ...styles.congesTh, textAlign: 'center' } : { textAlign: 'center' }}>N</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td style={{ fontSize: 12, color: '#374151' }}>Acquis</td>
                <td style={{ textAlign: 'center', fontSize: 12 }}>0,00</td>
                <td style={{ textAlign: 'center', fontSize: 12 }}>2,50</td>
              </tr>
              <tr>
                <td style={{ fontSize: 12, color: '#374151' }}>Pris année</td>
                <td style={{ textAlign: 'center', fontSize: 12 }}>0,00</td>
                <td style={{ textAlign: 'center', fontSize: 12 }}>0,00</td>
              </tr>
              <tr>
                <td style={{ fontSize: 12, color: '#374151' }}>Reste à prendre</td>
                <td style={{ textAlign: 'center', fontSize: 12 }}>0,00</td>
                <td style={{ textAlign: 'center', fontSize: 12 }}>2,50</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );

  // ========================================
  // RENDER: CUMULS
  // ========================================

  const renderCumuls = () => (
    <div style={styles.section} className="wizard-form-section">
      <h4 style={styles.sectionTitle}>Cumuls</h4>

      <table className="wizard-table" style={{ width: '100%' }}>
        <thead>
          <tr>
            <th>Cumuls</th>
            <th style={{ textAlign: 'right' }}>Brut</th>
            <th style={{ textAlign: 'right' }}>Charges salariales</th>
            <th style={{ textAlign: 'right' }}>Charges patronales</th>
            <th style={{ textAlign: 'right' }}>Net à payer</th>
            <th style={{ textAlign: 'right' }}>Net Imposable</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td style={{ fontSize: 12, fontWeight: 600, color: '#374151' }}>De la période</td>
            <td style={{ textAlign: 'right', fontSize: 12 }}>0,00</td>
            <td style={{ textAlign: 'right', fontSize: 12 }}>0,00</td>
            <td style={{ textAlign: 'right', fontSize: 12 }}>0,00</td>
            <td style={{ textAlign: 'right', fontSize: 12 }}>0,00</td>
            <td style={{ textAlign: 'right', fontSize: 12 }}>0,00</td>
          </tr>
          <tr>
            <td style={{ fontSize: 12, fontWeight: 600, color: '#374151' }}>Annuel</td>
            <td style={{ textAlign: 'right', fontSize: 12 }}>0,00</td>
            <td style={{ textAlign: 'right', fontSize: 12 }}>0,00</td>
            <td style={{ textAlign: 'right', fontSize: 12 }}>0,00</td>
            <td style={{ textAlign: 'right', fontSize: 12 }}>0,00</td>
            <td style={{ textAlign: 'right', fontSize: 12 }}>0,00</td>
          </tr>
        </tbody>
      </table>
    </div>
  );

  // ========================================
  // RENDER: COMMENTAIRES
  // ========================================

  const renderCommentaires = (withReport) => (
    <>
      {/* Commentaires haut */}
      <div style={styles.section} className="wizard-form-section">
        <h4 style={styles.sectionTitle}>Commentaires haut de bulletin</h4>
        <div style={styles.commentRow}>
          <input
            type="text"
            value={commentHaut1}
            onChange={(e) => setCommentHaut1(e.target.value)}
            style={styles.commentInput}
            placeholder=""
          />
          {withReport && (
            <label style={{ display: 'flex', alignItems: 'center', gap: 4, fontSize: 12, color: '#4b5563', whiteSpace: 'nowrap' }}>
              <input
                type="checkbox"
                checked={reportHaut1}
                onChange={(e) => setReportHaut1(e.target.checked)}
              />
              Report
            </label>
          )}
        </div>
        <div style={styles.commentRow}>
          <input
            type="text"
            value={commentHaut2}
            onChange={(e) => setCommentHaut2(e.target.value)}
            style={styles.commentInput}
            placeholder=""
          />
          {withReport && (
            <label style={{ display: 'flex', alignItems: 'center', gap: 4, fontSize: 12, color: '#4b5563', whiteSpace: 'nowrap' }}>
              <input
                type="checkbox"
                checked={reportHaut2}
                onChange={(e) => setReportHaut2(e.target.checked)}
              />
              Report
            </label>
          )}
        </div>
      </div>

      {/* Commentaires pied */}
      <div style={styles.section} className="wizard-form-section">
        <h4 style={styles.sectionTitle}>Commentaires en pied de bulletin</h4>
        <div style={styles.commentRow}>
          <input
            type="text"
            value={commentPied1}
            onChange={(e) => setCommentPied1(e.target.value)}
            style={styles.commentInput}
            placeholder=""
          />
          {withReport && (
            <label style={{ display: 'flex', alignItems: 'center', gap: 4, fontSize: 12, color: '#4b5563', whiteSpace: 'nowrap' }}>
              <input
                type="checkbox"
                checked={reportPied1}
                onChange={(e) => setReportPied1(e.target.checked)}
              />
              Report
            </label>
          )}
        </div>
        <div style={styles.commentRow}>
          <input
            type="text"
            value={commentPied2}
            onChange={(e) => setCommentPied2(e.target.value)}
            style={styles.commentInput}
            placeholder=""
          />
          {withReport && (
            <label style={{ display: 'flex', alignItems: 'center', gap: 4, fontSize: 12, color: '#4b5563', whiteSpace: 'nowrap' }}>
              <input
                type="checkbox"
                checked={reportPied2}
                onChange={(e) => setReportPied2(e.target.checked)}
              />
              Report
            </label>
          )}
        </div>
      </div>
    </>
  );

  // ========================================
  // RENDER: EDIT MODE
  // ========================================

  const renderEditMode = () => (
    <>
      {/* Action buttons */}
      <div style={styles.actionsRow}>
        {BULLETIN_ACTION_BUTTONS.map((btn) => {
          // Insert "Vue XXXX" button between vue-clarifiee and vue-detaillee
          const elements = [];

          if (btn.id === 'vue-clarifiee') {
            elements.push(
              <button
                key={btn.id}
                type="button"
                style={styles.btnOutline}
                onClick={() => setViewMode('clarifiee')}
              >
                {btn.label}
              </button>
            );
            elements.push(
              <button
                key="vue-annee"
                type="button"
                style={styles.btnOutline}
              >
                {vueAnneeLabel}
              </button>
            );
            return elements;
          }

          if (btn.id === 'vue-detaillee') {
            return (
              <button
                key={btn.id}
                type="button"
                style={styles.btnOutline}
                onClick={() => setViewMode('detaillee')}
              >
                {btn.label}
              </button>
            );
          }

          return (
            <button
              key={btn.id}
              type="button"
              style={btn.variant === 'solid' ? styles.btnSolid : styles.btnOutline}
            >
              {btn.label}
            </button>
          );
        })}
      </div>

      {/* Warning banner */}
      <div style={styles.warningBanner}>
        <div style={styles.warningTitle}>
          <Icon name="warning" size="sm" />
          Avertissements :
        </div>
        {AVERTISSEMENTS_BULLETIN.map((msg, i) => (
          <div key={i} style={styles.warningItem}>
            - {msg}
          </div>
        ))}
      </div>

      {/* Periode du bulletin */}
      {renderPeriode(false)}

      {/* Remuneration */}
      <div style={styles.section} className="wizard-form-section">
        <h4 style={styles.sectionTitle}>Rémunération</h4>

        <div style={styles.twoColumn}>
          {/* Left column */}
          <div style={styles.columnLeft}>
            <div className="wizard-form-group">
              <label style={styles.fieldLabel}>Horaire mensuel</label>
              <div style={styles.inputWithUnit}>
                <input
                  type="text"
                  value={horaireMensuel}
                  onChange={(e) => setHoraireMensuel(e.target.value)}
                  style={{ ...styles.fieldInput, width: 120, textAlign: 'right' }}
                />
                <span style={styles.unitLabel}>heures</span>
              </div>
            </div>

            <div className="wizard-form-group">
              <label style={styles.fieldLabel}>Salaire mensuel</label>
              <input
                type="text"
                value={salaireMensuel}
                onChange={(e) => setSalaireMensuel(e.target.value)}
                style={{ ...styles.fieldInput, width: 120, textAlign: 'right' }}
              />
            </div>

            <button type="button" style={{ ...styles.btnOutline, alignSelf: 'flex-start', marginTop: 8 }}>
              Net à payer souhaité ...
            </button>
          </div>

          {/* Right column - Elements table */}
          <div style={styles.columnRight}>
            <table className="wizard-table" style={{ width: '100%' }}>
              <thead>
                <tr>
                  <th>Élément</th>
                  <th style={{ width: 130, textAlign: 'right' }}>Valeur</th>
                </tr>
              </thead>
              <tbody>
                {ELEMENTS_REMUNERATION.map((el) => (
                  <tr key={el.id}>
                    <td>
                      <span style={styles.elementLabel}>
                        {el.label}
                        {el.hasHelp && (
                          <span style={styles.helpIcon} title={`Aide : ${el.label}`}>?</span>
                        )}
                      </span>
                    </td>
                    <td style={{ textAlign: 'right' }}>
                      <input
                        type="text"
                        value={elementsValues[el.id]}
                        onChange={(e) => handleElementChange(el.id, e.target.value)}
                        style={styles.tableInput}
                      />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Information remuneration temps plein */}
      <div style={styles.section} className="wizard-form-section">
        <h4 style={styles.sectionTitle}>Information rémunération temps plein</h4>

        <table className="wizard-table" style={{ width: '100%', marginBottom: 12 }}>
          <thead>
            <tr>
              <th>Élément</th>
              <th style={{ width: 40, textAlign: 'center' }}>Aide</th>
              <th style={{ width: 130, textAlign: 'right' }}>Valeur</th>
              <th style={{ width: 60, textAlign: 'center' }}>Unité</th>
            </tr>
          </thead>
        </table>

        <WizardAccordion title={<span style={{ display: 'flex', alignItems: 'center', gap: 4 }}>Valeurs de référence <span style={styles.helpIcon}>?</span></span>} defaultOpen>
          <table className="wizard-table" style={{ width: '100%' }}>
            <tbody>
              {VALEURS_REFERENCE.map((el) => (
                <tr key={el.id}>
                  <td>
                    <span style={styles.elementLabel}>
                      {el.label}
                      {el.hasHelp && (
                        <span style={styles.helpIcon} title={`Aide : ${el.label}`}>?</span>
                      )}
                    </span>
                  </td>
                  <td style={{ textAlign: 'right', width: 130 }}>
                    <input
                      type="text"
                      value={valeursRefValues[el.id]}
                      onChange={(e) => handleValeurRefChange(el.id, e.target.value)}
                      style={styles.tableInput}
                    />
                  </td>
                  <td style={{ textAlign: 'center', width: 60, fontSize: 12, color: '#6b7280' }}>
                    {el.unite}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </WizardAccordion>
      </div>

      {/* Egalite Femmes/Hommes */}
      <div style={styles.section} className="wizard-form-section">
        <h4 style={styles.sectionTitle}>Égalité Femmes/Hommes</h4>

        <table className="wizard-table" style={{ width: '100%', marginBottom: 12 }}>
          <thead>
            <tr>
              <th>Élément</th>
              <th style={{ width: 40, textAlign: 'center' }}>Aide</th>
              <th style={{ width: 130, textAlign: 'right' }}>Valeur</th>
              <th style={{ width: 60, textAlign: 'center' }}>Unité</th>
            </tr>
          </thead>
        </table>

        <WizardAccordion title="Égalité Femmes / Hommes">
          <table className="wizard-table" style={{ width: '100%' }}>
            <tbody>
              {EGALITE_FH_FIELDS.map((el) => (
                <tr key={el.id}>
                  <td>
                    <span style={styles.elementLabel}>
                      {el.label}
                    </span>
                  </td>
                  <td style={{ textAlign: 'right', width: 160 }}>
                    {el.type === 'text' ? (
                      <input
                        type="text"
                        value={egaliteFhValues[el.id]}
                        onChange={(e) => handleEgaliteFhChange(el.id, e.target.value)}
                        style={styles.tableInput}
                      />
                    ) : (
                      <select
                        value={egaliteFhValues[el.id]}
                        onChange={(e) => handleEgaliteFhChange(el.id, e.target.value)}
                        style={{ ...styles.fieldSelect, width: 100 }}
                      >
                        {el.options.map((opt) => (
                          <option key={opt} value={opt}>{opt}</option>
                        ))}
                      </select>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </WizardAccordion>
      </div>

      {/* Conges et absences */}
      {renderConges(false)}

      {/* Cumuls */}
      {renderCumuls()}

      {/* Commentaires with Report checkboxes */}
      {renderCommentaires(true)}
    </>
  );

  // ========================================
  // RENDER: VUE CLARIFIEE MODE
  // ========================================

  const renderVueClarifiee = () => (
    <>
      {/* Action buttons */}
      <div style={styles.actionsRow}>
        <button
          type="button"
          style={styles.btnSolid}
        >
          Imprimer
        </button>
        <button
          type="button"
          style={styles.btnOutline}
          onClick={() => setViewMode('edit')}
        >
          Retour
        </button>
      </div>

      {/* Periode read-only */}
      {renderPeriode(true)}

      {/* Lignes du bulletin */}
      <div style={styles.section} className="wizard-form-section">
        <h4 style={styles.sectionTitle}>Lignes du bulletin</h4>

        <table style={{ width: '100%', borderCollapse: 'collapse', border: '1px solid #e2e5ea', borderRadius: 6, overflow: 'hidden' }}>
          <thead>
            <tr style={styles.bulletinTableHeader}>
              <th style={{ ...styles.bulletinTh, width: 80 }}>Code</th>
              <th style={styles.bulletinTh}>Libellé</th>
              <th style={{ ...styles.bulletinTh, width: 90, textAlign: 'right' }}>Base</th>
              <th style={{ ...styles.bulletinTh, width: 90, textAlign: 'right' }}>Taux sal.</th>
              <th style={{ ...styles.bulletinTh, width: 100, textAlign: 'right' }}>Montant sal.</th>
              <th style={{ ...styles.bulletinTh, width: 90, textAlign: 'right' }}>Taux pat.</th>
              <th style={{ ...styles.bulletinTh, width: 100, textAlign: 'right' }}>Montant pat.</th>
            </tr>
            {/* Filter row */}
            <tr style={{ background: '#f9fafb' }}>
              <td style={{ padding: '4px 8px' }}>
                <input
                  type="text"
                  value={filterCode}
                  onChange={(e) => setFilterCode(e.target.value)}
                  style={styles.bulletinFilterInput}
                  placeholder=""
                />
              </td>
              <td style={{ padding: '4px 8px' }}>
                <input
                  type="text"
                  value={filterLibelle}
                  onChange={(e) => setFilterLibelle(e.target.value)}
                  style={styles.bulletinFilterInput}
                  placeholder=""
                />
              </td>
              <td colSpan={5}></td>
            </tr>
          </thead>
          <tbody>
            {LIGNES_BULLETIN_CLARIFIEE.map((ligne, i) => {
              if (ligne.isSeparator) {
                return (
                  <tr key={`sep-${i}`}>
                    <td colSpan={7} style={styles.separatorRow}></td>
                  </tr>
                );
              }

              const rowStyle = ligne.isTotal ? styles.totalRow : {};

              return (
                <tr key={i}>
                  <td style={{ ...styles.bulletinTd, ...rowStyle }}>{ligne.code || ''}</td>
                  <td style={{ ...styles.bulletinTd, ...rowStyle }}>{ligne.libelle || ''}</td>
                  <td style={{ ...styles.bulletinTd, ...rowStyle, textAlign: 'right' }}>{ligne.base || ''}</td>
                  <td style={{ ...styles.bulletinTd, ...rowStyle, textAlign: 'right' }}>{ligne.tauxSal || ''}</td>
                  <td style={{ ...styles.bulletinTd, ...rowStyle, textAlign: 'right' }}>{ligne.montantSal || ''}</td>
                  <td style={{ ...styles.bulletinTd, ...rowStyle, textAlign: 'right' }}>{ligne.tauxPat || ''}</td>
                  <td style={{ ...styles.bulletinTd, ...rowStyle, textAlign: 'right' }}>{ligne.montantPat || ''}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Conges, Cumuls, Commentaires (without Report) */}
      {renderConges(false)}
      {renderCumuls()}
      {renderCommentaires(false)}
    </>
  );

  // ========================================
  // RENDER: VUE DETAILLEE MODE
  // ========================================

  const renderVueDetaillee = () => (
    <>
      {/* Action buttons */}
      <div style={styles.actionsRow}>
        <button
          type="button"
          style={styles.btnOutline}
          onClick={() => setViewMode('edit')}
        >
          Retour
        </button>
      </div>

      {/* Periode read-only */}
      {renderPeriode(true)}

      {/* Lignes du bulletin */}
      <div style={styles.section} className="wizard-form-section">
        <h4 style={styles.sectionTitle}>Lignes du bulletin</h4>

        <table style={{ width: '100%', borderCollapse: 'collapse', border: '1px solid #e2e5ea', borderRadius: 6, overflow: 'hidden' }}>
          <thead>
            <tr style={styles.bulletinTableHeader}>
              <th style={{ ...styles.bulletinTh, width: 80 }}>Code</th>
              <th style={styles.bulletinTh}>Libellé</th>
              <th style={{ ...styles.bulletinTh, width: 90, textAlign: 'right' }}>Base</th>
              <th style={{ ...styles.bulletinTh, width: 90, textAlign: 'right' }}>Taux salarial</th>
              <th style={{ ...styles.bulletinTh, width: 100, textAlign: 'right' }}>Montant salarial</th>
              <th style={{ ...styles.bulletinTh, width: 90, textAlign: 'right' }}>Taux patronal</th>
              <th style={{ ...styles.bulletinTh, width: 100, textAlign: 'right' }}>Montant patronal</th>
              <th style={{ ...styles.bulletinTh, width: 100, textAlign: 'right' }}>Cumul annuel</th>
            </tr>
            {/* Filter row */}
            <tr style={{ background: '#f9fafb' }}>
              <td style={{ padding: '4px 8px' }}>
                <input
                  type="text"
                  value={filterCode}
                  onChange={(e) => setFilterCode(e.target.value)}
                  style={styles.bulletinFilterInput}
                  placeholder=""
                />
              </td>
              <td style={{ padding: '4px 8px' }}>
                <input
                  type="text"
                  value={filterLibelle}
                  onChange={(e) => setFilterLibelle(e.target.value)}
                  style={styles.bulletinFilterInput}
                  placeholder=""
                />
              </td>
              <td colSpan={6}></td>
            </tr>
          </thead>
          <tbody>
            {LIGNES_BULLETIN_DETAILLEE.map((ligne, i) => {
              if (ligne.isSeparator) {
                return (
                  <tr key={`sep-${i}`}>
                    <td colSpan={8} style={styles.separatorRow}></td>
                  </tr>
                );
              }

              if (ligne.isSection) {
                return (
                  <tr key={`sec-${i}`}>
                    <td colSpan={8} style={{ ...styles.bulletinTd, ...styles.sectionRow }}>
                      {ligne.libelle}
                    </td>
                  </tr>
                );
              }

              const rowStyle = ligne.isTotal ? styles.totalRow : {};

              return (
                <tr key={i}>
                  <td style={{ ...styles.bulletinTd, ...rowStyle }}>{ligne.code || ''}</td>
                  <td style={{ ...styles.bulletinTd, ...rowStyle }}>{ligne.libelle || ''}</td>
                  <td style={{ ...styles.bulletinTd, ...rowStyle, textAlign: 'right' }}>{ligne.base || ''}</td>
                  <td style={{ ...styles.bulletinTd, ...rowStyle, textAlign: 'right' }}>{ligne.tauxSal || ''}</td>
                  <td style={{ ...styles.bulletinTd, ...rowStyle, textAlign: 'right' }}>{ligne.montantSal || ''}</td>
                  <td style={{ ...styles.bulletinTd, ...rowStyle, textAlign: 'right' }}>{ligne.tauxPat || ''}</td>
                  <td style={{ ...styles.bulletinTd, ...rowStyle, textAlign: 'right' }}>{ligne.montantPat || ''}</td>
                  <td style={{ ...styles.bulletinTd, ...rowStyle, textAlign: 'right' }}>{ligne.cumulAnnuel || ''}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Conges with colored header, Cumuls, Commentaires (without Report) */}
      {renderConges(true)}
      {renderCumuls()}
      {renderCommentaires(false)}

      {/* Scroll to top button */}
      <button
        type="button"
        style={styles.scrollToTop}
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        title="Retour en haut"
      >
        <Icon name="chevron-up" size="sm" />
      </button>
    </>
  );

  // ========================================
  // MAIN RENDER
  // ========================================

  return (
    <div style={styles.container}>
      {/* Warning modal */}
      {renderWarningModal()}

      {/* Common header */}
      {renderHeader()}

      {/* View modes */}
      {viewMode === 'edit' && renderEditMode()}
      {viewMode === 'clarifiee' && renderVueClarifiee()}
      {viewMode === 'detaillee' && renderVueDetaillee()}
    </div>
  );
}

export default BulletinSalarie;
