import React, { useState } from 'react';
import Icon from '../../dashboard/Icon';

function FactureVente({ companyName, onClose, onSave }) {
  const [facture, setFacture] = useState({
    numero: 'FA-2025-0001',
    date: new Date().toISOString().split('T')[0],
    echeance: '',
    client: '',
    reference: '',
    conditions: '30 jours',
    devise: 'EUR',
    notes: '',
  });

  const [lignes, setLignes] = useState([
    { id: 1, designation: '', quantite: 1, prixUnitaire: 0, tva: 20, remise: 0 },
  ]);

  const updateFacture = (field, value) => {
    setFacture(prev => ({ ...prev, [field]: value }));
  };

  const updateLigne = (id, field, value) => {
    setLignes(prev => prev.map(l =>
      l.id === id ? { ...l, [field]: field === 'designation' ? value : (parseFloat(value) || 0) } : l
    ));
  };

  const addLigne = () => {
    setLignes(prev => [...prev, {
      id: Date.now(),
      designation: '',
      quantite: 1,
      prixUnitaire: 0,
      tva: 20,
      remise: 0,
    }]);
  };

  const removeLigne = (id) => {
    if (lignes.length > 1) {
      setLignes(prev => prev.filter(l => l.id !== id));
    }
  };

  // Calculs
  const totalHT = lignes.reduce((sum, l) => {
    const montant = l.quantite * l.prixUnitaire;
    const remise = montant * (l.remise / 100);
    return sum + montant - remise;
  }, 0);

  const totalTVA = lignes.reduce((sum, l) => {
    const montant = l.quantite * l.prixUnitaire;
    const remise = montant * (l.remise / 100);
    const ht = montant - remise;
    return sum + ht * (l.tva / 100);
  }, 0);

  const totalTTC = totalHT + totalTVA;

  const formatMontant = (val) => val.toLocaleString('fr-FR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

  return (
    <div className="compta-overlay">
      <div className="compta-overlay-content compta-facture-layout">
        {/* Header */}
        <div className="compta-overlay-header">
          <h2>Nouvelle facture de vente</h2>
          <div className="compta-overlay-header-actions">
            <button className="compta-btn-secondary" onClick={onClose}>Annuler</button>
            <button className="compta-btn-primary" onClick={() => onSave({ facture, lignes, totalHT, totalTVA, totalTTC })}>
              Enregistrer
            </button>
          </div>
        </div>

        <div className="compta-facture-body">
          {/* Infos facture */}
          <div className="compta-facture-section">
            <div className="compta-form-row">
              <div className="compta-form-group compta-form-third">
                <label className="compta-label">Numéro *</label>
                <input
                  type="text"
                  className="compta-input"
                  value={facture.numero}
                  onChange={(e) => updateFacture('numero', e.target.value)}
                />
              </div>
              <div className="compta-form-group compta-form-third">
                <label className="compta-label">Date *</label>
                <input
                  type="date"
                  className="compta-input"
                  value={facture.date}
                  onChange={(e) => updateFacture('date', e.target.value)}
                />
              </div>
              <div className="compta-form-group compta-form-third">
                <label className="compta-label">Échéance</label>
                <input
                  type="date"
                  className="compta-input"
                  value={facture.echeance}
                  onChange={(e) => updateFacture('echeance', e.target.value)}
                />
              </div>
            </div>
            <div className="compta-form-row">
              <div className="compta-form-group compta-form-half">
                <label className="compta-label">Client *</label>
                <input
                  type="text"
                  className="compta-input"
                  value={facture.client}
                  onChange={(e) => updateFacture('client', e.target.value)}
                  placeholder="Nom du client"
                />
              </div>
              <div className="compta-form-group compta-form-quarter">
                <label className="compta-label">Référence</label>
                <input
                  type="text"
                  className="compta-input"
                  value={facture.reference}
                  onChange={(e) => updateFacture('reference', e.target.value)}
                  placeholder="CMD-001"
                />
              </div>
              <div className="compta-form-group compta-form-quarter">
                <label className="compta-label">Conditions</label>
                <select
                  className="compta-input"
                  value={facture.conditions}
                  onChange={(e) => updateFacture('conditions', e.target.value)}
                >
                  <option value="comptant">Comptant</option>
                  <option value="30 jours">30 jours</option>
                  <option value="45 jours">45 jours fin de mois</option>
                  <option value="60 jours">60 jours</option>
                </select>
              </div>
            </div>
          </div>

          {/* Table articles */}
          <div className="compta-facture-section">
            <table className="compta-table compta-table-articles">
              <thead>
                <tr>
                  <th style={{ width: '40%' }}>Désignation</th>
                  <th style={{ width: '10%' }}>Quantité</th>
                  <th style={{ width: '15%' }}>Prix unitaire HT</th>
                  <th style={{ width: '10%' }}>TVA %</th>
                  <th style={{ width: '10%' }}>Remise %</th>
                  <th style={{ width: '12%' }}>Total HT</th>
                  <th style={{ width: '3%' }}></th>
                </tr>
              </thead>
              <tbody>
                {lignes.map(ligne => {
                  const montant = ligne.quantite * ligne.prixUnitaire;
                  const remise = montant * (ligne.remise / 100);
                  const totalLigne = montant - remise;
                  return (
                    <tr key={ligne.id}>
                      <td>
                        <input
                          type="text"
                          className="compta-input compta-input-table"
                          value={ligne.designation}
                          onChange={(e) => updateLigne(ligne.id, 'designation', e.target.value)}
                          placeholder="Description de l'article"
                        />
                      </td>
                      <td>
                        <input
                          type="number"
                          className="compta-input compta-input-table"
                          value={ligne.quantite}
                          onChange={(e) => updateLigne(ligne.id, 'quantite', e.target.value)}
                          min="0"
                          step="1"
                        />
                      </td>
                      <td>
                        <input
                          type="number"
                          className="compta-input compta-input-table"
                          value={ligne.prixUnitaire}
                          onChange={(e) => updateLigne(ligne.id, 'prixUnitaire', e.target.value)}
                          min="0"
                          step="0.01"
                        />
                      </td>
                      <td>
                        <select
                          className="compta-input compta-input-table"
                          value={ligne.tva}
                          onChange={(e) => updateLigne(ligne.id, 'tva', e.target.value)}
                        >
                          <option value="0">0%</option>
                          <option value="5.5">5,5%</option>
                          <option value="10">10%</option>
                          <option value="20">20%</option>
                        </select>
                      </td>
                      <td>
                        <input
                          type="number"
                          className="compta-input compta-input-table"
                          value={ligne.remise}
                          onChange={(e) => updateLigne(ligne.id, 'remise', e.target.value)}
                          min="0"
                          max="100"
                          step="0.5"
                        />
                      </td>
                      <td className="compta-cell-amount">{formatMontant(totalLigne)} €</td>
                      <td>
                        <button
                          className="compta-btn-icon"
                          onClick={() => removeLigne(ligne.id)}
                          title="Supprimer la ligne"
                        >
                          <Icon name="trash" color="red" />
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
            <button className="compta-btn-add" onClick={addLigne}>
              <Icon name="plus" color="green" /> Ajouter une ligne
            </button>
          </div>

          {/* Totaux */}
          <div className="compta-facture-totals">
            <div className="compta-form-group" style={{ flex: 1 }}>
              <label className="compta-label">Notes / Mentions</label>
              <textarea
                className="compta-textarea"
                rows={3}
                value={facture.notes}
                onChange={(e) => updateFacture('notes', e.target.value)}
                placeholder="Notes internes ou mentions sur la facture..."
              />
            </div>
            <div className="compta-totals-block">
              <div className="compta-total-row">
                <span>Total HT</span>
                <strong>{formatMontant(totalHT)} €</strong>
              </div>
              <div className="compta-total-row">
                <span>Total TVA</span>
                <strong>{formatMontant(totalTVA)} €</strong>
              </div>
              <div className="compta-total-row compta-total-ttc">
                <span>Total TTC</span>
                <strong>{formatMontant(totalTTC)} €</strong>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default FactureVente;
