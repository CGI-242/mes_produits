import React, { useState, useMemo } from 'react';
import Icon from '../../dashboard/Icon';

const MOIS = [
  'Janvier',
  'Février',
  'Mars',
  'Avril',
  'Mai',
  'Juin',
  'Juillet',
  'Août',
  'Septembre',
  'Octobre',
  'Novembre',
  'Décembre',
];

const ANNEES = ['2020', '2021', '2022', '2023', '2024', '2025', '2026'];

export default function EgaliteFemmesHommes() {
  const [moisDebut, setMoisDebut] = useState('Février');
  const [anneeDebut, setAnneeDebut] = useState('2025');

  const moisFin = useMemo(() => {
    const idx = MOIS.indexOf(moisDebut);
    if (idx <= 0) {
      return MOIS[MOIS.length - 1];
    }
    return MOIS[idx - 1];
  }, [moisDebut]);

  const anneeFin = useMemo(() => {
    const idx = MOIS.indexOf(moisDebut);
    const anneeNum = parseInt(anneeDebut, 10);
    if (idx <= 0) {
      return String(anneeNum);
    }
    return String(anneeNum + 1);
  }, [moisDebut, anneeDebut]);

  const selectStyle = {
    padding: '8px 12px',
    fontSize: 13,
    border: '1px solid #d1d5db',
    borderRadius: 4,
    background: '#fff',
    color: '#1e293b',
    cursor: 'pointer',
  };

  return (
    <div style={{ padding: 24 }}>
      {/* Title */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
        <h2 style={{ fontSize: 20, fontWeight: 700, margin: 0 }}>
          Égalité Femmes / Hommes
        </h2>
        <Icon name="info" size="sm" style={{ cursor: 'pointer', color: '#00815d' }} />
      </div>

      <hr
        style={{
          border: 'none',
          borderTop: '1px solid #e2e5ea',
          margin: '16px 0 24px',
        }}
      />

      {/* Paragraph 1 */}
      <p style={{ fontSize: 13, color: '#374151', lineHeight: 1.6, marginBottom: 16 }}>
        Dans le cadre de la loi égalité Femmes/Hommes, toutes les entreprises d'au moins
        50 salariés doivent calculer et publier chaque année au 1er mars leur index de
        l'égalité professionnelle entre les hommes et les femmes.
      </p>

      {/* Paragraph 2 */}
      <p style={{ fontSize: 13, color: '#374151', lineHeight: 1.6, marginBottom: 20 }}>
        Le bouton <strong>Générer</strong> permet d'exporter les données salariés dans un
        fichier au format csv. Ce fichier de données pourra ensuite être intégré dans un
        fichier Excel (téléchargez{' '}
        <a href="#" style={{ color: '#00815d', fontWeight: 500, textDecoration: 'none' }}>
          le modèle
        </a>
        ) afin de calculer et préparer les données à renseigner dans l'indicateur 1 :{' '}
        <strong>Écart de rémunération entre les femmes et les hommes.</strong>
      </p>

      {/* Info banner */}
      <div
        style={{
          background: '#e8f5f1',
          borderRadius: 8,
          padding: '12px 16px',
          display: 'flex',
          gap: 12,
          alignItems: 'center',
          marginBottom: 24,
        }}
      >
        <span
          style={{
            width: 22,
            height: 22,
            borderRadius: '50%',
            background: '#0ea5e9',
            color: '#fff',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: 13,
            fontWeight: 700,
            flexShrink: 0,
          }}
        >
          i
        </span>
        <span style={{ fontSize: 13, color: '#374151', lineHeight: 1.5 }}>
          Apprenez en plus sur la Loi Égalité Femmes / Hommes en cliquant{' '}
          <a
            href="#"
            style={{
              color: '#0ea5e9',
              textDecoration: 'underline',
              fontWeight: 600,
            }}
          >
            ici
          </a>
          .
        </span>
      </div>

      {/* Subtitle */}
      <h3 style={{ fontSize: 14, fontWeight: 700, color: '#1e293b', marginBottom: 16 }}>
        Déterminez votre période de référence (12 mois consécutifs)
      </h3>

      {/* Period selectors */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 12,
          marginBottom: 24,
        }}
      >
        <select
          value={moisDebut}
          onChange={(e) => setMoisDebut(e.target.value)}
          style={selectStyle}
        >
          {MOIS.map((m) => (
            <option key={m} value={m}>
              {m}
            </option>
          ))}
        </select>

        <select
          value={anneeDebut}
          onChange={(e) => setAnneeDebut(e.target.value)}
          style={selectStyle}
        >
          {ANNEES.map((a) => (
            <option key={a} value={a}>
              {a}
            </option>
          ))}
        </select>

        <span style={{ fontSize: 13, color: '#374151' }}>à</span>

        <span style={{ fontSize: 13, fontWeight: 500, color: '#1e293b' }}>
          {moisFin} {anneeFin}
        </span>
      </div>

      {/* Generate button */}
      <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
        <button
          style={{
            background: '#00815d',
            color: '#fff',
            borderRadius: 20,
            padding: '10px 28px',
            fontSize: 14,
            fontWeight: 600,
            border: 'none',
            cursor: 'pointer',
          }}
        >
          Générer
        </button>
      </div>
    </div>
  );
}
