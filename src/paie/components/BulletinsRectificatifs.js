import React, { useState, useMemo } from 'react';
import Icon from '../../dashboard/Icon';

// ========================================
// CONSTANTES
// ========================================

const TABLE_HEADERS = [
  { key: 'salarie', label: 'Salarié', minWidth: 80 },
  { key: 'salarieNom', label: 'Salarié', minWidth: 160 },
  { key: 'periodeBulletin', label: 'Période du bulletin', minWidth: 130 },
  { key: 'datesRattachement', label: 'Dates de rattachement', minWidth: 150 },
  { key: 'type', label: 'Type', minWidth: 100 },
  { key: 'avancement', label: 'Avancement', minWidth: 100 },
  { key: 'dsn', label: 'DSN', minWidth: 60 },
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
  title: {
    fontSize: 18,
    fontWeight: 700,
    color: '#1a2b3c',
    margin: '0 0 16px',
  },
  // Info banner (blue)
  infoBanner: {
    display: 'flex',
    alignItems: 'flex-start',
    gap: 10,
    background: '#eff6ff',
    borderLeft: '4px solid #3b82f6',
    borderRadius: 4,
    padding: '12px 16px',
    marginBottom: 12,
    fontSize: 13,
    color: '#334155',
    lineHeight: 1.5,
  },
  infoBannerIcon: {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    width: 20,
    height: 20,
    borderRadius: '50%',
    background: '#3b82f6',
    color: '#fff',
    fontSize: 12,
    fontWeight: 700,
    flexShrink: 0,
    lineHeight: 1,
    marginTop: 1,
  },
  // Warning banner (red)
  warningBanner: {
    display: 'flex',
    alignItems: 'flex-start',
    gap: 10,
    background: '#fef2f2',
    borderLeft: '4px solid #ef4444',
    borderRadius: 4,
    padding: '12px 16px',
    marginBottom: 16,
    fontSize: 13,
    color: '#334155',
    lineHeight: 1.6,
  },
  warningIcon: {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    width: 20,
    height: 20,
    color: '#ef4444',
    fontSize: 16,
    flexShrink: 0,
    marginTop: 1,
    fontWeight: 700,
  },
  greenLink: {
    color: '#00815d',
    cursor: 'pointer',
    textDecoration: 'underline',
    background: 'none',
    border: 'none',
    padding: 0,
    fontSize: 13,
    fontWeight: 500,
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
  btnDisabled: {
    padding: '8px 18px',
    background: '#e2e8f0',
    color: '#94a3b8',
    border: 'none',
    borderRadius: 6,
    fontSize: 13,
    fontWeight: 600,
    cursor: 'not-allowed',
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
  // Modal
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
  modal: {
    background: '#fff',
    borderRadius: 8,
    width: '90%',
    maxWidth: 600,
    maxHeight: '85vh',
    overflow: 'auto',
    padding: 0,
    boxShadow: '0 8px 32px rgba(0,0,0,0.18)',
  },
  modalHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '16px 24px',
    borderBottom: '1px solid #e2e8f0',
  },
  modalHeaderTitle: {
    fontSize: 16,
    fontWeight: 600,
    color: '#1a2b3c',
    margin: 0,
  },
  modalCloseBtn: {
    background: 'none',
    border: 'none',
    fontSize: 20,
    cursor: 'pointer',
    color: '#64748b',
    padding: 4,
    lineHeight: 1,
  },
  modalBody: {
    padding: 24,
  },
  modalFooter: {
    display: 'flex',
    justifyContent: 'flex-end',
    gap: 8,
    padding: '16px 24px',
    borderTop: '1px solid #e2e8f0',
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
    width: '100%',
    fontSize: 13,
    padding: '8px 12px',
    borderRadius: 4,
    border: '1px solid #d1d5db',
    color: '#1a2b3c',
    background: '#fff',
    boxSizing: 'border-box',
  },
  formSelectError: {
    width: '100%',
    fontSize: 13,
    padding: '8px 12px',
    borderRadius: 4,
    border: '1px solid #ef4444',
    color: '#1a2b3c',
    background: '#fff',
    boxSizing: 'border-box',
  },
  formInput: {
    fontSize: 13,
    padding: '8px 12px',
    borderRadius: 4,
    border: '1px solid #d1d5db',
    color: '#1a2b3c',
    background: '#fff',
    boxSizing: 'border-box',
  },
  sectionLabel: {
    fontSize: 13,
    fontWeight: 600,
    color: '#1a2b3c',
    marginBottom: 12,
    marginTop: 8,
  },
  dateRow: {
    display: 'flex',
    alignItems: 'center',
    gap: 12,
    marginBottom: 16,
  },
  dateLabel: {
    fontSize: 13,
    fontWeight: 500,
    color: '#374151',
    minWidth: 25,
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
    flexShrink: 0,
    marginLeft: 6,
  },
  errorRow: {
    display: 'flex',
    alignItems: 'center',
    gap: 4,
  },
};

// ========================================
// COMPOSANT PRINCIPAL
// ========================================

function BulletinsRectificatifs({ salaries = [] }) {
  // --- Etat principal ---
  const [bulletins, setBulletins] = useState([]);
  const [itemsPerPage, setItemsPerPage] = useState(25);
  const [currentPage, setCurrentPage] = useState(1);

  // --- Filtres table ---
  const [filterSalarieCode, setFilterSalarieCode] = useState('');
  const [filterSalarieNom, setFilterSalarieNom] = useState('');
  const [filterPeriode, setFilterPeriode] = useState('');
  const [filterDates, setFilterDates] = useState('');
  const [filterType, setFilterType] = useState('');
  const [filterAvancement, setFilterAvancement] = useState('');
  const [filterDsn, setFilterDsn] = useState('');

  // --- Etat modal ---
  const [showModal, setShowModal] = useState(false);
  const [modalSalarie, setModalSalarie] = useState('');
  const [modalDateDu, setModalDateDu] = useState('2025-12-01');
  const [modalDateAu, setModalDateAu] = useState('2025-12-31');
  const [modalBulletin, setModalBulletin] = useState('');
  const [modalTouched, setModalTouched] = useState(false);

  // --- Filtrage table ---
  const filteredBulletins = useMemo(() => {
    let list = [...bulletins];
    if (filterSalarieCode) {
      list = list.filter(b => b.salarieCode.toLowerCase().includes(filterSalarieCode.toLowerCase()));
    }
    if (filterSalarieNom) {
      list = list.filter(b => b.salarieNom.toLowerCase().includes(filterSalarieNom.toLowerCase()));
    }
    if (filterPeriode) {
      list = list.filter(b => b.periode.toLowerCase().includes(filterPeriode.toLowerCase()));
    }
    if (filterDates) {
      list = list.filter(b => b.datesRattachement.toLowerCase().includes(filterDates.toLowerCase()));
    }
    if (filterType) {
      list = list.filter(b => b.type.toLowerCase().includes(filterType.toLowerCase()));
    }
    if (filterAvancement) {
      list = list.filter(b => b.avancement.toLowerCase().includes(filterAvancement.toLowerCase()));
    }
    if (filterDsn) {
      list = list.filter(b => b.dsn.toLowerCase().includes(filterDsn.toLowerCase()));
    }
    return list;
  }, [bulletins, filterSalarieCode, filterSalarieNom, filterPeriode, filterDates, filterType, filterAvancement, filterDsn]);

  const totalPages = Math.max(0, Math.ceil(filteredBulletins.length / itemsPerPage));
  const safePage = totalPages > 0 ? Math.min(currentPage, totalPages) : 0;
  const startIdx = safePage > 0 ? (safePage - 1) * itemsPerPage : 0;
  const paginatedData = filteredBulletins.slice(startIdx, startIdx + itemsPerPage);

  // --- Modal validation ---
  const modalErrors = [];
  if (modalTouched && !modalBulletin) {
    modalErrors.push('Le choix du bulletin est obligatoire.');
  }
  const hasModalErrors = modalTouched && modalErrors.length > 0;

  // --- Handlers ---
  const handleOpenModal = () => {
    setShowModal(true);
    setModalSalarie(salaries.length > 0 ? '0' : '');
    setModalDateDu('2025-12-01');
    setModalDateAu('2025-12-31');
    setModalBulletin('');
    setModalTouched(false);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setModalTouched(false);
  };

  const handleEnregistrer = () => {
    setModalTouched(true);
    if (!modalBulletin) return;

    const sal = salaries[parseInt(modalSalarie)] || {};
    const code = String(parseInt(modalSalarie) + 1).padStart(4, '0');
    const nom = `${sal.nom || sal.identite?.nom || ''} ${sal.prenom || sal.identite?.prenom || ''}`;

    const newBulletin = {
      salarieCode: code,
      salarieNom: nom,
      periode: 'Décembre 2025',
      datesRattachement: `${modalDateDu} au ${modalDateAu}`,
      type: 'Annule et Remplace',
      avancement: 'En cours',
      dsn: '-',
    };
    setBulletins(prev => [...prev, newBulletin]);
    handleCloseModal();
  };

  const formatSalarieName = (s, index) => {
    const code = String(index + 1).padStart(4, '0');
    const nom = (s.nom || s.identite?.nom || '').toUpperCase();
    const prenom = s.prenom || s.identite?.prenom || '';
    return `${code} - ${nom} ${prenom}`;
  };

  // --- Rendu ---
  return (
    <div style={styles.container}>
      {/* ======== BREADCRUMB ======== */}
      <div style={styles.breadcrumb}>
        <span style={styles.breadcrumbLink}>Bulletins</span>
        <span style={styles.breadcrumbSeparator}>/</span>
        <span style={styles.breadcrumbCurrent}>Bulletins rectificatifs</span>
      </div>

      {/* ======== TITRE ======== */}
      <h2 style={styles.title}>Bulletins rectificatifs</h2>

      {/* ======== INFO BANNER (blue) ======== */}
      <div style={styles.infoBanner}>
        <span style={styles.infoBannerIcon}>i</span>
        <span>
          Avant de commencer, prenez quelques minutes pour consulter ce guide{' '}
          <button type="button" style={styles.greenLink}>en cliquant ici</button>.
        </span>
      </div>

      {/* ======== WARNING BANNER (red) ======== */}
      <div style={styles.warningBanner}>
        <span style={styles.warningIcon}>&#9888;</span>
        <div>
          <p style={{ margin: '0 0 6px' }}>
            <strong>Attention !</strong> Les bulletins &laquo; Annule et Remplace &raquo; ne sont autorisés que sur les bulletins précédents de l&apos;année en cours.
          </p>
          <p style={{ margin: '0 0 6px' }}>
            Si vous devez réaliser plusieurs bulletins &laquo; Annule et Remplace &raquo;, il est indispensable de commencer par &laquo; Annuler et Remplacer &raquo; le bulletin le plus ancien.
          </p>
          <button type="button" style={styles.greenLink}>Pour plus d&apos;informations...</button>
        </div>
      </div>

      {/* ======== BOUTON AJOUTER ======== */}
      <div style={styles.btnRow}>
        <button type="button" style={styles.btnSolid} onClick={handleOpenModal}>
          + Annule et Remplace
        </button>
      </div>

      {/* ======== TABLEAU ======== */}
      <div style={styles.tableWrapper}>
        <table className="wizard-table" style={{ width: '100%', minWidth: 900 }}>
          <thead>
            <tr>
              {TABLE_HEADERS.map((col, idx) => (
                <th
                  key={col.key}
                  style={{
                    ...styles.thCell,
                    minWidth: col.minWidth,
                    borderRight: idx === TABLE_HEADERS.length - 1 ? 'none' : styles.thCell.borderRight,
                  }}
                >
                  {col.label}
                </th>
              ))}
            </tr>
            {/* Filter row */}
            <tr style={styles.filterCellRow}>
              <th style={styles.filterCell}>
                <div style={styles.filterInputWithIcon}>
                  <Icon name="search" size="sm" style={{ color: '#9ca3af', flexShrink: 0 }} />
                  <input
                    type="text"
                    value={filterSalarieCode}
                    onChange={e => { setFilterSalarieCode(e.target.value); setCurrentPage(1); }}
                    style={styles.filterInput}
                  />
                </div>
              </th>
              <th style={styles.filterCell}>
                <div style={styles.filterInputWithIcon}>
                  <Icon name="search" size="sm" style={{ color: '#9ca3af', flexShrink: 0 }} />
                  <input
                    type="text"
                    value={filterSalarieNom}
                    onChange={e => { setFilterSalarieNom(e.target.value); setCurrentPage(1); }}
                    style={styles.filterInput}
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
                  />
                </div>
              </th>
              <th style={styles.filterCell}>
                <div style={styles.filterInputWithIcon}>
                  <Icon name="search" size="sm" style={{ color: '#9ca3af', flexShrink: 0 }} />
                  <input
                    type="text"
                    value={filterDates}
                    onChange={e => { setFilterDates(e.target.value); setCurrentPage(1); }}
                    style={styles.filterInput}
                  />
                </div>
              </th>
              <th style={styles.filterCell}>
                <div style={styles.filterInputWithIcon}>
                  <Icon name="filter" size="sm" style={{ color: '#9ca3af', flexShrink: 0 }} />
                  <input
                    type="text"
                    value={filterType}
                    onChange={e => { setFilterType(e.target.value); setCurrentPage(1); }}
                    style={styles.filterInput}
                  />
                </div>
              </th>
              <th style={styles.filterCell}>
                <div style={styles.filterInputWithIcon}>
                  <Icon name="filter" size="sm" style={{ color: '#9ca3af', flexShrink: 0 }} />
                  <input
                    type="text"
                    value={filterAvancement}
                    onChange={e => { setFilterAvancement(e.target.value); setCurrentPage(1); }}
                    style={styles.filterInput}
                  />
                </div>
              </th>
              <th style={styles.filterCell}>
                <div style={styles.filterInputWithIcon}>
                  <Icon name="filter" size="sm" style={{ color: '#9ca3af', flexShrink: 0 }} />
                  <input
                    type="text"
                    value={filterDsn}
                    onChange={e => { setFilterDsn(e.target.value); setCurrentPage(1); }}
                    style={styles.filterInput}
                  />
                </div>
              </th>
            </tr>
          </thead>
          <tbody>
            {paginatedData.length === 0 ? (
              <tr>
                <td
                  colSpan={TABLE_HEADERS.length}
                  style={{ textAlign: 'center', padding: 30, color: '#9ca3af', fontSize: 13, fontStyle: 'italic' }}
                >
                  Aucune donnée
                </td>
              </tr>
            ) : (
              paginatedData.map((b, i) => (
                <tr key={i}>
                  <td style={{ fontSize: 13, padding: '8px' }}>{b.salarieCode}</td>
                  <td style={{ fontSize: 13, padding: '8px' }}>{b.salarieNom}</td>
                  <td style={{ fontSize: 13, padding: '8px' }}>{b.periode}</td>
                  <td style={{ fontSize: 13, padding: '8px' }}>{b.datesRattachement}</td>
                  <td style={{ fontSize: 13, padding: '8px' }}>{b.type}</td>
                  <td style={{ fontSize: 13, padding: '8px' }}>{b.avancement}</td>
                  <td style={{ fontSize: 13, padding: '8px' }}>{b.dsn}</td>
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
            {filteredBulletins.length} éléments
          </span>
        </div>
      </div>

      {/* ======== MODAL CREATION ======== */}
      {showModal && (
        <div style={styles.overlay}>
          <div style={styles.modal}>
            {/* Header */}
            <div style={styles.modalHeader}>
              <h3 style={styles.modalHeaderTitle}>
                Bulletins &quot;Annule et Remplace&quot; - janvier 2026
              </h3>
              <button
                type="button"
                style={styles.modalCloseBtn}
                onClick={handleCloseModal}
              >
                &#10005;
              </button>
            </div>

            {/* Body */}
            <div style={styles.modalBody}>
              {/* Salarié */}
              <div style={styles.formGroup}>
                <label style={styles.formLabel}>Salarié *</label>
                <select
                  value={modalSalarie}
                  onChange={e => setModalSalarie(e.target.value)}
                  style={styles.formSelect}
                >
                  <option value="">Sélectionnez...</option>
                  {salaries.map((s, i) => (
                    <option key={i} value={String(i)}>
                      {formatSalarieName(s, i)}
                    </option>
                  ))}
                </select>
              </div>

              {/* Section Période de rattachement */}
              <div style={styles.formGroup}>
                <p style={styles.sectionLabel}>
                  Période de rattachement des bulletins &laquo; Annule et Remplace &raquo;
                </p>
                <div style={styles.dateRow}>
                  <span style={styles.dateLabel}>Du</span>
                  <input
                    type="date"
                    value={modalDateDu}
                    onChange={e => setModalDateDu(e.target.value)}
                    style={styles.formInput}
                  />
                  <span style={styles.dateLabel}>au</span>
                  <input
                    type="date"
                    value={modalDateAu}
                    onChange={e => setModalDateAu(e.target.value)}
                    style={styles.formInput}
                  />
                </div>
              </div>

              {/* Choix du bulletin */}
              <div style={styles.formGroup}>
                <label style={styles.formLabel}>Choix du bulletin à annuler et à remplacer *</label>
                <div style={styles.errorRow}>
                  <select
                    value={modalBulletin}
                    onChange={e => { setModalBulletin(e.target.value); setModalTouched(true); }}
                    style={hasModalErrors ? styles.formSelectError : styles.formSelect}
                  >
                    <option value="">Sélectionnez...</option>
                    <option value="dec_2025">Décembre 2025</option>
                    <option value="nov_2025">Novembre 2025</option>
                    <option value="oct_2025">Octobre 2025</option>
                  </select>
                  {hasModalErrors && (
                    <span style={styles.errorIcon}>!</span>
                  )}
                </div>
                {hasModalErrors && (
                  <span style={{ fontSize: 12, color: '#ef4444', marginTop: 4, display: 'block' }}>
                    Le choix du bulletin est obligatoire.
                  </span>
                )}
              </div>
            </div>

            {/* Footer */}
            <div style={styles.modalFooter}>
              <button
                type="button"
                style={hasModalErrors || !modalBulletin ? styles.btnDisabled : styles.btnSolid}
                disabled={hasModalErrors || !modalBulletin}
                onClick={handleEnregistrer}
              >
                Enregistrer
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

export default BulletinsRectificatifs;
