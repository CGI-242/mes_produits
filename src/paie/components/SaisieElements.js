import React, { useState, useCallback, useMemo } from 'react';
import Icon from '../../dashboard/Icon';
import {
  SAISIE_CATEGORIES,
  TOOLBAR_ICONS,
  ACTION_BUTTONS,
  TABLE_HEADERS,
  PERIODE_DEFAULTS,
} from '../data/saisieElementsData';

// ========================================
// STYLES
// ========================================

const styles = {
  container: {
    padding: 24,
    position: 'relative',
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
  clearBtn: {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    width: 26,
    height: 26,
    border: '1px solid #ef4444',
    borderRadius: 4,
    background: '#fff',
    cursor: 'pointer',
    color: '#ef4444',
    padding: 0,
    fontSize: 14,
    fontWeight: 700,
    lineHeight: 1,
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
  toolbarBtn: {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    width: 30,
    height: 30,
    border: '1px solid #d1d5db',
    borderRadius: 4,
    background: '#fff',
    cursor: 'pointer',
    color: '#00815d',
    padding: 0,
    transition: 'border-color 0.15s, background 0.15s',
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
  periodeText: {
    fontSize: 13,
    color: '#374151',
    marginBottom: 4,
  },
  remunerationHeader: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  remunerationLinks: {
    display: 'flex',
    alignItems: 'center',
    gap: 16,
  },
  greenLink: {
    fontSize: 13,
    color: '#00815d',
    cursor: 'pointer',
    background: 'none',
    border: 'none',
    padding: 0,
    fontWeight: 500,
    textDecoration: 'underline',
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
  categoryRow: {
    display: 'flex',
    alignItems: 'center',
    height: 42,
    paddingLeft: 16,
    paddingRight: 16,
    borderBottom: '1px solid #e2e8f0',
    cursor: 'pointer',
    transition: 'background 0.12s',
    userSelect: 'none',
  },
  categoryChevron: {
    color: '#00815d',
    fontSize: 12,
    fontWeight: 700,
    marginRight: 10,
    width: 16,
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
    transition: 'transform 0.15s',
  },
  categoryLabel: {
    flex: 1,
    fontSize: 13,
    color: '#374151',
    fontWeight: 500,
  },
  categoryHelpIcon: {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    width: 16,
    height: 16,
    borderRadius: '50%',
    border: '1px solid #00815d',
    fontSize: 10,
    color: '#00815d',
    cursor: 'help',
    fontWeight: 600,
    lineHeight: 1,
    flexShrink: 0,
    marginLeft: 8,
  },
  emptyText: {
    padding: '12px 16px 12px 48px',
    fontSize: 13,
    color: '#9ca3af',
    fontStyle: 'italic',
    background: '#fafbfc',
    borderBottom: '1px solid #e2e8f0',
  },
  subElementRow: {
    display: 'flex',
    alignItems: 'center',
    gap: 12,
    padding: '8px 16px 8px 48px',
    background: '#fafbfc',
    borderBottom: '1px solid #e2e8f0',
    fontSize: 13,
  },
  subElementLabel: {
    flex: 1,
    display: 'flex',
    alignItems: 'center',
    gap: 4,
    fontSize: 13,
    color: '#374151',
    minWidth: 0,
  },
  subElementInput: {
    padding: '5px 8px',
    border: '1px solid #d1d5db',
    borderRadius: 4,
    fontSize: 13,
    color: '#1a2b3c',
    background: '#fff',
    width: 90,
    textAlign: 'right',
  },
  subElementUnite: {
    fontSize: 12,
    color: '#6b7280',
    width: 40,
    textAlign: 'center',
  },
  subElementCheckbox: {
    width: 50,
    textAlign: 'center',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  subElementInitiale: {
    fontSize: 13,
    color: '#9ca3af',
    width: 90,
    textAlign: 'right',
  },
  scrollToTop: {
    position: 'fixed',
    bottom: 32,
    right: 32,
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
    fontSize: 18,
    fontWeight: 700,
    boxShadow: '0 2px 8px rgba(0,0,0,0.18)',
    transition: 'background 0.15s',
    zIndex: 100,
  },
  tableHeaderRow: {
    display: 'flex',
    alignItems: 'center',
    padding: '8px 16px',
    background: '#f9fafb',
    borderBottom: '1px solid #e2e5ea',
    fontSize: 11,
    fontWeight: 600,
    color: '#6b7280',
    textTransform: 'uppercase',
    letterSpacing: '0.3px',
  },
  tableHeaderElement: {
    flex: 1,
    textAlign: 'left',
    paddingLeft: 32,
  },
  tableHeaderValeur: {
    width: 90,
    textAlign: 'right',
  },
  tableHeaderUnite: {
    width: 40,
    textAlign: 'center',
    marginLeft: 12,
  },
  tableHeaderReport: {
    width: 50,
    textAlign: 'center',
    marginLeft: 12,
  },
  tableHeaderInitiale: {
    width: 90,
    textAlign: 'right',
    marginLeft: 12,
    marginRight: 16,
  },
};

// ========================================
// COMPOSANT PRINCIPAL
// ========================================

function SaisieElements({ salaries = [] }) {
  // --- Etat salarie selectionne ---
  const [selectedSalarieIndex, setSelectedSalarieIndex] = useState(
    salaries.length > 0 ? '0' : ''
  );

  // --- Etat filtre ---
  const [filtreActif, setFiltreActif] = useState(false);

  // --- Etat categories expandues ---
  const [expandedCategories, setExpandedCategories] = useState(new Set());

  // --- Etat "deplier tout" ---
  const [allExpanded, setAllExpanded] = useState(false);

  // --- Etat valeurs des elements ---
  const [elementsValues, setElementsValues] = useState(() => {
    const initial = {};
    SAISIE_CATEGORIES.forEach((cat) => {
      cat.elements.forEach((el) => {
        initial[el.id] = el.defaultValue;
      });
    });
    return initial;
  });

  // --- Etat checkboxes report ---
  const [reportChecked, setReportChecked] = useState(() => {
    const initial = {};
    SAISIE_CATEGORIES.forEach((cat) => {
      cat.elements.forEach((el) => {
        initial[el.id] = false;
      });
    });
    return initial;
  });

  // Formatage du nom pour le dropdown
  const formatSalarieName = (s, index) => {
    const code = String(index + 1).padStart(4, '0');
    const nom = s.identite?.nom || s.nom || '';
    const prenom = s.identite?.prenom || s.prenom || '';
    return `${code} - ${nom.toUpperCase()} ${prenom}`;
  };

  // Toggle une categorie
  const toggleCategory = useCallback((categoryId) => {
    setExpandedCategories((prev) => {
      const next = new Set(prev);
      if (next.has(categoryId)) {
        next.delete(categoryId);
      } else {
        next.add(categoryId);
      }
      return next;
    });
  }, []);

  // Deplier tout / Replier tout
  const handleToggleAll = useCallback(() => {
    if (allExpanded) {
      setExpandedCategories(new Set());
      setAllExpanded(false);
    } else {
      const allIds = new Set(SAISIE_CATEGORIES.map((c) => c.id));
      setExpandedCategories(allIds);
      setAllExpanded(true);
    }
  }, [allExpanded]);

  // Voir tous les elements (expand all)
  const handleVoirTous = useCallback(() => {
    const allIds = new Set(SAISIE_CATEGORIES.map((c) => c.id));
    setExpandedCategories(allIds);
    setAllExpanded(true);
  }, []);

  // Changement de valeur d'un element
  const handleElementChange = useCallback((id, value) => {
    setElementsValues((prev) => ({ ...prev, [id]: value }));
  }, []);

  // Changement de report
  const handleReportChange = useCallback((id, checked) => {
    setReportChecked((prev) => ({ ...prev, [id]: checked }));
  }, []);

  // Clear selection
  const handleClearSelection = useCallback(() => {
    setSelectedSalarieIndex('');
  }, []);

  // Scroll to top
  const handleScrollToTop = useCallback(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  // Memo pour le texte deplier
  const deplierLabel = useMemo(
    () => (allExpanded ? 'Replier tout' : 'Déplier tout'),
    [allExpanded]
  );

  return (
    <div style={styles.container}>
      {/* ======== BREADCRUMB ======== */}
      <div style={styles.breadcrumb}>
        <span>Bulletins</span>
        <span style={{ margin: '0 6px' }}>/</span>
        <span style={styles.breadcrumbActive}>Saisie des éléments</span>
      </div>

      {/* ======== TITRE ======== */}
      <h2 style={styles.pageTitle}>Saisie des éléments</h2>

      {/* ======== BARRE SELECTION SALARIE ======== */}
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

        {/* Bouton clear (rouge) */}
        <button
          type="button"
          style={styles.clearBtn}
          title="Effacer la sélection"
          onClick={handleClearSelection}
        >
          &times;
        </button>

        {/* Bouton fleche dropdown */}
        <button type="button" style={styles.dropdownArrowBtn} title="Liste déroulante">
          &#9660;
        </button>

        {/* Bouton icone liste */}
        <button type="button" style={styles.listIconBtn} title="Vue liste">
          <Icon name="list" size="sm" />
        </button>

        {/* Toolbar icones (7 icones vertes) */}
        <div style={{ display: 'flex', gap: 4, marginLeft: 8 }}>
          {TOOLBAR_ICONS.map((icon) => (
            <button
              key={icon.name}
              title={icon.title}
              style={styles.toolbarBtn}
              type="button"
            >
              <Icon name={icon.name} size="sm" />
            </button>
          ))}
        </div>

        {/* Filtre */}
        <div style={styles.filterGroup}>
          <input
            type="checkbox"
            checked={filtreActif}
            onChange={(e) => setFiltreActif(e.target.checked)}
            id="saisie-filtre"
          />
          <label htmlFor="saisie-filtre" style={{ cursor: 'pointer' }}>
            Filtre :
          </label>
          <span style={{ color: '#9ca3af' }}>Aucun</span>
        </div>
      </div>

      {/* ======== BOUTONS D'ACTION ======== */}
      <div style={styles.actionsRow}>
        {ACTION_BUTTONS.map((btn) => (
          <button
            key={btn.id}
            type="button"
            style={btn.variant === 'solid' ? styles.btnSolid : styles.btnOutline}
          >
            {btn.label}
          </button>
        ))}
      </div>

      {/* ======== SECTION PERIODE DU BULLETIN ======== */}
      <div style={styles.section} className="wizard-form-section">
        <h4 style={styles.sectionTitle}>Période du bulletin</h4>
        <div style={styles.periodeText}>
          Période de paie, du {PERIODE_DEFAULTS.du} au {PERIODE_DEFAULTS.au}
        </div>
        <div style={styles.periodeText}>
          Paiement, le {PERIODE_DEFAULTS.paiementLe}
        </div>
      </div>

      {/* ======== SECTION REMUNERATION ======== */}
      <div style={styles.section} className="wizard-form-section">
        <h4 style={styles.sectionTitle}>Rémunération</h4>

        {/* Liens et info */}
        <div style={styles.remunerationHeader}>
          <div style={styles.remunerationLinks}>
            <button type="button" style={styles.greenLink} onClick={handleVoirTous}>
              Voir tous les éléments
            </button>
            <button type="button" style={styles.greenLink} onClick={handleToggleAll}>
              {deplierLabel}
            </button>
          </div>
          <span style={styles.infoIcon} title="Informations">?</span>
        </div>

        {/* En-tetes du tableau */}
        <div style={styles.tableHeaderRow}>
          <div style={styles.tableHeaderElement}>
            {TABLE_HEADERS[0].label}
          </div>
          <div style={styles.tableHeaderValeur}>
            {TABLE_HEADERS[1].label}
          </div>
          <div style={styles.tableHeaderUnite}>
            {TABLE_HEADERS[2].label}
          </div>
          <div style={styles.tableHeaderReport}>
            {TABLE_HEADERS[3].label}
          </div>
          <div style={styles.tableHeaderInitiale}>
            {TABLE_HEADERS[4].label}
          </div>
        </div>

        {/* Liste des categories (accordeon) */}
        <div>
          {SAISIE_CATEGORIES.map((category, index) => {
            const isExpanded = expandedCategories.has(category.id);
            const bgColor = index % 2 === 0 ? '#fff' : '#f8fafc';

            return (
              <div key={category.id}>
                {/* Ligne de categorie */}
                <div
                  style={{
                    ...styles.categoryRow,
                    background: bgColor,
                  }}
                  onClick={() => toggleCategory(category.id)}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = '#f0fdf8';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = bgColor;
                  }}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      toggleCategory(category.id);
                    }
                  }}
                >
                  <span
                    style={{
                      ...styles.categoryChevron,
                      transform: isExpanded ? 'rotate(90deg)' : 'rotate(0deg)',
                    }}
                  >
                    &#9654;
                  </span>
                  <span style={styles.categoryLabel}>{category.label}</span>
                  {category.hasHelp && (
                    <span
                      style={styles.categoryHelpIcon}
                      title={`Aide : ${category.label}`}
                      onClick={(e) => e.stopPropagation()}
                    >
                      ?
                    </span>
                  )}
                </div>

                {/* Contenu expande */}
                {isExpanded && (
                  <div>
                    {category.elements.length === 0 ? (
                      <div style={styles.emptyText}>
                        Aucun élément à saisir
                      </div>
                    ) : (
                      category.elements.map((el) => (
                        <div key={el.id} style={styles.subElementRow}>
                          <div style={styles.subElementLabel}>
                            <span style={{ overflow: 'hidden', textOverflow: 'ellipsis' }}>
                              {el.label}
                            </span>
                            {el.hasHelp && (
                              <span style={styles.helpIcon} title={`Aide : ${el.label}`}>?</span>
                            )}
                          </div>
                          <input
                            type="text"
                            value={elementsValues[el.id] || el.defaultValue}
                            onChange={(e) => handleElementChange(el.id, e.target.value)}
                            style={styles.subElementInput}
                          />
                          <span style={styles.subElementUnite}>
                            {el.unite || ''}
                          </span>
                          <div style={styles.subElementCheckbox}>
                            <input
                              type="checkbox"
                              checked={reportChecked[el.id] || false}
                              onChange={(e) => handleReportChange(el.id, e.target.checked)}
                            />
                          </div>
                          <span style={styles.subElementInitiale}>
                            {el.defaultValue}
                          </span>
                        </div>
                      ))
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* ======== BOUTON SCROLL TO TOP ======== */}
      <button
        type="button"
        style={styles.scrollToTop}
        onClick={handleScrollToTop}
        title="Retour en haut"
      >
        &#9650;
      </button>
    </div>
  );
}

export default SaisieElements;
