import React, { useState, useMemo } from 'react';
import Icon from '../../dashboard/Icon';

// ========================================
// CONSTANTES - Donnees structurelles
// ========================================

const CATEGORIES_SAISIE_MULTI = [
  'Absences en heures reelles avec modulation horaire salarie',
  'Donnees salarie Bulletin',
  'Heures supplementaires / complementaires',
  'Primes courantes',
  'Primes periodiques',
  'Avantages en nature',
  'Frais professionnels',
  'Conges payes',
];

const TOOLBAR_BUTTONS = [
  { icon: 'people', tooltip: 'Preparation multi-salaries' },
  { icon: 'list', tooltip: 'Acceder a la liste des salaries' },
  { icon: 'person', tooltip: 'Fiche salarie' },
  { icon: 'gear', tooltip: 'Parametrage' },
  { icon: 'calendar', tooltip: 'Calendrier' },
  { icon: 'task', tooltip: 'Conges et absences multi-salaries' },
  { icon: 'logout', tooltip: 'Sortie du salarie' },
  { icon: 'chevron-right', tooltip: 'Suivant' },
];

const TABLE_COLUMNS = [
  { key: 'checkbox', label: '', width: 36 },
  { key: 'code', label: 'Code', width: 70, sortable: true, filterable: true, filterType: 'search' },
  { key: 'nom', label: 'Nom', minWidth: 160, filterable: true, filterType: 'text' },
  { key: 'statut', label: 'Statut', width: 80, filterable: true, filterType: 'search' },
  { key: 'profil', label: 'Profil', minWidth: 160, filterable: true, filterType: 'search' },
  { key: 'hresReelles', label: 'Hres reelles du mois', width: 130, editable: true },
  { key: 'hresCpBtp', label: 'Hres CP BTP', width: 100, editable: true },
  { key: 'hresAbsExcept', label: 'Hres abs. except.', width: 120, editable: true },
  { key: 'hresAutresAbsExcept', label: 'Hres autres abs. except.', width: 150, editable: true },
  { key: 'hresSansSolde', label: 'Hres sans solde', width: 110, editable: true },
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
  toolbarRow: {
    display: 'flex',
    alignItems: 'center',
    gap: 4,
    marginBottom: 16,
    padding: '6px 0',
    borderBottom: '1px solid #e2e5ea',
  },
  toolbarBtn: {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    width: 32,
    height: 32,
    border: '1px solid #d1d5db',
    borderRadius: 4,
    background: '#fff',
    cursor: 'pointer',
    color: '#00815d',
    padding: 0,
    transition: 'background 0.15s, border-color 0.15s',
  },
  categorySelect: {
    width: '100%',
    fontSize: 13,
    padding: '8px 12px',
    borderRadius: 4,
    border: '1px solid #d1d5db',
    color: '#1a2b3c',
    background: '#fff',
    marginBottom: 16,
  },
  actionRow: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'flex-end',
    gap: 8,
    marginBottom: 12,
  },
  btnDisabled: {
    padding: '6px 14px',
    background: '#f1f5f9',
    color: '#94a3b8',
    border: '1px solid #e2e8f0',
    borderRadius: 4,
    fontSize: 13,
    fontWeight: 500,
    cursor: 'not-allowed',
  },
  btnGreenDropdown: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: 6,
    padding: '6px 14px',
    background: '#00815d',
    color: '#fff',
    border: 'none',
    borderRadius: 4,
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
  filterRow: {
    background: '#f8fafc',
  },
  filterCell: {
    padding: '4px 6px',
    background: '#f8fafc',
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
  filterInputWithIcon: {
    display: 'flex',
    alignItems: 'center',
    gap: 4,
    background: '#fff',
    border: '1px solid #e2e8f0',
    borderRadius: 3,
    padding: '0 6px',
  },
  dataCell: {
    fontSize: 12,
    padding: '8px',
    borderBottom: '1px solid #f1f5f9',
    color: '#334155',
  },
  editableInput: {
    border: '1px solid #d1d5db',
    borderRadius: 3,
    width: 80,
    textAlign: 'right',
    fontSize: 12,
    padding: '4px 6px',
    boxSizing: 'border-box',
  },
  totalRow: {
    background: '#f0fdf8',
    fontWeight: 600,
  },
  totalCell: {
    fontSize: 12,
    padding: '8px',
    fontWeight: 600,
    color: '#1a2b3c',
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
  footerRow: {
    display: 'flex',
    justifyContent: 'flex-end',
    gap: 8,
    marginTop: 20,
  },
  btnOutlineGray: {
    padding: '8px 18px',
    background: '#fff',
    color: '#475569',
    border: '1px solid #d1d5db',
    borderRadius: 4,
    fontSize: 13,
    fontWeight: 500,
    cursor: 'pointer',
  },
  btnOutlineGreen: {
    padding: '8px 18px',
    background: '#fff',
    color: '#00815d',
    border: '1px solid #00815d',
    borderRadius: 4,
    fontSize: 13,
    fontWeight: 500,
    cursor: 'pointer',
  },
};

// ========================================
// COMPOSANT TOOLTIP
// ========================================

const tooltipStyle = `
.sms-tooltip-wrap:hover .sms-tooltip-text {
  opacity: 1 !important;
}
`;

function Tooltip({ text, children }) {
  return (
    <span style={{ position: 'relative', display: 'inline-flex' }} className="sms-tooltip-wrap">
      {children}
      <span
        className="sms-tooltip-text"
        style={{
          position: 'absolute',
          bottom: '110%',
          left: '50%',
          transform: 'translateX(-50%)',
          background: '#1e293b',
          color: '#fff',
          fontSize: 11,
          fontWeight: 500,
          padding: '4px 8px',
          borderRadius: 4,
          whiteSpace: 'nowrap',
          pointerEvents: 'none',
          opacity: 0,
          transition: 'opacity 0.15s',
          zIndex: 50,
        }}
      >
        {text}
      </span>
    </span>
  );
}

// ========================================
// COMPOSANT PRINCIPAL
// ========================================

function SaisieMultiSalaries({ salaries = [] }) {
  // --- Etat categorie selectionnee ---
  const [selectedCategory, setSelectedCategory] = useState(CATEGORIES_SAISIE_MULTI[0]);

  // --- Etat actions dropdown ---
  const [showActions, setShowActions] = useState(false);

  // --- Etat selection lignes ---
  const [selected, setSelected] = useState({});

  // --- Etat filtres ---
  const [filterCode, setFilterCode] = useState('');
  const [filterNom, setFilterNom] = useState('');
  const [filterStatut, setFilterStatut] = useState('');
  const [filterProfil, setFilterProfil] = useState('');

  // --- Etat pagination ---
  const [itemsPerPage, setItemsPerPage] = useState(10);
  const [currentPage, setCurrentPage] = useState(1);

  // --- Etat valeurs editables ---
  const [editValues, setEditValues] = useState(() => {
    const initial = {};
    salaries.forEach((_, i) => {
      initial[i] = {
        hresReelles: '0,00',
        hresCpBtp: '',
        hresAbsExcept: '',
        hresAutresAbsExcept: '',
        hresSansSolde: '',
      };
    });
    return initial;
  });

  const handleEditChange = (rowIndex, field, value) => {
    setEditValues(prev => ({
      ...prev,
      [rowIndex]: {
        ...(prev[rowIndex] || { hresReelles: '0,00', hresCpBtp: '', hresAbsExcept: '', hresAutresAbsExcept: '', hresSansSolde: '' }),
        [field]: value,
      },
    }));
  };

  // --- Filtrage ---
  const filtered = useMemo(() => {
    let list = salaries.map((s, i) => ({ ...s, _originalIndex: i }));
    if (filterCode) {
      list = list.filter(s => {
        const code = s.identite?.code || String(s._originalIndex + 1).padStart(4, '0');
        return code.toLowerCase().includes(filterCode.toLowerCase());
      });
    }
    if (filterNom) {
      list = list.filter(s => {
        const fullName = `${s.identite?.nom || ''} ${s.identite?.prenom || ''}`.toLowerCase();
        return fullName.includes(filterNom.toLowerCase());
      });
    }
    if (filterStatut) {
      list = list.filter(() => 'actif'.includes(filterStatut.toLowerCase()));
    }
    if (filterProfil) {
      list = list.filter(s => {
        const profil = s.emploi?.profil || '0787 Non cadres';
        return profil.toLowerCase().includes(filterProfil.toLowerCase());
      });
    }
    return list;
  }, [salaries, filterCode, filterNom, filterStatut, filterProfil]);

  // --- Pagination ---
  const totalPages = Math.max(1, Math.ceil(filtered.length / itemsPerPage));
  const safePage = Math.min(currentPage, totalPages);
  const startIdx = (safePage - 1) * itemsPerPage;
  const paginatedSalaries = filtered.slice(startIdx, startIdx + itemsPerPage);

  // --- Selection ---
  const allVisibleSelected = paginatedSalaries.length > 0 && paginatedSalaries.every(s => !!selected[s._originalIndex]);

  const toggleSelectAll = () => {
    const newSelected = { ...selected };
    const shouldSelect = !allVisibleSelected;
    paginatedSalaries.forEach(s => {
      newSelected[s._originalIndex] = shouldSelect;
    });
    setSelected(newSelected);
  };

  const toggleSelect = (originalIndex) => {
    setSelected(prev => ({ ...prev, [originalIndex]: !prev[originalIndex] }));
  };

  // --- Calcul total heures reelles ---
  const totalHresReelles = useMemo(() => {
    let total = 0;
    salaries.forEach((_, i) => {
      const val = editValues[i]?.hresReelles || '0,00';
      const num = parseFloat(val.replace(',', '.')) || 0;
      total += num;
    });
    return total.toFixed(2).replace('.', ',');
  }, [salaries, editValues]);

  return (
    <div style={styles.container}>
      <style>{tooltipStyle}</style>

      {/* ======== BREADCRUMB ======== */}
      <div style={styles.breadcrumb}>
        <span style={styles.breadcrumbLink}>Bulletins</span>
        <span style={styles.breadcrumbSeparator}>/</span>
        <span style={styles.breadcrumbCurrent}>Saisie multi-salaries</span>
      </div>

      {/* ======== TITRE ======== */}
      <h2 style={styles.title}>Saisie multi-salaries</h2>

      {/* ======== TOOLBAR ICONES ======== */}
      <div style={styles.toolbarRow}>
        {TOOLBAR_BUTTONS.map((btn, idx) => (
          <Tooltip key={idx} text={btn.tooltip}>
            <button
              type="button"
              style={styles.toolbarBtn}
              onMouseEnter={e => {
                e.currentTarget.style.background = '#e0f2ee';
                e.currentTarget.style.borderColor = '#00815d';
              }}
              onMouseLeave={e => {
                e.currentTarget.style.background = '#fff';
                e.currentTarget.style.borderColor = '#d1d5db';
              }}
            >
              <Icon name={btn.icon} color="green" size="sm" />
            </button>
          </Tooltip>
        ))}
      </div>

      {/* ======== SELECTEUR DE CATEGORIE (PLEINE LARGEUR) ======== */}
      <select
        value={selectedCategory}
        onChange={e => setSelectedCategory(e.target.value)}
        style={styles.categorySelect}
      >
        {CATEGORIES_SAISIE_MULTI.map(cat => (
          <option key={cat} value={cat}>{cat}</option>
        ))}
      </select>

      {/* ======== BOUTONS D'ACTION ======== */}
      <div style={styles.actionRow}>
        <button type="button" disabled style={styles.btnDisabled}>
          Reporter les valeurs
        </button>
        <button type="button" disabled style={styles.btnDisabled}>
          Recopier les valeurs
        </button>
        <div style={{ position: 'relative' }}>
          <button
            type="button"
            style={styles.btnGreenDropdown}
            onClick={() => setShowActions(!showActions)}
          >
            Actions
            <Icon name="chevron-down" color="white" size="sm" />
          </button>
          {showActions && (
            <div style={{
              position: 'absolute',
              right: 0,
              top: '100%',
              marginTop: 4,
              background: '#fff',
              border: '1px solid #e2e8f0',
              borderRadius: 6,
              boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
              zIndex: 20,
              minWidth: 200,
            }}>
              {['Importer les valeurs', 'Exporter les valeurs', 'Reinitialiser les saisies'].map(action => (
                <button
                  key={action}
                  onClick={() => setShowActions(false)}
                  style={{
                    display: 'block',
                    width: '100%',
                    padding: '8px 16px',
                    border: 'none',
                    background: 'none',
                    textAlign: 'left',
                    cursor: 'pointer',
                    fontSize: 13,
                    color: '#00815d',
                  }}
                  onMouseEnter={e => { e.currentTarget.style.background = '#f0fdf4'; }}
                  onMouseLeave={e => { e.currentTarget.style.background = 'none'; }}
                >
                  {action}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* ======== TABLEAU DE DONNEES ======== */}
      <div style={styles.tableWrapper}>
        <table className="wizard-table" style={{ width: '100%', minWidth: 1200 }}>
          <thead>
            {/* En-tetes */}
            <tr>
              <th style={{ ...styles.thCell, width: 36, textAlign: 'center' }}>
                <input
                  type="checkbox"
                  checked={allVisibleSelected}
                  onChange={toggleSelectAll}
                  style={{ cursor: 'pointer' }}
                />
              </th>
              {TABLE_COLUMNS.filter(c => c.key !== 'checkbox').map(col => (
                <th
                  key={col.key}
                  style={{
                    ...styles.thCell,
                    width: col.width || undefined,
                    minWidth: col.minWidth || undefined,
                  }}
                >
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                    {col.label}
                    {col.sortable && <Icon name="chevron-up" color="white" size="sm" />}
                  </span>
                </th>
              ))}
            </tr>

            {/* Ligne de filtres */}
            <tr style={styles.filterRow}>
              <th style={styles.filterCell}></th>
              {/* Code - with search icon */}
              <th style={styles.filterCell}>
                <div style={styles.filterInputWithIcon}>
                  <Icon name="search" size="sm" style={{ color: '#9ca3af', flexShrink: 0 }} />
                  <input
                    type="text"
                    value={filterCode}
                    onChange={e => { setFilterCode(e.target.value); setCurrentPage(1); }}
                    style={styles.filterInput}
                  />
                </div>
              </th>
              {/* Nom - text input */}
              <th style={styles.filterCell}>
                <input
                  type="text"
                  value={filterNom}
                  onChange={e => { setFilterNom(e.target.value); setCurrentPage(1); }}
                  style={{
                    ...styles.filterInput,
                    border: '1px solid #e2e8f0',
                    borderRadius: 3,
                    background: '#fff',
                    padding: '4px 6px',
                  }}
                />
              </th>
              {/* Statut - with search icon */}
              <th style={styles.filterCell}>
                <div style={styles.filterInputWithIcon}>
                  <Icon name="search" size="sm" style={{ color: '#9ca3af', flexShrink: 0 }} />
                  <input
                    type="text"
                    value={filterStatut}
                    onChange={e => { setFilterStatut(e.target.value); setCurrentPage(1); }}
                    style={styles.filterInput}
                  />
                </div>
              </th>
              {/* Profil - with search icon */}
              <th style={styles.filterCell}>
                <div style={styles.filterInputWithIcon}>
                  <Icon name="search" size="sm" style={{ color: '#9ca3af', flexShrink: 0 }} />
                  <input
                    type="text"
                    value={filterProfil}
                    onChange={e => { setFilterProfil(e.target.value); setCurrentPage(1); }}
                    style={styles.filterInput}
                  />
                </div>
              </th>
              {/* Editable columns - filter funnel at the end */}
              <th style={styles.filterCell}></th>
              <th style={styles.filterCell}></th>
              <th style={styles.filterCell}></th>
              <th style={styles.filterCell}></th>
              <th style={{ ...styles.filterCell, textAlign: 'right' }}>
                <Icon name="filter" size="sm" style={{ color: '#9ca3af', cursor: 'pointer' }} />
              </th>
            </tr>
          </thead>

          <tbody>
            {paginatedSalaries.length === 0 ? (
              <tr>
                <td
                  colSpan={TABLE_COLUMNS.length}
                  style={{ textAlign: 'center', padding: 30, color: '#9ca3af', fontSize: 13, fontStyle: 'italic' }}
                >
                  Aucune donnee
                </td>
              </tr>
            ) : (
              paginatedSalaries.map(s => {
                const idx = s._originalIndex;
                const code = s.identite?.code || String(idx + 1).padStart(4, '0');
                const nom = `${s.identite?.nom || ''} ${s.identite?.prenom || ''}`.trim();
                const profil = s.emploi?.profil || '0787 Non cadres';
                const rowValues = editValues[idx] || {
                  hresReelles: '0,00',
                  hresCpBtp: '',
                  hresAbsExcept: '',
                  hresAutresAbsExcept: '',
                  hresSansSolde: '',
                };

                return (
                  <tr key={idx}>
                    <td style={{ ...styles.dataCell, textAlign: 'center' }}>
                      <input
                        type="checkbox"
                        checked={!!selected[idx]}
                        onChange={() => toggleSelect(idx)}
                        style={{ cursor: 'pointer' }}
                      />
                    </td>
                    <td style={{ ...styles.dataCell, fontWeight: 500 }}>{code}</td>
                    <td style={styles.dataCell}>{nom}</td>
                    <td style={styles.dataCell}>Actif</td>
                    <td style={styles.dataCell}>{profil}</td>
                    <td style={styles.dataCell}>
                      <input
                        type="text"
                        value={rowValues.hresReelles}
                        onChange={e => handleEditChange(idx, 'hresReelles', e.target.value)}
                        style={styles.editableInput}
                      />
                    </td>
                    <td style={styles.dataCell}>
                      <input
                        type="text"
                        value={rowValues.hresCpBtp}
                        onChange={e => handleEditChange(idx, 'hresCpBtp', e.target.value)}
                        style={styles.editableInput}
                      />
                    </td>
                    <td style={styles.dataCell}>
                      <input
                        type="text"
                        value={rowValues.hresAbsExcept}
                        onChange={e => handleEditChange(idx, 'hresAbsExcept', e.target.value)}
                        style={styles.editableInput}
                      />
                    </td>
                    <td style={styles.dataCell}>
                      <input
                        type="text"
                        value={rowValues.hresAutresAbsExcept}
                        onChange={e => handleEditChange(idx, 'hresAutresAbsExcept', e.target.value)}
                        style={styles.editableInput}
                      />
                    </td>
                    <td style={styles.dataCell}>
                      <input
                        type="text"
                        value={rowValues.hresSansSolde}
                        onChange={e => handleEditChange(idx, 'hresSansSolde', e.target.value)}
                        style={styles.editableInput}
                      />
                    </td>
                  </tr>
                );
              })
            )}

            {/* Ligne Total */}
            <tr style={styles.totalRow}>
              <td style={styles.totalCell}></td>
              <td colSpan={4} style={styles.totalCell}>Total</td>
              <td style={{ ...styles.totalCell, textAlign: 'right', paddingRight: 12 }}>{totalHresReelles}</td>
              <td style={styles.totalCell}></td>
              <td style={styles.totalCell}></td>
              <td style={styles.totalCell}></td>
              <td style={styles.totalCell}></td>
            </tr>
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
            style={{ fontSize: 12, padding: '2px 6px', borderRadius: 3, border: '1px solid #d1d5db' }}
          >
            {ITEMS_PER_PAGE_OPTIONS.map(n => (
              <option key={n} value={n}>{n}</option>
            ))}
          </select>
          <span>elements</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <span>Page</span>
          <select
            value={safePage}
            onChange={e => setCurrentPage(parseInt(e.target.value))}
            style={{ fontSize: 12, padding: '2px 6px', borderRadius: 3, border: '1px solid #d1d5db' }}
          >
            {Array.from({ length: totalPages }, (_, i) => (
              <option key={i + 1} value={i + 1}>{i + 1}</option>
            ))}
          </select>
          <span>sur {totalPages}</span>
          <span style={{ marginLeft: 8, color: '#475569' }}>
            {filtered.length} element(s)
          </span>
        </div>
      </div>

      {/* ======== BOUTONS DE PIED DE PAGE ======== */}
      <div style={styles.footerRow}>
        <button type="button" style={styles.btnOutlineGray}>
          Enregistrer
        </button>
        <button type="button" style={styles.btnOutlineGreen}>
          Annuler les saisies
        </button>
      </div>
    </div>
  );
}

export default SaisieMultiSalaries;
