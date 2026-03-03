import React, { useState } from 'react';
import Icon from '../../dashboard/Icon';

/* ================================================================== */
/*  Composant principal                                                */
/* ================================================================== */
export default function PrelevementSource() {
  const [exercice, setExercice] = useState('2026');
  const [expandedSections, setExpandedSections] = useState(['topaze', 'pas']);
  const [salarie, setSalarie] = useState('tous');

  /* ---------- helpers ---------- */
  const toggleSection = (key) => {
    setExpandedSections((prev) =>
      prev.includes(key) ? prev.filter((k) => k !== key) : [...prev, key]
    );
  };

  const isSectionOpen = (key) => expandedSections.includes(key);

  /* ---- styles communs ---- */
  const sectionHeaderStyle = {
    display: 'flex',
    alignItems: 'center',
    gap: 10,
    padding: '14px 0',
    cursor: 'pointer',
    userSelect: 'none',
    borderBottom: '1px solid #e2e5ea',
  };

  const chevronStyle = {
    fontSize: 12,
    color: '#00815d',
    width: 14,
    textAlign: 'center',
    flexShrink: 0,
  };

  const sectionTitleStyle = {
    fontSize: 14,
    fontWeight: 700,
    color: '#1a3c34',
  };

  /* ================================================================ */
  /*  RENDU                                                            */
  /* ================================================================ */
  return (
    <div style={{ padding: 24, fontFamily: "'Segoe UI', Roboto, sans-serif" }}>
      {/* ---- Titre principal ---- */}
      <h2 style={{ fontSize: 20, fontWeight: 700, margin: '0 0 8px', color: '#1a3c34' }}>
        Prelevement a la source
      </h2>
      <hr style={{ border: 'none', borderTop: '1px solid #e2e5ea', margin: '0 0 24px' }} />

      {/* ---- Selecteur exercice ---- */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 24 }}>
        <label style={{ fontSize: 13, fontWeight: 600, color: '#374151' }}>Exercice :</label>
        <select
          value={exercice}
          onChange={(e) => setExercice(e.target.value)}
          style={{
            fontSize: 13,
            padding: '6px 10px',
            borderRadius: 4,
            border: '1px solid #d1d5db',
            minWidth: 100,
          }}
        >
          <option value="2026">2026</option>
          <option value="2025">2025</option>
        </select>
      </div>

      {/* ============================================================ */}
      {/*  Section 1 : Fichiers pour appel de taux - service TOPAze     */}
      {/* ============================================================ */}
      <div style={{ marginBottom: 8 }}>
        <div style={sectionHeaderStyle} onClick={() => toggleSection('topaze')}>
          <span style={chevronStyle}>
            {isSectionOpen('topaze') ? '\u25BC' : '\u25B6'}
          </span>
          <span style={sectionTitleStyle}>
            Fichiers pour appel de taux - service TOPAze
          </span>
        </div>

        {isSectionOpen('topaze') && (
          <div style={{ padding: '20px 24px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 20 }}>
              <span style={{ fontSize: 13, color: '#374151' }}>
                Vous pouvez generer un fichier TOPAze pour les salaries entrants.
              </span>
              <Icon name="help" size="sm" color="green" style={{ cursor: 'pointer' }} />
            </div>

            <button
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 6,
                background: '#00815d',
                color: '#fff',
                border: 'none',
                borderRadius: 20,
                padding: '10px 24px',
                fontSize: 13,
                fontWeight: 600,
                cursor: 'pointer',
              }}
            >
              + Nouveau fichier
            </button>
          </div>
        )}
      </div>

      {/* ============================================================ */}
      {/*  Section 2 : Etat annuel PAS                                  */}
      {/* ============================================================ */}
      <div>
        <div style={sectionHeaderStyle} onClick={() => toggleSection('pas')}>
          <span style={chevronStyle}>
            {isSectionOpen('pas') ? '\u25BC' : '\u25B6'}
          </span>
          <span style={sectionTitleStyle}>Etat annuel PAS</span>
        </div>

        {isSectionOpen('pas') && (
          <div style={{ padding: '20px 24px' }}>
            {/* Label + Dropdown */}
            <div style={{ marginBottom: 20 }}>
              <label
                style={{
                  display: 'block',
                  fontSize: 13,
                  fontWeight: 500,
                  color: '#00815d',
                  marginBottom: 8,
                }}
              >
                Salarie
              </label>
              <select
                value={salarie}
                onChange={(e) => setSalarie(e.target.value)}
                style={{
                  fontSize: 13,
                  padding: '8px 12px',
                  borderRadius: 4,
                  border: '1px solid #d1d5db',
                  width: 500,
                  maxWidth: '100%',
                }}
              >
                <option value="tous">Tous les salaries</option>
              </select>
            </div>

            {/* Bouton Imprimer */}
            <button
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 6,
                color: '#00815d',
                border: '1px solid #00815d',
                background: '#fff',
                borderRadius: 20,
                padding: '10px 24px',
                fontSize: 13,
                fontWeight: 600,
                cursor: 'pointer',
              }}
            >
              Imprimer
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
