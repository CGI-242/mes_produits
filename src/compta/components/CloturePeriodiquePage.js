import React, { useState } from 'react';
import { MOIS } from '../comptaData';

function CloturePeriodiquePage({ onClose }) {
  const [checkedMonths, setCheckedMonths] = useState({ 0: true });

  const handleCheckChange = (index) => {
    // Seul Janvier (index 0) est disponible
    if (index !== 0) return;
    setCheckedMonths(prev => ({ ...prev, [index]: !prev[index] }));
  };

  const getDateDebut = (index) => {
    const moisNum = String(index + 1).padStart(2, '0');
    return `01/${moisNum}/2026`;
  };

  const getStatut = (index) => {
    if (index === 0) {
      return (
        <span style={{
          background: '#e6f9f1',
          color: '#00815d',
          borderRadius: 12,
          padding: '3px 12px',
          fontSize: 12,
          fontWeight: 500
        }}>
          Ouvert
        </span>
      );
    }
    return <span style={{ color: '#999', fontSize: 13 }}>Non disponible</span>;
  };

  const hasChecked = Object.values(checkedMonths).some(v => v);

  return (
    <div style={{ padding: 24, display: 'flex', flexDirection: 'column', height: '100%' }}>
      <h1 style={{ fontSize: 20, fontWeight: 600, marginBottom: 8 }}>Cl&ocirc;ture p&eacute;riodique</h1>
      <p style={{ color: '#666', fontSize: 14, marginBottom: 24 }}>
        S&eacute;lectionnez les p&eacute;riodes &agrave; cl&ocirc;turer. Lorsqu&apos;une p&eacute;riode est cl&ocirc;tur&eacute;e, les &eacute;critures sont &eacute;galement cl&ocirc;tur&eacute;es.
      </p>

      <div className="compta-table-wrapper" style={{ flex: 1 }}>
        <table className="compta-table">
          <thead>
            <tr>
              <th style={{ width: 40 }}></th>
              <th>P&eacute;riode</th>
              <th>Date de d&eacute;but</th>
              <th>Statut</th>
            </tr>
          </thead>
          <tbody>
            {MOIS.map((mois, index) => (
              <tr
                key={mois}
                style={index === 0 && checkedMonths[0] ? { backgroundColor: '#fffde7' } : {}}
              >
                <td>
                  <input
                    type="checkbox"
                    checked={!!checkedMonths[index]}
                    onChange={() => handleCheckChange(index)}
                    disabled={index !== 0}
                  />
                </td>
                <td>{mois}</td>
                <td>{getDateDebut(index)}</td>
                <td>{getStatut(index)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="ecriture-footer">
        <div></div>
        <div className="ecriture-footer-actions">
          <button className="compta-btn-secondary" onClick={onClose}>Annuler</button>
          <button className="compta-btn-primary" disabled={!hasChecked}>Cl&ocirc;turer</button>
        </div>
      </div>
    </div>
  );
}

export default CloturePeriodiquePage;
