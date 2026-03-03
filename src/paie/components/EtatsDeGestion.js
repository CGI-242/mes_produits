import React from 'react';
import Icon from '../../dashboard/Icon';

/* ------------------------------------------------------------------ */
/*  Donnees                                                            */
/* ------------------------------------------------------------------ */
const etatsGestion = [
  { label: 'Recapitulatif des conges payes', pdf: true, xls: true },
  { label: 'Provisions pour conges payes a date', pdf: true, xls: true },
  { label: 'Recapitulatif des RTT', pdf: true, xls: true },
  { label: 'Recapitulatif des repos compensateurs', pdf: true, xls: true },
  { label: 'Abondements du compte personnel de formation', pdf: true, xls: true },
  { label: 'Recapitulatif des remunerations', pdf: true, xls: true },
  { label: 'Etat detaille des remunerations', pdf: true, xls: true },
  { label: 'Etat de controle de la saisie des elements', pdf: true, xls: true },
];

const editionsAdmin = [
  { label: 'Etat des absences', pdf: true, xls: true },
  { label: 'Courrier annuel DIF', pdf: true, xls: false },
  { label: 'Liste des salaries', pdf: false, xls: true },
];

/* ------------------------------------------------------------------ */
/*  Sous-composant DocBadge                                            */
/* ------------------------------------------------------------------ */
function DocBadge({ type }) {
  return (
    <span
      onClick={() => {}}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: 4,
        border: '1px solid #d1d5db',
        borderRadius: 3,
        padding: '3px 6px',
        fontSize: 11,
        color: '#374151',
        background: '#fff',
        cursor: 'pointer',
        userSelect: 'none',
        fontWeight: 500,
      }}
    >
      <Icon name="document" size="sm" />
      {type === 'pdf' ? 'PDF' : 'XLS'}
    </span>
  );
}

/* ------------------------------------------------------------------ */
/*  Ligne de document                                                  */
/* ------------------------------------------------------------------ */
function DocRow({ label, pdf, xls, index }) {
  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '14px 24px',
        background: index % 2 === 0 ? '#fff' : '#f9fafb',
      }}
    >
      <span style={{ fontSize: 13, color: '#1a3c34' }}>{label}</span>
      <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
        {pdf && <DocBadge type="pdf" />}
        {xls && <DocBadge type="xls" />}
      </div>
    </div>
  );
}

/* ================================================================== */
/*  Composant principal                                                */
/* ================================================================== */
export default function EtatsDeGestion() {
  return (
    <div style={{ padding: 24, fontFamily: "'Segoe UI', Roboto, sans-serif" }}>
      {/* ---- Titre principal ---- */}
      <h2 style={{ fontSize: 20, fontWeight: 700, margin: '0 0 8px', color: '#1a3c34' }}>
        Etats de gestion
      </h2>
      <hr style={{ border: 'none', borderTop: '1px solid #e2e5ea', margin: '0 0 24px' }} />

      {/* ---- Section : Etats de gestion ---- */}
      <h3 style={{ fontSize: 15, fontWeight: 700, color: '#1a3c34', margin: '0 0 12px' }}>
        Etats de gestion
      </h3>
      <div
        style={{
          border: '1px solid #e2e5ea',
          borderRadius: 6,
          overflow: 'hidden',
          marginBottom: 8,
        }}
      >
        {etatsGestion.map((item, i) => (
          <DocRow key={item.label} label={item.label} pdf={item.pdf} xls={item.xls} index={i} />
        ))}
      </div>

      {/* ---- Section : Editions administratives ---- */}
      <h3
        style={{
          fontSize: 15,
          fontWeight: 700,
          color: '#1a3c34',
          margin: '32px 0 12px',
        }}
      >
        Editions administratives
      </h3>
      <div
        style={{
          border: '1px solid #e2e5ea',
          borderRadius: 6,
          overflow: 'hidden',
        }}
      >
        {editionsAdmin.map((item, i) => (
          <DocRow key={item.label} label={item.label} pdf={item.pdf} xls={item.xls} index={i} />
        ))}
      </div>
    </div>
  );
}
