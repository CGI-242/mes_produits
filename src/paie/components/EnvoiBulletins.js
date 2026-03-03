import React, { useState } from 'react';

export default function EnvoiBulletins({ onClose }) {
  const [placeDigitale, setPlaceDigitale] = useState(false);
  const [sageHR, setSageHR] = useState(true);
  const [inclureMoisEnvoyes, setInclureMoisEnvoyes] = useState(false);

  const toggleStyle = (active) => ({
    display: 'inline-flex', alignItems: 'center', gap: 6,
    padding: '4px 12px', fontSize: 12, fontWeight: 600,
    borderRadius: 20, cursor: 'pointer', border: 'none',
    background: active ? '#00815d' : '#e5e7eb',
    color: active ? '#fff' : '#6b7280',
    transition: 'all 0.2s'
  });

  return (
    <div style={{
      position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.4)',
      display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 9999
    }} onClick={onClose}>
      <div style={{
        background: '#fff', borderRadius: 12, padding: '32px 40px',
        maxWidth: 580, width: '90%', boxShadow: '0 20px 60px rgba(0,0,0,0.15)'
      }} onClick={e => e.stopPropagation()}>
        <h2 style={{ fontSize: 20, fontWeight: 700, marginBottom: 24 }}>Envoi des bulletins</h2>

        {/* Toggle row */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 24, marginBottom: 20 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <button style={toggleStyle(placeDigitale)} onClick={() => { setPlaceDigitale(!placeDigitale); if (!placeDigitale) setSageHR(false); }}>
              {placeDigitale ? 'OUI' : 'NON'}
            </button>
            <span style={{ fontSize: 13, color: placeDigitale ? '#1a3c34' : '#9ca3af' }}>La Place Digitale</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <button style={toggleStyle(sageHR)} onClick={() => { setSageHR(!sageHR); if (!sageHR) setPlaceDigitale(false); }}>
              {sageHR ? 'OUI' : 'NON'}
            </button>
            <span style={{ fontSize: 13, color: sageHR ? '#1a3c34' : '#9ca3af' }}>Motua+ HR</span>
          </div>
        </div>

        {/* Toggle inclure */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 24 }}>
          <button style={toggleStyle(inclureMoisEnvoyes)} onClick={() => setInclureMoisEnvoyes(!inclureMoisEnvoyes)}>
            {inclureMoisEnvoyes ? 'OUI' : 'NON'}
          </button>
          <span style={{ fontSize: 13, color: '#374151' }}>Inclure les bulletins du mois déjà envoyés</span>
        </div>

        {/* Info text */}
        <p style={{ fontSize: 13, color: '#374151', lineHeight: 1.6, marginBottom: 16 }}>
          La Place Digitale n'est pas active sur ce dossier. Nous vous rappelons qu'afin de garantir la protection des données personnelles des salariés, il est nécessaire de posséder un coffre-fort
        </p>
        <p style={{ fontSize: 13, color: '#374151', lineHeight: 1.6, marginBottom: 24 }}>
          Confirmez-vous l'envoi des bulletins du mois en cours vers les services de dématérialisation des bulletins ?
        </p>

        {/* Buttons */}
        <div style={{ display: 'flex', justifyContent: 'center', gap: 16 }}>
          <button onClick={onClose} style={{
            padding: '10px 32px', fontSize: 14, fontWeight: 500,
            color: '#374151', background: '#fff', border: '1px solid #d1d5db',
            borderRadius: 20, cursor: 'pointer'
          }}>
            Non
          </button>
          <button style={{
            padding: '10px 32px', fontSize: 14, fontWeight: 600,
            color: '#fff', background: '#00815d', border: 'none',
            borderRadius: 20, cursor: 'pointer'
          }}>
            Oui
          </button>
        </div>
      </div>
    </div>
  );
}
