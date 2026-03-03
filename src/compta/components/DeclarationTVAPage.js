import React, { useState } from 'react';
import Icon from '../../dashboard/Icon';
import { TVA_MONTHS } from '../comptaData';

function DeclarationTVAPage() {
  const [selectedYear, setSelectedYear] = useState('2026');
  const [selectedFormulaire, setSelectedFormulaire] = useState('3310CA3');
  const [selectedMonth, setSelectedMonth] = useState(null);

  return (
    <div className="compta-page compta-tva-page">
      <div className="compta-page-header">
        <h1 className="compta-page-title">
          Déclarations de TVA <Icon name="chevron-down" color="green" />
        </h1>
      </div>

      <div className="compta-tva-layout">
        <div className="compta-tva-list">
          <div className="compta-tva-filters">
            <select className="compta-tva-select" value={selectedYear} onChange={(e) => setSelectedYear(e.target.value)}>
              <option value="2026">2026</option>
              <option value="2025">2025</option>
            </select>
            <select className="compta-tva-select" value={selectedFormulaire} onChange={(e) => setSelectedFormulaire(e.target.value)}>
              <option value="3310CA3">3310CA3</option>
            </select>
          </div>

          <div className="compta-tva-items">
            {TVA_MONTHS.map((month, i) => (
              <button
                key={i}
                className={`compta-tva-item ${selectedMonth === i ? 'active' : ''}`}
                onClick={() => setSelectedMonth(i)}
              >
                <div className="compta-tva-item-info">
                  <strong>{month}</strong>
                  <span className="compta-tva-item-code">{selectedFormulaire}</span>
                  <span className="compta-tva-item-amount">0,00 &euro;</span>
                </div>
                <span className="compta-badge-nouvelle">Nouvelle</span>
              </button>
            ))}
          </div>

          <div className="compta-tva-count">12 éléments</div>
        </div>

        <div className="compta-tva-detail">
          {selectedMonth === null ? (
            <div className="compta-tva-placeholder">
              <div className="compta-tva-placeholder-img"></div>
              <p>SÉLECTIONNER UN ÉLÉMENT DANS LA LISTE</p>
            </div>
          ) : (
            <div className="compta-tva-detail-content">
              <h2>{TVA_MONTHS[selectedMonth]} {selectedYear}</h2>
              <p>Formulaire : {selectedFormulaire}</p>
              <p>Montant : 0,00 &euro;</p>
              <p className="compta-tva-status">Statut : Nouvelle</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default DeclarationTVAPage;
