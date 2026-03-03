import React, { useState } from 'react';
import Icon from '../../dashboard/Icon';
import '../Paie.css';

function PaieMainDashboard({ salaries = [], etablissements = [] }) {
  const [showAlertModal, setShowAlertModal] = useState(true);

  const cards = [
    { id: 'masse', label: 'Masse salariale', value: '0,00 \u20ac', sub: '0,00 \u20ac', icon: 'euro' },
    { id: 'effectif', label: 'Effectif', value: `${salaries.length} salari\u00e9(s)`, sub: '0 salari\u00e9(s)', icon: 'people' },
    { id: 'absences', label: "Jours d'absences", value: '0', sub: '0', icon: 'calendar' },
    { id: 'conges', label: 'Jours de cong\u00e9s', value: '0', sub: '0', icon: 'calendar' },
  ];

  return (
    <div style={{ padding: 24 }}>
      {/* Banni\u00e8re info */}
      <div style={{ background: '#e8f4fd', border: '1px solid #b6d4fe', borderRadius: 6, padding: '10px 16px', marginBottom: 20, display: 'flex', alignItems: 'center', gap: 8 }}>
        <Icon name="info" size="sm" style={{ color: '#0d6efd' }} />
        <span style={{ fontSize: 13, color: '#334155' }}>
          D\u00e9couvrez le replay de notre webinaire sur les nouveaut\u00e9s de la mise \u00e0 jour de Janvier 2026 dans votre fil d'actualit\u00e9
        </span>
      </div>

      {/* Statut mise \u00e0 jour */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 20 }}>
        <Icon name="check" size="sm" style={{ color: '#00815d' }} />
        <span style={{ fontSize: 13, color: '#00815d' }}>Actualis\u00e9</span>
      </div>

      {/* Cartes de donn\u00e9es */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16, marginBottom: 24 }}>
        {cards.map(card => (
          <div key={card.id} style={{ background: '#fff', border: '1px solid #e2e8f0', borderRadius: 8, padding: 16 }}>
            <div style={{ fontSize: 12, color: '#64748b', marginBottom: 8 }}>{card.label}</div>
            <div style={{ fontSize: 22, fontWeight: 700, color: '#1e293b', marginBottom: 4 }}>{card.value}</div>
            <div style={{ fontSize: 12, color: '#94a3b8' }}>{card.sub}</div>
          </div>
        ))}
      </div>

      {/* Section Bulletins + DSN */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
        {/* Bulletins */}
        <div style={{ background: '#fff', border: '1px solid #e2e8f0', borderRadius: 8, padding: 16 }}>
          <div style={{ fontWeight: 600, fontSize: 14, marginBottom: 12 }}>Bulletins</div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
            <span style={{ fontSize: 13, color: '#64748b' }}>\u00c0 calculer :</span>
            <span style={{ fontWeight: 600, fontSize: 13 }}>{salaries.length}</span>
          </div>
          <div style={{ background: '#f1f5f9', borderRadius: 4, height: 8, marginBottom: 12 }}>
            <div style={{ background: '#94a3b8', borderRadius: 4, height: 8, width: '0%' }} />
          </div>
          <div style={{ display: 'flex', gap: 8 }}>
            <button style={{ background: '#00815d', color: '#fff', border: 'none', borderRadius: 4, padding: '6px 14px', fontSize: 13, cursor: 'pointer' }}>Calculer</button>
            <button style={{ background: '#fff', color: '#334155', border: '1px solid #d1d5db', borderRadius: 4, padding: '6px 14px', fontSize: 13, cursor: 'pointer' }}>\u00c9diter</button>
          </div>
        </div>

        {/* DSN */}
        <div style={{ background: '#fff', border: '1px solid #e2e8f0', borderRadius: 8, padding: 16 }}>
          <div style={{ fontWeight: 600, fontSize: 14, marginBottom: 12 }}>D\u00e9clarations DSN</div>
          <p style={{ fontSize: 13, color: '#64748b', marginBottom: 12 }}>Aucune DSN</p>
          <div style={{ background: '#f1f5f9', borderRadius: 4, height: 8, marginBottom: 12 }}>
            <div style={{ background: '#94a3b8', borderRadius: 4, height: 8, width: '0%' }} />
          </div>
          <div style={{ display: 'flex', gap: 16, fontSize: 12, color: '#64748b' }}>
            <span>Mensuelles &#10003;</span>
            <span>SADV &#10003;</span>
            <span>Arr\u00eats &#10003;</span>
            <span>FCTU &#10003;</span>
          </div>
        </div>
      </div>

      {/* Modal alerte taux AT */}
      {showAlertModal && (
        <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000 }}>
          <div style={{ background: '#1e293b', color: '#fff', borderRadius: 10, padding: 28, maxWidth: 500, width: '90%' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 16 }}>
              <Icon name="warning" size="md" style={{ color: '#f59e0b' }} />
              <h3 style={{ margin: 0, fontSize: 16, fontWeight: 600 }}>Fiabilisation des taux AT</h3>
            </div>
            <p style={{ fontSize: 13, lineHeight: 1.6, marginBottom: 12 }}>
              Pour fiabiliser les prochains imports de taux AT, une nouvelle option intitul\u00e9e <strong>Ne plus utiliser</strong> a \u00e9t\u00e9 ajout\u00e9e.
            </p>
            <ol style={{ fontSize: 13, lineHeight: 1.6, paddingLeft: 20, marginBottom: 12 }}>
              <li>Acc\u00e9dez aux fiches des \u00e9tablissements pour v\u00e9rifier les taux AT enregistr\u00e9s.</li>
              <li>En cas de doublon ou de taux AT obsol\u00e8tes, activez l'option <strong>Ne plus utiliser</strong> sur OUI pour les taux concern\u00e9s.</li>
            </ol>
            <p style={{ fontSize: 13, lineHeight: 1.6, marginBottom: 20 }}>
              Ainsi, lors de la prochaine mise \u00e0 jour automatique, seuls les taux AT actifs seront mis \u00e0 jour.
            </p>
            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 8 }}>
              <button onClick={() => setShowAlertModal(false)} style={{ background: 'transparent', color: '#94a3b8', border: '1px solid #475569', borderRadius: 4, padding: '6px 14px', fontSize: 13, cursor: 'pointer' }}>
                Me le rappeler plus tard
              </button>
              <button onClick={() => setShowAlertModal(false)} style={{ background: '#00815d', color: '#fff', border: 'none', borderRadius: 4, padding: '6px 14px', fontSize: 13, cursor: 'pointer' }}>
                J'ai compris
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default PaieMainDashboard;
