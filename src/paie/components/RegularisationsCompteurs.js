import React, { useState, useMemo } from 'react';
import Icon from '../../dashboard/Icon';

// ========================================
// CONSTANTES
// ========================================

const COMPTEURS_OPTIONS = [
  { value: 'conges_payes', label: 'Congés payés' },
  { value: 'rtt', label: 'RTT' },
  { value: 'recuperation', label: 'Récupération' },
];

const ITEMS_PER_PAGE_OPTIONS = [10, 25, 50, 100];

// ========================================
// STYLES
// ========================================

const styles = {
  container: {
    padding: 24,
  },
  breadcrumb: {
    fontSize: 12,
    color: '#64748b',
    marginBottom: 12,
    display: 'flex',
    alignItems: 'center',
    gap: 6,
  },
  breadcrumbLink: {
    color: '#00815d',
    cursor: 'pointer',
    textDecoration: 'none',
  },
  breadcrumbSeparator: {
    color: '#94a3b8',
  },
  breadcrumbCurrent: {
    color: '#475569',
  },
  titleRow: {
    display: 'flex',
    alignItems: 'center',
    gap: 8,
    marginBottom: 12,
  },
  title: {
    fontSize: 18,
    fontWeight: 700,
    color: '#1a2b3c',
    margin: 0,
  },
  infoText: {
    fontSize: 13,
    color: '#6b7280',
    marginBottom: 16,
  },
  filterRow: {
    display: 'flex',
    alignItems: 'center',
    gap: 12,
    marginBottom: 16,
  },
  filterLabel: {
    fontSize: 13,
    fontWeight: 500,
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
  btnRow: {
    display: 'flex',
    justifyContent: 'flex-end',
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
  },
  tableWrapper: {
    overflowX: 'auto',
    border: '1px solid #e2e5ea',
    borderRadius: 6,
  },
  thCell: {
    background: '#1a3c34',
    color: '#fff',
    fontSize: 12,
    fontWeight: 600,
    padding: '10px 8px',
    textAlign: 'left',
    whiteSpace: 'nowrap',
    borderRight: '1px solid rgba(255,255,255,0.1)',
  },
  filterCellRow: {
    background: '#f8fafc',
  },
  filterCell: {
    padding: '4px 6px',
    background: '#f8fafc',
  },
  filterInputWithIcon: {
    display: 'flex',
    alignItems: 'center',
    gap: 4,
    background: '#fff',
    border: '1px solid #e2e8f0',
    borderRadius: 3,
    padding: '0 6px',
  },
  filterInput: {
    width: '100%',
    fontSize: 12,
    border: 'none',
    background: 'transparent',
    padding: '4px 6px',
    boxSizing: 'border-box',
    outline: 'none',
  },
  pagination: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 12,
    fontSize: 12,
    color: '#64748b',
    flexWrap: 'wrap',
    gap: 12,
  },
  paginationSelect: {
    fontSize: 12,
    padding: '2px 6px',
    borderRadius: 3,
    border: '1px solid #d1d5db',
  },
  // Modal / Wizard
  overlay: {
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
  wizardModal: {
    background: '#fff',
    borderRadius: 8,
    width: '95%',
    maxWidth: 1100,
    maxHeight: '90vh',
    overflow: 'hidden',
    display: 'flex',
    flexDirection: 'column',
    boxShadow: '0 8px 32px rgba(0,0,0,0.18)',
  },
  wizardHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '16px 24px',
    borderBottom: '1px solid #e2e8f0',
  },
  wizardHeaderTitle: {
    fontSize: 16,
    fontWeight: 600,
    color: '#1a2b3c',
    margin: 0,
  },
  wizardCloseBtn: {
    background: 'none',
    border: 'none',
    fontSize: 20,
    cursor: 'pointer',
    color: '#64748b',
    padding: 4,
    lineHeight: 1,
  },
  wizardBody: {
    display: 'flex',
    flex: 1,
    overflow: 'hidden',
  },
  // Sidebar stepper
  wizardSidebar: {
    width: 200,
    minWidth: 200,
    background: '#f8fafc',
    borderRight: '1px solid #e2e8f0',
    padding: '24px 16px',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'flex-start',
  },
  stepItem: {
    display: 'flex',
    alignItems: 'center',
    gap: 10,
    padding: '8px 0',
  },
  stepCircle: {
    width: 28,
    height: 28,
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: 13,
    fontWeight: 700,
    flexShrink: 0,
  },
  stepCircleActive: {
    background: '#00815d',
    color: '#fff',
  },
  stepCircleCompleted: {
    background: '#00815d',
    color: '#fff',
  },
  stepCircleInactive: {
    background: '#e2e8f0',
    color: '#94a3b8',
  },
  stepLabel: {
    fontSize: 13,
    fontWeight: 500,
  },
  stepLabelActive: {
    color: '#1a2b3c',
  },
  stepLabelInactive: {
    color: '#94a3b8',
  },
  stepConnector: {
    width: 2,
    height: 32,
    marginLeft: 13,
  },
  stepConnectorDotted: {
    borderLeft: '2px dotted #cbd5e1',
  },
  stepConnectorSolid: {
    borderLeft: '2px solid #00815d',
  },
  // Wizard content
  wizardContent: {
    flex: 1,
    padding: 24,
    overflowY: 'auto',
    display: 'flex',
    flexDirection: 'column',
  },
  wizardText: {
    fontSize: 13,
    color: '#475569',
    marginBottom: 20,
    lineHeight: 1.5,
  },
  formGroup: {
    marginBottom: 16,
  },
  formLabel: {
    fontSize: 13,
    fontWeight: 500,
    color: '#374151',
    marginBottom: 6,
    display: 'block',
  },
  formSelect: {
    fontSize: 13,
    padding: '8px 12px',
    borderRadius: 4,
    border: '1px solid #d1d5db',
    minWidth: 280,
    color: '#1a2b3c',
    background: '#fff',
  },
  wizardFooter: {
    display: 'flex',
    justifyContent: 'flex-end',
    gap: 8,
    marginTop: 'auto',
    paddingTop: 20,
  },
  wizardFooterBetween: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 'auto',
    paddingTop: 20,
  },
  // Step 2 table
  step2ThCell: {
    background: '#1a3c34',
    color: '#fff',
    fontSize: 11,
    fontWeight: 600,
    padding: '8px 6px',
    textAlign: 'center',
    whiteSpace: 'nowrap',
    borderRight: '1px solid rgba(255,255,255,0.1)',
  },
  step2FilterCell: {
    padding: '4px 6px',
    background: '#f8fafc',
  },
  readOnlyRow: {
    background: '#f8fafc',
  },
  readOnlyCell: {
    fontSize: 12,
    padding: '6px 6px',
    color: '#64748b',
    textAlign: 'center',
    borderBottom: '1px solid #f1f5f9',
  },
  editableCell: {
    fontSize: 12,
    padding: '4px 6px',
    textAlign: 'center',
    borderBottom: '1px solid #e2e8f0',
  },
  editableInput: {
    border: '1px solid #d1d5db',
    borderRadius: 3,
    width: 60,
    textAlign: 'center',
    fontSize: 12,
    padding: '4px 4px',
    boxSizing: 'border-box',
  },
  identityCell: {
    fontSize: 12,
    padding: '6px 6px',
    color: '#334155',
    textAlign: 'left',
    borderBottom: '1px solid #f1f5f9',
    whiteSpace: 'nowrap',
  },
};

// ========================================
// COMPOSANT PRINCIPAL
// ========================================

function RegularisationsCompteurs({ salaries = [], etablissements = [] }) {
  // --- Etat principal ---
  const [periodeFilter, setPeriodeFilter] = useState('mois_en_cours');
  const [filterCompteur, setFilterCompteur] = useState('');
  const [filterLibelle, setFilterLibelle] = useState('');
  const [filterPeriode, setFilterPeriode] = useState('');
  const [regularisations, setRegularisations] = useState([]);
  const [itemsPerPage, setItemsPerPage] = useState(25);
  const [currentPage, setCurrentPage] = useState(1);

  // --- Etat wizard ---
  const [showWizard, setShowWizard] = useState(false);
  const [wizardStep, setWizardStep] = useState(1);
  const [selectedCompteur, setSelectedCompteur] = useState('conges_payes');

  // --- Etat saisie step 2 ---
  const [step2FilterCode, setStep2FilterCode] = useState('');
  const [step2FilterNom, setStep2FilterNom] = useState('');
  const [step2FilterEtab, setStep2FilterEtab] = useState('');
  const [editValues, setEditValues] = useState(() => {
    const initial = {};
    salaries.forEach((_, i) => {
      initial[i] = {
        n2Acquis: '0.00',
        n2Pris: '0.00',
        n1Acquis: '0.00',
        n1Pris: '0.00',
        nAcquis: '2.50',
        nPris: '0.00',
      };
    });
    return initial;
  });

  // --- Filtrage table principale ---
  const filteredRegularisations = useMemo(() => {
    let list = [...regularisations];
    if (filterCompteur) {
      list = list.filter(r => r.compteur.toLowerCase().includes(filterCompteur.toLowerCase()));
    }
    if (filterLibelle) {
      list = list.filter(r => r.libelle.toLowerCase().includes(filterLibelle.toLowerCase()));
    }
    if (filterPeriode) {
      list = list.filter(r => r.periode.toLowerCase().includes(filterPeriode.toLowerCase()));
    }
    return list;
  }, [regularisations, filterCompteur, filterLibelle, filterPeriode]);

  const totalPages = Math.max(0, Math.ceil(filteredRegularisations.length / itemsPerPage));
  const safePage = totalPages > 0 ? Math.min(currentPage, totalPages) : 0;
  const startIdx = safePage > 0 ? (safePage - 1) * itemsPerPage : 0;
  const paginatedData = filteredRegularisations.slice(startIdx, startIdx + itemsPerPage);

  // --- Filtrage step 2 salaries ---
  const filteredSalaries = useMemo(() => {
    let list = salaries.map((s, i) => ({ ...s, _index: i }));
    if (step2FilterCode) {
      list = list.filter(s => {
        const code = String(s._index + 1).padStart(4, '0');
        return code.includes(step2FilterCode);
      });
    }
    if (step2FilterNom) {
      list = list.filter(s => {
        const nom = `${s.nom || s.identite?.nom || ''} ${s.prenom || s.identite?.prenom || ''}`.toLowerCase();
        return nom.includes(step2FilterNom.toLowerCase());
      });
    }
    if (step2FilterEtab) {
      list = list.filter(s => {
        const etab = s.etablissement_nom || etablissements[0]?.raison_sociale || '';
        return etab.toLowerCase().includes(step2FilterEtab.toLowerCase());
      });
    }
    return list;
  }, [salaries, etablissements, step2FilterCode, step2FilterNom, step2FilterEtab]);

  // --- Handlers ---
  const handleOpenWizard = () => {
    setShowWizard(true);
    setWizardStep(1);
    setSelectedCompteur('conges_payes');
    setStep2FilterCode('');
    setStep2FilterNom('');
    setStep2FilterEtab('');
    // Reset edit values
    const initial = {};
    salaries.forEach((_, i) => {
      initial[i] = {
        n2Acquis: '0.00',
        n2Pris: '0.00',
        n1Acquis: '0.00',
        n1Pris: '0.00',
        nAcquis: '2.50',
        nPris: '0.00',
      };
    });
    setEditValues(initial);
  };

  const handleCloseWizard = () => {
    setShowWizard(false);
    setWizardStep(1);
  };

  const handleNext = () => {
    setWizardStep(2);
  };

  const handlePrevious = () => {
    setWizardStep(1);
  };

  const handleEditChange = (rowIndex, field, value) => {
    setEditValues(prev => ({
      ...prev,
      [rowIndex]: {
        ...(prev[rowIndex] || { n2Acquis: '0.00', n2Pris: '0.00', n1Acquis: '0.00', n1Pris: '0.00', nAcquis: '2.50', nPris: '0.00' }),
        [field]: value,
      },
    }));
  };

  const handleTerminer = () => {
    const compteurLabel = COMPTEURS_OPTIONS.find(c => c.value === selectedCompteur)?.label || selectedCompteur;
    const newRegularisation = {
      compteur: compteurLabel,
      libelle: `Régularisation ${compteurLabel}`,
      periode: 'Janvier 2026',
    };
    setRegularisations(prev => [...prev, newRegularisation]);
    handleCloseWizard();
  };

  // --- Rendu ---
  return (
    <div style={styles.container}>
      {/* ======== BREADCRUMB ======== */}
      <div style={styles.breadcrumb}>
        <span style={styles.breadcrumbLink}>Bulletins</span>
        <span style={styles.breadcrumbSeparator}>/</span>
        <span style={styles.breadcrumbLink}>Régularisations</span>
        <span style={styles.breadcrumbSeparator}>/</span>
        <span style={styles.breadcrumbCurrent}>Régularisations compteurs congés</span>
      </div>

      {/* ======== TITRE ======== */}
      <div style={styles.titleRow}>
        <h2 style={styles.title}>Régularisations compteurs congés</h2>
        <Icon name="info" color="green" size="sm" style={{ cursor: 'pointer' }} />
      </div>

      {/* ======== INFO TEXT ======== */}
      <p style={styles.infoText}>
        Les compteurs affichés prennent en compte les valeurs du bulletin en cours si celui-ci est calculé.
      </p>

      {/* ======== FILTRE PERIODE ======== */}
      <div style={styles.filterRow}>
        <label style={styles.filterLabel}>Période de paie</label>
        <select
          value={periodeFilter}
          onChange={e => setPeriodeFilter(e.target.value)}
          style={styles.filterSelect}
        >
          <option value="mois_en_cours">Mois en cours</option>
          <option value="mois_precedent">Mois précédent</option>
          <option value="tous">Toutes les périodes</option>
        </select>
      </div>

      {/* ======== BOUTON AJOUTER ======== */}
      <div style={styles.btnRow}>
        <button type="button" style={styles.btnSolid} onClick={handleOpenWizard}>
          + Ajouter une régularisation
        </button>
      </div>

      {/* ======== TABLEAU PRINCIPAL ======== */}
      <div style={styles.tableWrapper}>
        <table className="wizard-table" style={{ width: '100%' }}>
          <thead>
            <tr>
              <th style={styles.thCell}>Compteur</th>
              <th style={styles.thCell}>Libellé</th>
              <th style={{ ...styles.thCell, borderRight: 'none' }}>Période de paie</th>
            </tr>
            {/* Ligne de filtres */}
            <tr style={styles.filterCellRow}>
              <th style={styles.filterCell}>
                <div style={styles.filterInputWithIcon}>
                  <Icon name="search" size="sm" style={{ color: '#9ca3af', flexShrink: 0 }} />
                  <input
                    type="text"
                    value={filterCompteur}
                    onChange={e => { setFilterCompteur(e.target.value); setCurrentPage(1); }}
                    style={styles.filterInput}
                    placeholder=""
                  />
                </div>
              </th>
              <th style={styles.filterCell}>
                <div style={styles.filterInputWithIcon}>
                  <Icon name="search" size="sm" style={{ color: '#9ca3af', flexShrink: 0 }} />
                  <input
                    type="text"
                    value={filterLibelle}
                    onChange={e => { setFilterLibelle(e.target.value); setCurrentPage(1); }}
                    style={styles.filterInput}
                    placeholder=""
                  />
                </div>
              </th>
              <th style={styles.filterCell}>
                <div style={styles.filterInputWithIcon}>
                  <Icon name="search" size="sm" style={{ color: '#9ca3af', flexShrink: 0 }} />
                  <input
                    type="text"
                    value={filterPeriode}
                    onChange={e => { setFilterPeriode(e.target.value); setCurrentPage(1); }}
                    style={styles.filterInput}
                    placeholder=""
                  />
                </div>
              </th>
            </tr>
          </thead>
          <tbody>
            {paginatedData.length === 0 ? (
              <tr>
                <td
                  colSpan={3}
                  style={{ textAlign: 'center', padding: 30, color: '#9ca3af', fontSize: 13, fontStyle: 'italic' }}
                >
                  Aucune donnée
                </td>
              </tr>
            ) : (
              paginatedData.map((r, i) => (
                <tr key={i}>
                  <td style={{ fontSize: 13, padding: '8px' }}>{r.compteur}</td>
                  <td style={{ fontSize: 13, padding: '8px' }}>{r.libelle}</td>
                  <td style={{ fontSize: 13, padding: '8px' }}>{r.periode}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* ======== PAGINATION ======== */}
      <div style={styles.pagination}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <span>Voir</span>
          <select
            value={itemsPerPage}
            onChange={e => { setItemsPerPage(parseInt(e.target.value)); setCurrentPage(1); }}
            style={styles.paginationSelect}
          >
            {ITEMS_PER_PAGE_OPTIONS.map(n => (
              <option key={n} value={n}>{n}</option>
            ))}
          </select>
          <span>éléments</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <span>Page</span>
          <select
            value={safePage}
            onChange={e => setCurrentPage(parseInt(e.target.value))}
            style={styles.paginationSelect}
          >
            {totalPages > 0 ? (
              Array.from({ length: totalPages }, (_, i) => (
                <option key={i + 1} value={i + 1}>{i + 1}</option>
              ))
            ) : (
              <option value={0}>0</option>
            )}
          </select>
          <span>sur {totalPages}</span>
          <span style={{ marginLeft: 8, color: '#475569' }}>
            {filteredRegularisations.length} éléments
          </span>
        </div>
      </div>

      {/* ======== WIZARD MODAL ======== */}
      {showWizard && (
        <div style={styles.overlay}>
          <div style={styles.wizardModal}>
            {/* Header */}
            <div style={styles.wizardHeader}>
              <h3 style={styles.wizardHeaderTitle}>
                Création d&apos;une régularisation sur Janvier 2026
              </h3>
              <button
                type="button"
                style={styles.wizardCloseBtn}
                onClick={handleCloseWizard}
              >
                &#10005;
              </button>
            </div>

            {/* Body = Sidebar + Content */}
            <div style={styles.wizardBody}>
              {/* Sidebar Stepper */}
              <div style={styles.wizardSidebar}>
                {/* Step 1 */}
                <div style={styles.stepItem}>
                  <div
                    style={{
                      ...styles.stepCircle,
                      ...(wizardStep >= 1 ? styles.stepCircleActive : styles.stepCircleInactive),
                    }}
                  >
                    {wizardStep > 1 ? (
                      <span style={{ fontSize: 14 }}>&#10003;</span>
                    ) : (
                      '1'
                    )}
                  </div>
                  <span
                    style={{
                      ...styles.stepLabel,
                      ...(wizardStep >= 1 ? styles.stepLabelActive : styles.stepLabelInactive),
                    }}
                  >
                    Sélection
                  </span>
                </div>

                {/* Connector */}
                <div
                  style={{
                    ...styles.stepConnector,
                    ...(wizardStep > 1 ? styles.stepConnectorSolid : styles.stepConnectorDotted),
                  }}
                />

                {/* Step 2 */}
                <div style={styles.stepItem}>
                  <div
                    style={{
                      ...styles.stepCircle,
                      ...(wizardStep >= 2 ? styles.stepCircleActive : styles.stepCircleInactive),
                    }}
                  >
                    2
                  </div>
                  <span
                    style={{
                      ...styles.stepLabel,
                      ...(wizardStep >= 2 ? styles.stepLabelActive : styles.stepLabelInactive),
                    }}
                  >
                    Saisie
                  </span>
                </div>
              </div>

              {/* Content Area */}
              <div style={styles.wizardContent}>
                {wizardStep === 1 && (
                  <>
                    <p style={styles.wizardText}>
                      Sélectionnez le compteur de congés à régulariser sur la période choisie.
                    </p>

                    <div style={styles.formGroup}>
                      <label style={styles.formLabel}>Compteur</label>
                      <select
                        value={selectedCompteur}
                        onChange={e => setSelectedCompteur(e.target.value)}
                        style={styles.formSelect}
                      >
                        {COMPTEURS_OPTIONS.map(opt => (
                          <option key={opt.value} value={opt.value}>{opt.label}</option>
                        ))}
                      </select>
                    </div>

                    <div style={styles.wizardFooter}>
                      <button type="button" style={styles.btnSolid} onClick={handleNext}>
                        Suivant
                      </button>
                      <button type="button" style={styles.btnOutline} onClick={handleCloseWizard}>
                        Annuler
                      </button>
                    </div>
                  </>
                )}

                {wizardStep === 2 && (
                  <>
                    <p style={styles.wizardText}>
                      Veuillez saisir dans le tableau ci-dessous les valeurs des compteurs de congés qui auraient dû être appliquées pour cette période de paie
                    </p>

                    <div style={{ overflowX: 'auto', flex: 1 }}>
                      <table className="wizard-table" style={{ width: '100%', minWidth: 900 }}>
                        <thead>
                          <tr>
                            <th style={{ ...styles.step2ThCell, textAlign: 'left', minWidth: 60 }}>Code</th>
                            <th style={{ ...styles.step2ThCell, textAlign: 'left', minWidth: 150 }}>Nom et prénom</th>
                            <th style={{ ...styles.step2ThCell, textAlign: 'left', minWidth: 120 }}>Établissement</th>
                            <th style={styles.step2ThCell}>N-2 Acquis</th>
                            <th style={styles.step2ThCell}>N-2 Pris</th>
                            <th style={styles.step2ThCell}>N-1 Acquis</th>
                            <th style={styles.step2ThCell}>N-1 Pris</th>
                            <th style={styles.step2ThCell}>N Acquis</th>
                            <th style={{ ...styles.step2ThCell, borderRight: 'none' }}>N Pris</th>
                          </tr>
                          {/* Filter row */}
                          <tr style={styles.filterCellRow}>
                            <th style={styles.step2FilterCell}>
                              <div style={styles.filterInputWithIcon}>
                                <Icon name="search" size="sm" style={{ color: '#9ca3af', flexShrink: 0 }} />
                                <input
                                  type="text"
                                  value={step2FilterCode}
                                  onChange={e => setStep2FilterCode(e.target.value)}
                                  style={styles.filterInput}
                                />
                              </div>
                            </th>
                            <th style={styles.step2FilterCell}>
                              <div style={styles.filterInputWithIcon}>
                                <Icon name="search" size="sm" style={{ color: '#9ca3af', flexShrink: 0 }} />
                                <input
                                  type="text"
                                  value={step2FilterNom}
                                  onChange={e => setStep2FilterNom(e.target.value)}
                                  style={styles.filterInput}
                                />
                              </div>
                            </th>
                            <th style={styles.step2FilterCell}>
                              <div style={styles.filterInputWithIcon}>
                                <Icon name="search" size="sm" style={{ color: '#9ca3af', flexShrink: 0 }} />
                                <input
                                  type="text"
                                  value={step2FilterEtab}
                                  onChange={e => setStep2FilterEtab(e.target.value)}
                                  style={styles.filterInput}
                                />
                              </div>
                            </th>
                            <th style={styles.step2FilterCell} />
                            <th style={styles.step2FilterCell} />
                            <th style={styles.step2FilterCell} />
                            <th style={styles.step2FilterCell} />
                            <th style={styles.step2FilterCell} />
                            <th style={styles.step2FilterCell} />
                          </tr>
                        </thead>
                        <tbody>
                          {filteredSalaries.length === 0 ? (
                            <tr>
                              <td
                                colSpan={9}
                                style={{ textAlign: 'center', padding: 30, color: '#9ca3af', fontSize: 13, fontStyle: 'italic' }}
                              >
                                Aucune donnée
                              </td>
                            </tr>
                          ) : (
                            filteredSalaries.map(s => {
                              const idx = s._index;
                              const code = String(idx + 1).padStart(4, '0');
                              const nom = `${(s.nom || s.identite?.nom || '').toUpperCase()} ${s.prenom || s.identite?.prenom || ''}`;
                              const etab = s.etablissement_nom || etablissements[0]?.raison_sociale || '';
                              const vals = editValues[idx] || {
                                n2Acquis: '0.00', n2Pris: '0.00',
                                n1Acquis: '0.00', n1Pris: '0.00',
                                nAcquis: '2.50', nPris: '0.00',
                              };

                              return (
                                <React.Fragment key={idx}>
                                  {/* Row 1: read-only current values */}
                                  <tr style={styles.readOnlyRow}>
                                    <td style={styles.identityCell} rowSpan={2}>{code}</td>
                                    <td style={styles.identityCell} rowSpan={2}>{nom}</td>
                                    <td style={styles.identityCell} rowSpan={2}>{etab}</td>
                                    <td style={styles.readOnlyCell}>0.00</td>
                                    <td style={styles.readOnlyCell}>0.00</td>
                                    <td style={styles.readOnlyCell}>0.00</td>
                                    <td style={styles.readOnlyCell}>0.00</td>
                                    <td style={styles.readOnlyCell}>2.50</td>
                                    <td style={styles.readOnlyCell}>0.00</td>
                                  </tr>
                                  {/* Row 2: editable inputs */}
                                  <tr>
                                    <td style={styles.editableCell}>
                                      <input
                                        type="text"
                                        value={vals.n2Acquis}
                                        onChange={e => handleEditChange(idx, 'n2Acquis', e.target.value)}
                                        style={styles.editableInput}
                                      />
                                    </td>
                                    <td style={styles.editableCell}>
                                      <input
                                        type="text"
                                        value={vals.n2Pris}
                                        onChange={e => handleEditChange(idx, 'n2Pris', e.target.value)}
                                        style={styles.editableInput}
                                      />
                                    </td>
                                    <td style={styles.editableCell}>
                                      <input
                                        type="text"
                                        value={vals.n1Acquis}
                                        onChange={e => handleEditChange(idx, 'n1Acquis', e.target.value)}
                                        style={styles.editableInput}
                                      />
                                    </td>
                                    <td style={styles.editableCell}>
                                      <input
                                        type="text"
                                        value={vals.n1Pris}
                                        onChange={e => handleEditChange(idx, 'n1Pris', e.target.value)}
                                        style={styles.editableInput}
                                      />
                                    </td>
                                    <td style={styles.editableCell}>
                                      <input
                                        type="text"
                                        value={vals.nAcquis}
                                        onChange={e => handleEditChange(idx, 'nAcquis', e.target.value)}
                                        style={styles.editableInput}
                                      />
                                    </td>
                                    <td style={styles.editableCell}>
                                      <input
                                        type="text"
                                        value={vals.nPris}
                                        onChange={e => handleEditChange(idx, 'nPris', e.target.value)}
                                        style={styles.editableInput}
                                      />
                                    </td>
                                  </tr>
                                </React.Fragment>
                              );
                            })
                          )}
                        </tbody>
                      </table>
                    </div>

                    {/* Footer buttons for step 2 */}
                    <div style={styles.wizardFooterBetween}>
                      <button type="button" style={styles.btnOutline} onClick={handlePrevious}>
                        Précédent
                      </button>
                      <div style={{ display: 'flex', gap: 8 }}>
                        <button type="button" style={styles.btnSolid} onClick={handleTerminer}>
                          Terminer
                        </button>
                        <button type="button" style={styles.btnOutline} onClick={handleCloseWizard}>
                          Annuler
                        </button>
                      </div>
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default RegularisationsCompteurs;
