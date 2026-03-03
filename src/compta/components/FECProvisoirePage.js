import React, { useState } from 'react';
import Icon from '../../dashboard/Icon';
import { MOIS, EXERCICES } from '../comptaData';

function FECProvisoirePage({ onClose }) {
  const [exercice, setExercice] = useState('2026');
  const [checkedMonths, setCheckedMonths] = useState({});
  const [activeActionIndex, setActiveActionIndex] = useState(null);

  const handleCheckChange = (index) => {
    setCheckedMonths(prev => ({ ...prev, [index]: !prev[index] }));
  };

  const getDateDebut = (index) => {
    const moisNum = String(index + 1).padStart(2, '0');
    return `01/${moisNum}/2026`;
  };

  const hasChecked = Object.values(checkedMonths).some(v => v);

  return (
    <div style={{ padding: 24, display: 'flex', flexDirection: 'column', height: '100%' }}>
      <h1 style={{ fontSize: 20, fontWeight: 600, marginBottom: 8 }}>G&eacute;n&eacute;ration de FEC provisoire</h1>
      <p style={{ color: '#666', fontSize: 14, marginBottom: 24, whiteSpace: 'pre-line' }}>
        {'G\u00e9n\u00e9rez un FEC au format exig\u00e9 par la DGFiP. S\u00e9lectionnez le mois \u00e0 prendre en compte pour la g\u00e9n\u00e9ration du FEC.\nL\u0027application validera les \u00e9critures sur le mois s\u00e9lectionn\u00e9 : vous ne pourrez plus ni modifier ni supprimer ces \u00e9critures.'}
      </p>

      <div className="compta-form-group" style={{ marginBottom: 20, maxWidth: 240 }}>
        <label className="compta-label">Exercice</label>
        <select
          className="compta-input"
          value={exercice}
          onChange={(e) => setExercice(e.target.value)}
        >
          {EXERCICES.map(ex => (
            <option key={ex.value} value={ex.value}>{ex.label}</option>
          ))}
        </select>
      </div>

      <div className="compta-table-wrapper" style={{ flex: 1 }}>
        <table className="compta-table">
          <thead>
            <tr>
              <th style={{ width: 40 }}></th>
              <th>P&eacute;riode</th>
              <th>Date de d&eacute;but</th>
              <th>Statut</th>
              <th style={{ width: 50 }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {MOIS.map((mois, index) => (
              <tr key={mois}>
                <td>
                  <input
                    type="checkbox"
                    checked={!!checkedMonths[index]}
                    onChange={() => handleCheckChange(index)}
                  />
                </td>
                <td>{mois}</td>
                <td>{getDateDebut(index)}</td>
                <td>
                  <span style={{
                    background: '#e6f9f1',
                    color: '#00815d',
                    borderRadius: 12,
                    padding: '3px 12px',
                    fontSize: 12,
                    fontWeight: 500
                  }}>
                    &Agrave; g&eacute;n&eacute;rer
                  </span>
                </td>
                <td style={{ position: 'relative' }}>
                  <button
                    style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: 18, color: '#666' }}
                    onClick={() => setActiveActionIndex(activeActionIndex === index ? null : index)}
                  >
                    &#8942;
                  </button>
                  {activeActionIndex === index && (
                    <div style={{
                      position: 'absolute',
                      right: 0,
                      top: '100%',
                      background: '#fff',
                      border: '1px solid #ddd',
                      borderRadius: 6,
                      boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
                      zIndex: 10,
                      minWidth: 140
                    }}>
                      <button
                        style={{ display: 'block', width: '100%', padding: '8px 16px', border: 'none', background: 'none', textAlign: 'left', cursor: 'pointer', fontSize: 13 }}
                        onClick={() => setActiveActionIndex(null)}
                      >
                        T&eacute;l&eacute;charger
                      </button>
                    </div>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="ecriture-footer">
        <div></div>
        <div className="ecriture-footer-actions">
          <button className="compta-btn-secondary" onClick={onClose}>Annuler</button>
          <button className="compta-btn-primary" disabled>G&eacute;n&eacute;rer</button>
        </div>
      </div>
    </div>
  );
}

export default FECProvisoirePage;
