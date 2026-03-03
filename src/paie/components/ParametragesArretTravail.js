import React, { useState } from 'react';
import Icon from '../../dashboard/Icon';
import WizardAccordion from './wizard/WizardAccordion';

// ============================================================
// DATA CONSTANTS
// ============================================================

const METHODES_VALORISATION = [
  { value: 'jours_ouvres_moyens', label: 'Jours ouvrés moyens' },
  { value: 'jours_ouvres_reels', label: 'Jours ouvrés réels' },
  { value: 'jours_calendaires', label: 'Jours calendaires' },
  { value: 'heures_reelles', label: 'Heures réelles' },
];

const PLANNINGS_JOURS = [
  { value: 'dossier', label: 'Dossier' },
  { value: 'salarie', label: 'Salarié' },
  { value: 'personnalise', label: 'Personnalisé' },
];

const CATEGORIES_RADIO = [
  { value: 'toutes', label: 'Toutes catégories' },
  { value: 'par_categorie', label: 'Par catégorie' },
];

const SUBROGATION_OPTIONS = [
  { value: 'non', label: 'Non' },
  { value: 'tous', label: 'Tous les salariés' },
  { value: 'par_categorie', label: 'Par catégorie' },
];

const PARAMS_ACTIVATION = [
  {
    key: 'calcul_auto',
    label: 'Activer le calcul automatique de l\'indemnisation arrêt de travail',
    hasHelp: true,
    defaultValue: false,
  },
];

const PARAMS_MAINTIEN = [
  {
    key: 'maintien_maladie',
    label: 'Y a-t-il maintien de salaire pour les arrêts de travail maladie ?',
    hasHelp: false,
    defaultValue: false,
  },
  {
    key: 'maintien_at',
    label: 'Y a-t-il maintien de salaire pour les arrêts de travail accident de travail ?',
    hasHelp: false,
    defaultValue: false,
  },
  {
    key: 'maintien_maladie_pro',
    label: 'Y a-t-il maintien de salaire pour les arrêts de travail maladie professionnelle ?',
    hasHelp: false,
    defaultValue: false,
  },
  {
    key: 'maintien_accident_trajet',
    label: 'Y a-t-il maintien de salaire pour les arrêts de travail accident de trajet ?',
    hasHelp: false,
    defaultValue: false,
  },
  {
    key: 'maintien_net',
    label: 'Maintien du net (Non = maintien du brut) ?',
    hasHelp: false,
    defaultValue: true,
  },
];

const PARAMS_IJSS = [
  {
    key: 'evaluation_ijss',
    label: 'Évaluation des IJSS pour les absences de type arrêts de travail ?',
    hasHelp: true,
    defaultValue: true,
  },
  {
    key: 'subrogation_societe',
    label: 'La subrogation est-elle appliquée dans votre société ?',
    hasHelp: true,
    defaultValue: true,
  },
];

// ============================================================
// INLINE TOGGLE COMPONENT
// ============================================================

function Toggle({ value, onChange }) {
  return (
    <button
      type="button"
      onClick={onChange}
      style={{
        padding: '3px 10px',
        borderRadius: 4,
        border: 'none',
        fontSize: 11,
        fontWeight: 600,
        cursor: 'pointer',
        minWidth: 36,
        background: value ? '#00815d' : '#e2e8f0',
        color: value ? '#fff' : '#64748b',
      }}
    >
      {value ? 'OUI' : 'NON'}
    </button>
  );
}

// ============================================================
// COLLAPSIBLE SUB-SECTION
// ============================================================

function SubSection({ title, hasHelp, defaultOpen, children }) {
  const [open, setOpen] = useState(defaultOpen !== undefined ? defaultOpen : true);

  return (
    <div style={{ borderBottom: '1px solid #f3f4f6' }}>
      <button
        type="button"
        onClick={() => setOpen(!open)}
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 6,
          width: '100%',
          background: '#f9fafb',
          border: 'none',
          padding: '8px 12px',
          cursor: 'pointer',
          fontSize: 12,
          fontWeight: 600,
          color: '#374151',
          textAlign: 'left',
        }}
      >
        <span style={{ transition: 'transform 0.2s', transform: open ? 'rotate(90deg)' : 'rotate(0deg)', display: 'inline-flex' }}>
          <Icon name="chevron-right" size="sm" />
        </span>
        <span>{title}</span>
        {hasHelp && (
          <Icon name="info" size="sm" style={{ color: '#9ca3af', cursor: 'help', marginLeft: 2 }} />
        )}
      </button>
      {open && (
        <div style={{ padding: 0 }}>
          {children}
        </div>
      )}
    </div>
  );
}

// ============================================================
// MAIN COMPONENT
// ============================================================

function ParametragesArretTravail() {
  // --- Section 1: Valorisation des absences ---
  const [categorieMode, setCategorieMode] = useState('toutes');
  const [methodeValorisation, setMethodeValorisation] = useState('jours_ouvres_moyens');
  const [planningJours, setPlanningJours] = useState('dossier');

  // --- Section 2: Gestion des IJSS ---
  const [subrogationMode, setSubrogationMode] = useState('tous');
  const [nbMoisSubroges, setNbMoisSubroges] = useState('6');

  // --- Section 3: Autres paramétrages - toggles ---
  const buildInitialToggles = () => {
    const toggles = {};
    PARAMS_ACTIVATION.forEach(p => { toggles[p.key] = p.defaultValue; });
    PARAMS_MAINTIEN.forEach(p => { toggles[p.key] = p.defaultValue; });
    PARAMS_IJSS.forEach(p => { toggles[p.key] = p.defaultValue; });
    return toggles;
  };
  const [toggles, setToggles] = useState(buildInitialToggles);
  const [searchFilter, setSearchFilter] = useState('');

  // --- Accordion open states ---
  const [section1Open, setSection1Open] = useState(true);
  const [section2Open, setSection2Open] = useState(false);
  const [section3Open, setSection3Open] = useState(false);

  const toggleParam = (key) => {
    setToggles(prev => ({ ...prev, [key]: !prev[key] }));
  };

  // --- Filter rows by search ---
  const filterRows = (rows) => {
    if (!searchFilter.trim()) return rows;
    const q = searchFilter.toLowerCase();
    return rows.filter(r => r.label.toLowerCase().includes(q));
  };

  const filteredActivation = filterRows(PARAMS_ACTIVATION);
  const filteredMaintien = filterRows(PARAMS_MAINTIEN);
  const filteredIjss = filterRows(PARAMS_IJSS);

  // --- Handlers ---
  const handleSave = () => {
    // Placeholder for save logic
  };

  const handleCancel = () => {
    // Placeholder for cancel logic
  };

  // ============================================================
  // RENDER HELPERS
  // ============================================================

  const renderParamRow = (param) => (
    <div
      key={param.key}
      style={{
        display: 'flex',
        alignItems: 'center',
        padding: '8px 12px',
        borderBottom: '1px solid #f3f4f6',
        fontSize: 12,
        color: '#374151',
      }}
    >
      <div style={{ flex: 1, paddingRight: 8 }}>{param.label}</div>
      <div style={{ width: 40, textAlign: 'center', flexShrink: 0 }}>
        {param.hasHelp && (
          <Icon name="info" size="sm" style={{ color: '#9ca3af', cursor: 'help' }} />
        )}
      </div>
      <div style={{ width: 80, textAlign: 'center', flexShrink: 0 }}>
        <Toggle value={toggles[param.key]} onChange={() => toggleParam(param.key)} />
      </div>
      <div style={{ width: 60, flexShrink: 0 }} />
    </div>
  );

  // ============================================================
  // RENDER - ACCORDION SECTION (custom with defaultOpen support)
  // ============================================================

  const renderAccordion = (title, isOpen, setIsOpen, helpIcon, children) => (
    <div className="wizard-accordion">
      <button
        type="button"
        className="wizard-accordion-header"
        onClick={() => setIsOpen(!isOpen)}
      >
        <span style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          {title}
          {helpIcon && (
            <Icon name="info" size="sm" style={{ color: '#9ca3af', cursor: 'help' }} />
          )}
        </span>
        <span className={`wizard-accordion-arrow ${isOpen ? 'open' : ''}`}>
          <Icon name="chevron-down" size="sm" />
        </span>
      </button>
      {isOpen && (
        <div className="wizard-accordion-body">
          {children}
        </div>
      )}
    </div>
  );

  // ============================================================
  // RENDER
  // ============================================================

  return (
    <div style={{ padding: 24 }}>
      {/* Page title */}
      <h2 style={{ fontSize: 18, fontWeight: 600, margin: '0 0 20px', color: '#1a2b3c' }}>
        Paramétrages arrêt de travail
      </h2>

      {/* ============================== */}
      {/* SECTION 1: Valorisation des absences */}
      {/* ============================== */}
      {renderAccordion(
        'Valorisation des absences',
        section1Open,
        setSection1Open,
        true,
        <>
          {/* Radio: catégorie */}
          <div className="wizard-form-section">
            <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 16 }}>
              {CATEGORIES_RADIO.map(opt => (
                <label key={opt.value} style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 13, cursor: 'pointer', color: '#374151' }}>
                  <input
                    type="radio"
                    name="categorie_mode"
                    value={opt.value}
                    checked={categorieMode === opt.value}
                    onChange={() => setCategorieMode(opt.value)}
                    style={{ accentColor: '#00815d' }}
                  />
                  {opt.label}
                </label>
              ))}
            </div>

            {/* Dropdown: Méthode de valorisation */}
            <div className="wizard-form-row">
              <div className="wizard-form-group">
                <label>Méthode de valorisation des absences / maintien</label>
                <select
                  value={methodeValorisation}
                  onChange={e => setMethodeValorisation(e.target.value)}
                >
                  {METHODES_VALORISATION.map(m => (
                    <option key={m.value} value={m.value}>{m.label}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* Dropdown: Planning des jours travaillés */}
            <div className="wizard-form-row">
              <div className="wizard-form-group">
                <label>Planning des jours travaillés</label>
                <select
                  value={planningJours}
                  onChange={e => setPlanningJours(e.target.value)}
                >
                  {PLANNINGS_JOURS.map(p => (
                    <option key={p.value} value={p.value}>{p.label}</option>
                  ))}
                </select>
              </div>
            </div>
          </div>
        </>
      )}

      {/* ============================== */}
      {/* SECTION 2: Gestion des IJSS */}
      {/* ============================== */}
      {renderAccordion(
        'Gestion des IJSS',
        section2Open,
        setSection2Open,
        false,
        <>
          <div className="wizard-form-section">
            <h4>Subrogation</h4>

            {/* Radio: subrogation mode */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 16 }}>
              {SUBROGATION_OPTIONS.map(opt => (
                <label key={opt.value} style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 13, cursor: 'pointer', color: '#374151' }}>
                  <input
                    type="radio"
                    name="subrogation_mode"
                    value={opt.value}
                    checked={subrogationMode === opt.value}
                    onChange={() => setSubrogationMode(opt.value)}
                    style={{ accentColor: '#00815d' }}
                  />
                  {opt.label}
                </label>
              ))}
            </div>

            {/* Nombre de mois subrogés */}
            <div className="wizard-form-row">
              <div className="wizard-form-group" style={{ maxWidth: 260 }}>
                <label>Nombre de mois subrogés</label>
                <input
                  type="number"
                  min="0"
                  value={nbMoisSubroges}
                  onChange={e => setNbMoisSubroges(e.target.value)}
                />
              </div>
            </div>
          </div>
        </>
      )}

      {/* ============================== */}
      {/* SECTION 3: Autres paramétrages */}
      {/* ============================== */}
      {renderAccordion(
        'Autres paramétrages',
        section3Open,
        setSection3Open,
        false,
        <>
          {/* Table header row */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            padding: '8px 12px',
            background: '#f9fafb',
            borderBottom: '1px solid #e2e5ea',
            fontSize: 11,
            fontWeight: 600,
            color: '#6b7280',
            textTransform: 'uppercase',
            letterSpacing: '0.3px',
          }}>
            <div style={{ flex: 1, display: 'flex', alignItems: 'center', gap: 8 }}>
              <span>Élément</span>
              <div style={{ position: 'relative', display: 'inline-flex', alignItems: 'center' }}>
                <Icon name="search" size="sm" style={{ position: 'absolute', left: 6, color: '#9ca3af', pointerEvents: 'none' }} />
                <input
                  type="text"
                  placeholder="Rechercher..."
                  value={searchFilter}
                  onChange={e => setSearchFilter(e.target.value)}
                  style={{
                    paddingLeft: 24,
                    paddingRight: 8,
                    paddingTop: 4,
                    paddingBottom: 4,
                    border: '1px solid #d1d5db',
                    borderRadius: 4,
                    fontSize: 11,
                    fontWeight: 400,
                    color: '#374151',
                    textTransform: 'none',
                    letterSpacing: 'normal',
                    width: 160,
                  }}
                />
              </div>
            </div>
            <div style={{ width: 40, textAlign: 'center', flexShrink: 0 }}>Aide</div>
            <div style={{ width: 80, textAlign: 'center', flexShrink: 0 }}>Valeur</div>
            <div style={{ width: 60, textAlign: 'center', flexShrink: 0 }}>Unité</div>
          </div>

          {/* Sub-section: Activation du calcul automatique */}
          {filteredActivation.length > 0 && (
            <SubSection title="Activation du calcul automatique" defaultOpen={true}>
              {filteredActivation.map(renderParamRow)}
            </SubSection>
          )}

          {/* Sub-section: Paramètres société - Maintien */}
          {filteredMaintien.length > 0 && (
            <SubSection title="Paramètres société - Maintien" hasHelp defaultOpen={true}>
              {filteredMaintien.map(renderParamRow)}
            </SubSection>
          )}

          {/* Sub-section: Paramètres société - IJSS */}
          {filteredIjss.length > 0 && (
            <SubSection title="Paramètres société - IJSS" defaultOpen={true}>
              {filteredIjss.map(renderParamRow)}
            </SubSection>
          )}

          {/* Empty state when search returns no results */}
          {filteredActivation.length === 0 && filteredMaintien.length === 0 && filteredIjss.length === 0 && (
            <div style={{ textAlign: 'center', padding: 20, color: '#9ca3af', fontStyle: 'italic', fontSize: 12 }}>
              Aucun paramètre ne correspond à la recherche.
            </div>
          )}
        </>
      )}

      {/* ============================== */}
      {/* FOOTER BUTTONS */}
      {/* ============================== */}
      <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 8, marginTop: 24 }}>
        <button
          type="button"
          onClick={handleSave}
          style={{
            background: '#00815d',
            color: '#fff',
            border: 'none',
            borderRadius: 4,
            padding: '8px 16px',
            fontSize: 13,
            fontWeight: 600,
            cursor: 'pointer',
          }}
        >
          Enregistrer
        </button>
        <button
          type="button"
          onClick={handleCancel}
          style={{
            background: '#fff',
            color: '#334155',
            border: '1px solid #d1d5db',
            borderRadius: 4,
            padding: '8px 16px',
            fontSize: 13,
            fontWeight: 600,
            cursor: 'pointer',
          }}
        >
          Annuler
        </button>
      </div>
    </div>
  );
}

export default ParametragesArretTravail;
