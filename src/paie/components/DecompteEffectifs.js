import React from 'react';
import Icon from '../../dashboard/Icon';

const MOIS_COURTS = ['Jan', 'Févr', 'Mar', 'Avr', 'Mai', 'Juin', 'Juil', 'Aou', 'Sep', 'Oct', 'Nov', 'Déc'];

function DecompteEffectifs({ salaries = [] }) {
  return (
    <div style={{ padding: 24 }}>
      <h2 style={{ fontSize: 18, fontWeight: 600, marginBottom: 8 }}>Décompte des effectifs</h2>
      <p style={{ fontSize: 13, color: '#475569', marginBottom: 16 }}>
        Calcul d'effectifs réalisé selon les règles URSSAF Effectif Moyen Mensuel (EMM) en vue de calculer l'Effectif Moyen Annuel (EMA)
      </p>

      <div style={{ display: 'flex', gap: 8, marginBottom: 16 }}>
        <button style={{ background: '#00815d', color: '#fff', border: 'none', borderRadius: 4, padding: '6px 14px', fontSize: 13, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 6 }}>
          <Icon name="download" size="sm" /> Export Excel
        </button>
        <button style={{ background: '#00815d', color: '#fff', border: 'none', borderRadius: 4, padding: '6px 14px', fontSize: 13, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 6 }}>
          <Icon name="download" size="sm" /> Export PDF
        </button>
        <button style={{ background: '#00815d', color: '#fff', border: 'none', borderRadius: 4, padding: '6px 14px', fontSize: 13, cursor: 'pointer', marginLeft: 'auto' }}>
          Année précédente
        </button>
      </div>

      <div style={{ overflowX: 'auto' }}>
        <table className="wizard-table" style={{ width: '100%', minWidth: 900 }}>
          <thead>
            <tr>
              <th style={{ width: 60 }}>Code</th>
              <th>Nom</th>
              {MOIS_COURTS.map(m => (
                <th key={m} style={{ textAlign: 'center', fontSize: 11 }}>{m} 2026</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {salaries.length === 0 ? (
              <tr>
                <td colSpan={14} style={{ textAlign: 'center', padding: 30, color: '#999', fontSize: 13 }}>Aucune donnée</td>
              </tr>
            ) : (
              salaries.map((s, i) => (
                <tr key={i}>
                  <td style={{ fontSize: 12 }}>{s.code || String(i + 1).padStart(4, '0')}</td>
                  <td style={{ fontSize: 12 }}>{s.nom} {s.prenom}</td>
                  {MOIS_COURTS.map(m => (
                    <td key={m} style={{ textAlign: 'center', fontSize: 12 }}>0,000000</td>
                  ))}
                </tr>
              ))
            )}
            <tr style={{ fontWeight: 600, background: '#f1f5f9' }}>
              <td colSpan={2} style={{ fontSize: 12 }}>Total effectif (EMM)</td>
              {MOIS_COURTS.map(m => (
                <td key={m} style={{ textAlign: 'center', fontSize: 12 }}>0,000000</td>
              ))}
            </tr>
          </tbody>
        </table>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 16, marginTop: 16, background: '#f8fafc', borderRadius: 6, padding: 16 }}>
        <div>
          <div style={{ fontSize: 12, color: '#64748b' }}>Effectif global (total des EMM)</div>
          <div style={{ fontSize: 16, fontWeight: 600 }}>0,000000</div>
        </div>
        <div>
          <div style={{ fontSize: 12, color: '#64748b' }}>Nb de mois civils effectifs</div>
          <div style={{ fontSize: 16, fontWeight: 600 }}>0</div>
        </div>
        <div>
          <div style={{ fontSize: 12, color: '#64748b' }}>Effectif Moyen Annuel (EMA)</div>
          <div style={{ fontSize: 16, fontWeight: 600 }}>0,000000</div>
        </div>
      </div>
    </div>
  );
}

export default DecompteEffectifs;
