import React, { useState } from 'react';
import Icon from '../../dashboard/Icon';

const MOIS_LABELS = ['Janv.', 'Fevr.', 'Mars', 'Avr.', 'Mai', 'Juin', 'Juill.', 'Aout', 'Sept.', 'Oct.', 'Nov.', 'Dec.'];

function PaiementsPage() {
  const [exercice, setExercice] = useState(2026);
  const [dateExecution, setDateExecution] = useState('2026-01-31');
  const [showModal, setShowModal] = useState(null); // null, 'sepa', 'cfonb', 'warning'

  const cellStyle = {
    width: 40, height: 40, background: '#e5e7eb', border: '1px solid #d1d5db',
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    cursor: 'pointer', borderRadius: 2
  };
  const activeCellStyle = {
    ...cellStyle, background: '#e8f5e9', border: '1px solid #a5d6a7'
  };

  const renderMonthGrid = (type) => (
    <div>
      {/* Month headers */}
      <div style={{ display: 'flex', gap: 2, marginBottom: 4, paddingLeft: 30 }}>
        {MOIS_LABELS.map(m => (
          <div key={m} style={{ width: 40, textAlign: 'center', fontSize: 11, fontWeight: 500, color: '#374151' }}>
            {m}
          </div>
        ))}
      </div>
      {/* Row */}
      <div style={{ display: 'flex', gap: 2, alignItems: 'center' }}>
        <div style={{ width: 28 }}></div>
        {MOIS_LABELS.map((m, i) => (
          <div
            key={m}
            style={i === 0 ? activeCellStyle : cellStyle}
            onClick={() => {
              if (type === 'sepa') setShowModal('sepa');
              else if (type === 'cfonb') setShowModal('cfonb');
              else setShowModal('warning');
            }}
          >
            {i === 0 && type === 'ordre' && (
              <span style={{ fontSize: 9, border: '1px solid #94a3b8', borderRadius: 2, padding: '1px 3px', background: '#fff', color: '#64748b' }}>PDF</span>
            )}
            {i === 0 && type !== 'ordre' && (
              <Icon name="download" size="sm" style={{ color: '#64748b' }} />
            )}
          </div>
        ))}
      </div>
    </div>
  );

  return (
    <div style={{ padding: 24 }}>
      <h2 style={{ fontSize: 20, fontWeight: 700, margin: '0 0 16px' }}>Paiements</h2>

      {/* Exercice + navigation */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, fontSize: 13 }}>
          <span style={{ fontWeight: 500 }}>Exercice :</span>
          <select value={exercice} onChange={e => setExercice(Number(e.target.value))}
            style={{ padding: '5px 8px', fontSize: 13, border: '1px solid #d1d5db', borderRadius: 3, minWidth: 100 }}>
            <option value={2026}>2026</option>
            <option value={2025}>2025</option>
          </select>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 16, fontSize: 13 }}>
          <span style={{ color: '#00815d', cursor: 'pointer' }}>&#9664; Precedent</span>
          <span style={{ color: '#00815d', cursor: 'pointer' }}>Suivant &#9654;</span>
        </div>
      </div>

      {/* Warning banner */}
      <div style={{
        padding: '12px 16px', marginBottom: 20,
        background: '#fef2f2', borderLeft: '4px solid #ef4444',
        borderRadius: 4, fontSize: 13, color: '#374151'
      }}>
        Les coordonnees bancaires de certains salaries ne sont pas renseignees ou incompletes.
      </div>

      {/* Button */}
      <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: 24 }}>
        <button style={{
          padding: '8px 20px', fontSize: 13, fontWeight: 500,
          color: '#00815d', background: '#fff', border: '1px solid #00815d',
          borderRadius: 20, cursor: 'pointer'
        }}>
          Imprimer le rapport d'anomalies
        </button>
      </div>

      {/* Parametres de paiement */}
      <div style={{ marginBottom: 24 }}>
        <h3 style={{ fontSize: 15, fontWeight: 600, color: '#6b7280', marginBottom: 12 }}>Parametres de paiement</h3>
        <p style={{ fontSize: 13, color: '#00815d', fontWeight: 500, marginBottom: 12 }}>
          - Parametrage de la date d'execution
        </p>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13, marginLeft: 20 }}>
          <span>Date d'execution</span>
          <input type="date" value={dateExecution} onChange={e => setDateExecution(e.target.value)}
            style={{ padding: '5px 8px', fontSize: 13, border: '1px solid #d1d5db', borderRadius: 3 }}
          />
        </div>
      </div>

      {/* Fichier SEPA */}
      <div style={{ marginBottom: 32 }}>
        <h3 style={{ fontSize: 15, fontWeight: 600, marginBottom: 12, borderBottom: '1px solid #e2e5ea', paddingBottom: 8 }}>Fichier SEPA</h3>
        {renderMonthGrid('sepa')}
      </div>

      {/* Fichier CFONB */}
      <div style={{ marginBottom: 32 }}>
        <h3 style={{ fontSize: 15, fontWeight: 600, marginBottom: 12, borderBottom: '1px solid #e2e5ea', paddingBottom: 8 }}>Fichier CFONB</h3>
        {renderMonthGrid('cfonb')}
      </div>

      {/* Ordre de paiement */}
      <div style={{ marginBottom: 32 }}>
        <h3 style={{ fontSize: 15, fontWeight: 600, marginBottom: 12, borderBottom: '1px solid #e2e5ea', paddingBottom: 8 }}>Ordre de paiement</h3>
        {renderMonthGrid('ordre')}
      </div>

      {/* Modal: Donnees manquantes (SEPA) */}
      {showModal === 'sepa' && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.3)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 9999 }}
          onClick={() => setShowModal(null)}>
          <div style={{ background: '#fff', borderRadius: 8, padding: '28px 32px', maxWidth: 500, width: '90%', boxShadow: '0 10px 40px rgba(0,0,0,0.15)' }}
            onClick={e => e.stopPropagation()}>
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: 12, marginBottom: 16 }}>
              <Icon name="info" size="sm" style={{ color: '#00815d', marginTop: 4, flexShrink: 0 }} />
              <h3 style={{ fontSize: 18, fontWeight: 700, margin: 0 }}>Donnees manquantes ou erronees</h3>
            </div>
            <p style={{ fontSize: 13, color: '#374151', lineHeight: 1.6, marginBottom: 8 }}>
              Le fichier de virement peut ne pas etre valide.
            </p>
            <p style={{ fontSize: 13, color: '#374151', lineHeight: 1.6, marginBottom: 16 }}>
              Les coordonnees bancaires (IBAN/BIC) de certains salaries et/ou etablissements ne sont pas renseignees ou erronees.
            </p>
            <p style={{ fontSize: 13, color: '#374151', lineHeight: 1.6, marginBottom: 8 }}>
              Nous vous conseillons de consulter le rapport d'anomalies.
            </p>
            <p style={{ fontSize: 13, color: '#374151', lineHeight: 1.6, marginBottom: 24 }}>
              Voulez vous generer le fichier maintenant ?
            </p>
            <div style={{ display: 'flex', justifyContent: 'center', gap: 16 }}>
              <button onClick={() => setShowModal(null)} style={{
                padding: '8px 28px', fontSize: 14, fontWeight: 600,
                color: '#fff', background: '#00815d', border: 'none',
                borderRadius: 20, cursor: 'pointer'
              }}>OUI</button>
              <button onClick={() => setShowModal(null)} style={{
                padding: '8px 28px', fontSize: 14, fontWeight: 500,
                color: '#374151', background: '#fff', border: '1px solid #d1d5db',
                borderRadius: 20, cursor: 'pointer'
              }}>NON</button>
            </div>
          </div>
        </div>
      )}

      {/* Modal: Donnees manquantes (CFONB) */}
      {showModal === 'cfonb' && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.3)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 9999 }}
          onClick={() => setShowModal(null)}>
          <div style={{ background: '#fff', borderRadius: 8, padding: '28px 32px', maxWidth: 500, width: '90%', boxShadow: '0 10px 40px rgba(0,0,0,0.15)' }}
            onClick={e => e.stopPropagation()}>
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: 12, marginBottom: 16 }}>
              <Icon name="info" size="sm" style={{ color: '#00815d', marginTop: 4, flexShrink: 0 }} />
              <h3 style={{ fontSize: 18, fontWeight: 700, margin: 0 }}>Donnees manquantes ou erronees</h3>
            </div>
            <p style={{ fontSize: 13, color: '#374151', lineHeight: 1.6, marginBottom: 8 }}>
              Le fichier de virement peut ne pas etre valide.
            </p>
            <p style={{ fontSize: 13, color: '#374151', lineHeight: 1.6, marginBottom: 16 }}>
              Les coordonnees bancaires (RIB/n°emetteur) de certains salaries et/ou etablissements ne sont pas renseignees ou erronees.
            </p>
            <p style={{ fontSize: 13, color: '#374151', lineHeight: 1.6, marginBottom: 8 }}>
              Nous vous conseillons de consulter le rapport d'anomalies.
            </p>
            <p style={{ fontSize: 13, color: '#374151', lineHeight: 1.6, marginBottom: 24 }}>
              Voulez vous generer le fichier maintenant ?
            </p>
            <div style={{ display: 'flex', justifyContent: 'center', gap: 16 }}>
              <button onClick={() => setShowModal(null)} style={{
                padding: '8px 28px', fontSize: 14, fontWeight: 600,
                color: '#fff', background: '#00815d', border: 'none',
                borderRadius: 20, cursor: 'pointer'
              }}>OUI</button>
              <button onClick={() => setShowModal(null)} style={{
                padding: '8px 28px', fontSize: 14, fontWeight: 500,
                color: '#374151', background: '#fff', border: '1px solid #d1d5db',
                borderRadius: 20, cursor: 'pointer'
              }}>NON</button>
            </div>
          </div>
        </div>
      )}

      {/* Modal: Warning */}
      {showModal === 'warning' && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.3)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 9999 }}
          onClick={() => setShowModal(null)}>
          <div style={{ background: '#fff', borderRadius: 8, padding: '28px 32px', maxWidth: 420, width: '90%', boxShadow: '0 10px 40px rgba(0,0,0,0.15)' }}
            onClick={e => e.stopPropagation()}>
            <button onClick={() => setShowModal(null)} style={{
              position: 'absolute', top: 12, right: 16, background: 'none',
              border: 'none', fontSize: 18, cursor: 'pointer', color: '#6b7280'
            }}>&#10005;</button>
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: 16, marginBottom: 20 }}>
              <Icon name="warning" size="sm" style={{ color: '#f59e0b', fontSize: 24, flexShrink: 0 }} />
              <ul style={{ fontSize: 13, color: '#374151', lineHeight: 1.6, margin: 0, paddingLeft: 16 }}>
                <li>Paiement par virement impossible : pas de salaire a verser sur la periode demandee</li>
              </ul>
            </div>
            <div style={{ display: 'flex', justifyContent: 'flex-start' }}>
              <button onClick={() => setShowModal(null)} style={{
                padding: '6px 24px', fontSize: 13, fontWeight: 500,
                color: '#374151', background: '#fff', border: '1px solid #d1d5db',
                borderRadius: 4, cursor: 'pointer'
              }}>OK</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default PaiementsPage;
