import React, { useState } from 'react';
import Icon from '../../dashboard/Icon';

const ETATS_SECTIONS = [
  { id: 'charges_payer', label: 'Etat des charges à payer', hasMonthly: true, hasQuarterly: true, hasYearly: true },
  { id: 'prep_ducs', label: 'Etat préparatoire DUCS', hasMonthly: true, hasQuarterly: true, hasYearly: true },
  { id: 'controle_ducs', label: 'Etat de contrôle de la DUCS', hasMonthly: true, hasQuarterly: true, hasYearly: true },
  { id: 'controle_ducs_cice', label: 'Etat de contrôle DUCS CICE', hasMonthly: true, hasQuarterly: true, hasYearly: true },
  { id: 'livre_paie', label: 'Livre de paie', hasMonthly: true, hasQuarterly: true, hasYearly: true },
  { id: 'fiche_individuelle', label: 'Fiche individuelle', hasMonthly: true, hasQuarterly: true, hasYearly: true },
  { id: 'fillon_tepa', label: 'Etat Fillon/TEPA', hasMonthly: true, hasQuarterly: true, hasYearly: true },
  { id: 'fillon_tepa_detail', label: 'Etat Fillon/TEPA détaillé', hasMonthly: true, hasQuarterly: true, hasYearly: true },
  { id: 'reduction_generale', label: 'Etat de contrôle de la Réduction Générale des cotisations Patronales', hasMonthly: true, hasQuarterly: true, hasYearly: true },
  { id: 'hs_hc_nombre', label: 'Détail des HS & HC en nombre', hasMonthly: true, hasQuarterly: true, hasYearly: true },
  { id: 'hs_hc_montant', label: 'Détail des HS & HC en montant', hasMonthly: true, hasQuarterly: true, hasYearly: true },
  { id: 'prep_dadsu', label: 'Etat préparatoire DADSU', hasMonthly: false, hasQuarterly: false, hasYearly: true },
];

const MOIS_LABELS = ['Janv.', 'Févr.', 'Mars', 'Avr.', 'Mai', 'Juin', 'Juill.', 'Août', 'Sept.', 'Oct.', 'Nov.', 'Déc.'];

const TRIMESTRES = [
  { label: 'T1', mois: [0, 1, 2] },
  { label: 'T2', mois: [3, 4, 5] },
  { label: 'T3', mois: [6, 7, 8] },
  { label: 'T4', mois: [9, 10, 11] },
];

function getLastDayOfMonth(year, month) {
  return new Date(year, month + 1, 0).getDate();
}

function formatDate(day, month, year) {
  const dd = String(day).padStart(2, '0');
  const mm = String(month + 1).padStart(2, '0');
  return `${dd}/${mm}/${year}`;
}

function getQuarterDates(year, quarterIndex) {
  const startMonth = quarterIndex * 3;
  const endMonth = startMonth + 2;
  return {
    dateDebut: formatDate(1, startMonth, year),
    dateFin: formatDate(getLastDayOfMonth(year, endMonth), endMonth, year),
  };
}

function getMonthDates(year, monthIndex) {
  return {
    dateDebut: formatDate(1, monthIndex, year),
    dateFin: formatDate(getLastDayOfMonth(year, monthIndex), monthIndex, year),
  };
}

function getYearDates(year) {
  return {
    dateDebut: formatDate(1, 0, year),
    dateFin: formatDate(31, 11, year),
  };
}

/* ------------------------------------------------------------------ */
/*  Petit badge PDF / XLS                                              */
/* ------------------------------------------------------------------ */
function TypeBadge({ type }) {
  const isPdf = type === 'PDF';
  return (
    <span
      style={{
        display: 'inline-block',
        fontSize: 9,
        fontWeight: 700,
        lineHeight: '14px',
        padding: '0 4px',
        borderRadius: 2,
        border: isPdf ? '1px solid #c62828' : '1px solid #1b5e20',
        color: isPdf ? '#c62828' : '#1b5e20',
        background: isPdf ? '#ffebee' : '#e8f5e9',
        letterSpacing: 0.3,
        userSelect: 'none',
      }}
    >
      {type}
    </span>
  );
}

/* ------------------------------------------------------------------ */
/*  Modal de sélection de dates                                        */
/* ------------------------------------------------------------------ */
function DateModal({ sectionLabel, dateDebut, dateFin, onValidate, onCancel, onChange }) {
  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 9999,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'rgba(0,0,0,0.38)',
      }}
      onClick={onCancel}
    >
      <div
        style={{
          background: '#fff',
          borderRadius: 8,
          boxShadow: '0 8px 32px rgba(0,0,0,0.22)',
          padding: '28px 32px 24px',
          minWidth: 380,
          maxWidth: 480,
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Titre */}
        <h3 style={{ margin: '0 0 20px', fontSize: 16, fontWeight: 700, color: '#1a3c34' }}>
          {sectionLabel}
        </h3>

        {/* Champs dates */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 28 }}>
          <label style={{ fontSize: 13, fontWeight: 500, color: '#374151' }}>Du</label>
          <input
            type="text"
            value={dateDebut}
            onChange={(e) => onChange('dateDebut', e.target.value)}
            style={{
              padding: '7px 10px',
              fontSize: 13,
              border: '1px solid #d1d5db',
              borderRadius: 4,
              width: 110,
              textAlign: 'center',
            }}
          />
          <label style={{ fontSize: 13, fontWeight: 500, color: '#374151' }}>au</label>
          <input
            type="text"
            value={dateFin}
            onChange={(e) => onChange('dateFin', e.target.value)}
            style={{
              padding: '7px 10px',
              fontSize: 13,
              border: '1px solid #d1d5db',
              borderRadius: 4,
              width: 110,
              textAlign: 'center',
            }}
          />
        </div>

        {/* Boutons */}
        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10 }}>
          <button
            onClick={onCancel}
            style={{
              padding: '8px 22px',
              fontSize: 13,
              fontWeight: 600,
              color: '#6b7280',
              background: '#fff',
              border: '1px solid #d1d5db',
              borderRadius: 20,
              cursor: 'pointer',
            }}
          >
            Annuler
          </button>
          <button
            onClick={onValidate}
            style={{
              padding: '8px 22px',
              fontSize: 13,
              fontWeight: 600,
              color: '#fff',
              background: '#00815d',
              border: 'none',
              borderRadius: 20,
              cursor: 'pointer',
            }}
          >
            Valider
          </button>
        </div>
      </div>
    </div>
  );
}

/* ================================================================== */
/*  Composant principal                                                */
/* ================================================================== */
export default function EtatsPaie() {
  const [exercice, setExercice] = useState(2026);
  const [expandedSections, setExpandedSections] = useState(new Set());
  const [showModal, setShowModal] = useState(null); // { sectionLabel, dateDebut, dateFin }

  /* ---------- helpers ---------- */
  const toggleSection = (id) => {
    setExpandedSections((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  const openModal = (sectionLabel, dateDebut, dateFin) => {
    setShowModal({ sectionLabel, dateDebut, dateFin });
  };

  const handleModalChange = (field, value) => {
    setShowModal((prev) => (prev ? { ...prev, [field]: value } : prev));
  };

  const hasAnyExpanded = expandedSections.size > 0;

  /* ---------- navigation (haut-droite) ---------- */
  const navigatePrev = () => {
    const ids = ETATS_SECTIONS.map((s) => s.id);
    const currentlyExpanded = ids.filter((id) => expandedSections.has(id));
    if (currentlyExpanded.length === 0) return;
    const firstExpIdx = ids.indexOf(currentlyExpanded[0]);
    if (firstExpIdx > 0) {
      const next = new Set();
      next.add(ids[firstExpIdx - 1]);
      setExpandedSections(next);
    }
  };

  const navigateNext = () => {
    const ids = ETATS_SECTIONS.map((s) => s.id);
    const currentlyExpanded = ids.filter((id) => expandedSections.has(id));
    if (currentlyExpanded.length === 0) return;
    const lastExpIdx = ids.indexOf(currentlyExpanded[currentlyExpanded.length - 1]);
    if (lastExpIdx < ids.length - 1) {
      const next = new Set();
      next.add(ids[lastExpIdx + 1]);
      setExpandedSections(next);
    }
  };

  /* ---------------------------------------------------------------- */
  /*  Grille PDF ou XLS                                                */
  /* ---------------------------------------------------------------- */
  const renderGrid = (type, section) => {
    const isPdf = type === 'PDF';

    const cellBase = {
      textAlign: 'center',
      padding: '6px 2px',
      cursor: 'pointer',
      userSelect: 'none',
      verticalAlign: 'middle',
      fontSize: 11,
      minWidth: 40,
      borderRight: '1px solid #c8e6c9',
    };

    const monthCellStyle = { ...cellBase, background: '#e8f5e9' };
    const quarterCellStyle = { ...cellBase, background: '#d0e8d0' };
    const yearCellStyle = { ...cellBase, background: '#c8e6c9' };

    const headerCellStyle = {
      textAlign: 'center',
      fontSize: 11,
      fontWeight: 600,
      padding: '6px 2px',
      color: '#374151',
      borderBottom: '1px solid #c8e6c9',
      minWidth: 40,
    };

    const labelCellStyle = {
      fontSize: 11,
      fontWeight: 600,
      padding: '6px 8px',
      whiteSpace: 'nowrap',
      color: '#1a3c34',
      borderRight: '1px solid #c8e6c9',
      background: '#f9fafb',
      width: 70,
    };

    return (
      <div style={{ marginBottom: 12 }}>
        {/* Titre du bloc */}
        <div
          style={{
            fontSize: 12,
            fontWeight: 700,
            color: isPdf ? '#c62828' : '#1b5e20',
            marginBottom: 4,
            display: 'flex',
            alignItems: 'center',
            gap: 6,
          }}
        >
          <TypeBadge type={type} />
        </div>

        <div style={{ overflowX: 'auto' }}>
          <table
            style={{
              borderCollapse: 'collapse',
              border: '1px solid #c8e6c9',
              width: '100%',
              tableLayout: 'fixed',
            }}
          >
            {/* En-tetes mois */}
            <thead>
              <tr>
                <th style={{ ...headerCellStyle, width: 70, background: '#f9fafb' }}></th>
                {MOIS_LABELS.map((m) => (
                  <th key={m} style={headerCellStyle}>
                    {m}
                  </th>
                ))}
              </tr>
            </thead>

            <tbody>
              {/* Ligne Mois */}
              {section.hasMonthly && (
                <tr>
                  <td style={labelCellStyle}>Mois</td>
                  {MOIS_LABELS.map((m, i) => {
                    const dates = getMonthDates(exercice, i);
                    return (
                      <td
                        key={m}
                        style={monthCellStyle}
                        title={`${section.label} - ${m} (${type})`}
                        onClick={() => openModal(section.label, dates.dateDebut, dates.dateFin)}
                      >
                        {i === 0 && <TypeBadge type={type} />}
                      </td>
                    );
                  })}
                </tr>
              )}

              {/* Ligne Trimestre */}
              {section.hasQuarterly && (
                <tr>
                  <td style={labelCellStyle}>Trimestre</td>
                  {TRIMESTRES.map((q, qi) =>
                    q.mois.map((mIdx, cellIdx) => {
                      const dates = getQuarterDates(exercice, qi);
                      const isFirstCellOfTrimester = cellIdx === 0;
                      return (
                        <td
                          key={`q${qi}-${cellIdx}`}
                          style={{
                            ...quarterCellStyle,
                            borderRight:
                              cellIdx === 2 ? '2px solid #a5d6a7' : '1px solid #c8e6c9',
                          }}
                          title={`${section.label} - ${q.label} (${type})`}
                          onClick={() => openModal(section.label, dates.dateDebut, dates.dateFin)}
                        >
                          {isFirstCellOfTrimester && qi === 0 && <TypeBadge type={type} />}
                        </td>
                      );
                    })
                  )}
                </tr>
              )}

              {/* Ligne Année */}
              {section.hasYearly && (
                <tr>
                  <td style={labelCellStyle}>Année</td>
                  <td
                    colSpan={12}
                    style={{
                      ...yearCellStyle,
                      textAlign: 'center',
                      cursor: 'pointer',
                    }}
                    title={`${section.label} - Année ${exercice} (${type})`}
                    onClick={() => {
                      const dates = getYearDates(exercice);
                      openModal(section.label, dates.dateDebut, dates.dateFin);
                    }}
                  >
                    <TypeBadge type={type} />
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    );
  };

  /* ================================================================ */
  /*  RENDU                                                            */
  /* ================================================================ */
  return (
    <div style={{ padding: 24, fontFamily: "'Segoe UI', Roboto, sans-serif" }}>
      {/* ---- En-tête ---- */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 8 }}>
        <h2 style={{ fontSize: 20, fontWeight: 700, margin: 0, color: '#1a3c34' }}>Etats de paie</h2>

        {/* Navigation Précédent / Suivant */}
        {hasAnyExpanded && (
          <div style={{ display: 'flex', alignItems: 'center', gap: 16, fontSize: 13 }}>
            <span
              onClick={navigatePrev}
              style={{ cursor: 'pointer', color: '#00815d', fontWeight: 600, userSelect: 'none' }}
            >
              &#9664; Précédent
            </span>
            <span
              onClick={navigateNext}
              style={{ cursor: 'pointer', color: '#00815d', fontWeight: 600, userSelect: 'none' }}
            >
              Suivant &#9654;
            </span>
          </div>
        )}
      </div>

      <hr style={{ border: 'none', borderTop: '1px solid #e2e5ea', margin: '12px 0 16px' }} />

      {/* ---- Sélecteur exercice ---- */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 12 }}>
        <label style={{ fontSize: 13, fontWeight: 600, color: '#374151' }}>Exercice :</label>
        <select
          value={exercice}
          onChange={(e) => setExercice(Number(e.target.value))}
          style={{
            fontSize: 13,
            padding: '6px 10px',
            borderRadius: 4,
            border: '1px solid #d1d5db',
            minWidth: 100,
          }}
        >
          <option value={2026}>2026</option>
          <option value={2025}>2025</option>
          <option value={2024}>2024</option>
        </select>
      </div>

      {/* ---- Filtre ---- */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 20 }}>
        <input type="checkbox" style={{ accentColor: '#00815d' }} />
        <span style={{ fontSize: 13, fontWeight: 600, color: '#00815d' }}>Filtre :</span>
        <span style={{ fontSize: 13, color: '#6b7280' }}>Aucun</span>
      </div>

      {/* ---- Sections accordion ---- */}
      <div>
        {ETATS_SECTIONS.map((section) => {
          const isExpanded = expandedSections.has(section.id);

          return (
            <div
              key={section.id}
              style={{
                border: '1px solid #e2e5ea',
                borderRadius: 6,
                marginBottom: 8,
                overflow: 'hidden',
              }}
            >
              {/* Barre titre */}
              <div
                onClick={() => toggleSection(section.id)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 10,
                  padding: '10px 14px',
                  background: isExpanded ? '#f0faf6' : '#fafbfc',
                  cursor: 'pointer',
                  userSelect: 'none',
                  borderBottom: isExpanded ? '1px solid #e2e5ea' : 'none',
                }}
              >
                <span
                  style={{
                    fontSize: 12,
                    color: '#00815d',
                    width: 14,
                    textAlign: 'center',
                    flexShrink: 0,
                  }}
                >
                  {isExpanded ? '\u25BC' : '\u25B6'}
                </span>
                <span style={{ fontSize: 13, fontWeight: 600, color: '#1a3c34' }}>
                  {section.label} ...
                </span>
              </div>

              {/* Contenu déplié */}
              {isExpanded && (
                <div style={{ padding: '14px 16px' }}>
                  {/* Grille PDF */}
                  {renderGrid('PDF', section)}

                  {/* Grille XLS (pas pour DADSU qui n'a que Année) */}
                  {renderGrid('XLS', section)}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* ---- Modal ---- */}
      {showModal && (
        <DateModal
          sectionLabel={showModal.sectionLabel}
          dateDebut={showModal.dateDebut}
          dateFin={showModal.dateFin}
          onChange={handleModalChange}
          onValidate={() => setShowModal(null)}
          onCancel={() => setShowModal(null)}
        />
      )}
    </div>
  );
}
