import React, { useState } from 'react';
import Icon from '../../dashboard/Icon';
import {
  CONDITIONS_PAIEMENT,
  TAUX_TVA,
  createEmptyLigne,
  generateNumeroDocument,
  formatMontant,
} from '../comptaData';

function Avoir({ companyName, onClose, onSave }) {
  const [avoir, setAvoir] = useState({
    numero: generateNumeroDocument('AV'),
    date: new Date().toISOString().split('T')[0],
    client: '',
    factureOrigine: '',
    motif: '',
    conditions: '30 jours',
    notes: '',
  });

  const [lignes, setLignes] = useState([createEmptyLigne()]);

  const updateAvoir = (field, value) => {
    setAvoir(prev => ({ ...prev, [field]: value }));
  };

  const updateLigne = (id, field, value) => {
    setLignes(prev => prev.map(l =>
      l.id === id ? { ...l, [field]: field === 'designation' ? value : (parseFloat(value) || 0) } : l
    ));
  };

  const addLigne = () => {
    setLignes(prev => [...prev, createEmptyLigne()]);
  };

  const removeLigne = (id) => {
    if (lignes.length > 1) {
      setLignes(prev => prev.filter(l => l.id !== id));
    }
  };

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

  return (
    <div className="compta-overlay">
      <div className="compta-overlay-content compta-facture-layout">
        <div className="compta-overlay-header">
          <h2>Nouvel avoir</h2>
          <div className="compta-overlay-header-actions">
            <button className="compta-btn-secondary" onClick={onClose}>Annuler</button>
            <button className="compta-btn-primary" onClick={() => onSave({ avoir, lignes, totalHT, totalTVA, totalTTC })}>
              Enregistrer
            </button>
          </div>
        </div>

        <div className="compta-facture-body">
          {/* Bandeau info */}
          <div className="compta-info-banner compta-info-banner-orange">
            <Icon name="info" />
            <span>Un avoir est un document comptable qui annule ou corrige partiellement une facture existante. Les montants seront déduits du solde client.</span>
          </div>

          {/* Infos avoir */}
          <div className="compta-facture-section">
            <div className="compta-form-row">
              <div className="compta-form-group compta-form-third">
                <label className="compta-label">Numéro *</label>
                <input
                  type="text"
                  className="compta-input"
                  value={avoir.numero}
                  onChange={(e) => updateAvoir('numero', e.target.value)}
                />
              </div>
              <div className="compta-form-group compta-form-third">
                <label className="compta-label">Date *</label>
                <input
                  type="date"
                  className="compta-input"
                  value={avoir.date}
                  onChange={(e) => updateAvoir('date', e.target.value)}
                />
              </div>
              <div className="compta-form-group compta-form-third">
                <label className="compta-label">Facture d'origine</label>
                <input
                  type="text"
                  className="compta-input"
                  value={avoir.factureOrigine}
                  onChange={(e) => updateAvoir('factureOrigine', e.target.value)}
                  placeholder="FA-2026-XXXX"
                />
              </div>
            </div>
            <div className="compta-form-row">
              <div className="compta-form-group compta-form-half">
                <label className="compta-label">Client *</label>
                <input
                  type="text"
                  className="compta-input"
                  value={avoir.client}
                  onChange={(e) => updateAvoir('client', e.target.value)}
                  placeholder="Nom du client"
                />
              </div>
              <div className="compta-form-group compta-form-quarter">
                <label className="compta-label">Motif de l'avoir</label>
                <select
                  className="compta-input"
                  value={avoir.motif}
                  onChange={(e) => updateAvoir('motif', e.target.value)}
                >
                  <option value="">— Sélectionner —</option>
                  <option value="retour">Retour de marchandise</option>
                  <option value="remise">Remise commerciale</option>
                  <option value="erreur">Erreur de facturation</option>
                  <option value="annulation">Annulation totale</option>
                  <option value="geste">Geste commercial</option>
                </select>
              </div>
              <div className="compta-form-group compta-form-quarter">
                <label className="compta-label">Conditions</label>
                <select
                  className="compta-input"
                  value={avoir.conditions}
                  onChange={(e) => updateAvoir('conditions', e.target.value)}
                >
                  {CONDITIONS_PAIEMENT.map(c => (
                    <option key={c.value} value={c.value}>{c.label}</option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* Table lignes */}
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
                        <input type="text" className="compta-input compta-input-table" value={ligne.designation}
                          onChange={(e) => updateLigne(ligne.id, 'designation', e.target.value)} placeholder="Motif de l'avoir" />
                      </td>
                      <td>
                        <input type="number" className="compta-input compta-input-table" value={ligne.quantite}
                          onChange={(e) => updateLigne(ligne.id, 'quantite', e.target.value)} min="0" step="1" />
                      </td>
                      <td>
                        <input type="number" className="compta-input compta-input-table" value={ligne.prixUnitaire}
                          onChange={(e) => updateLigne(ligne.id, 'prixUnitaire', e.target.value)} min="0" step="0.01" />
                      </td>
                      <td>
                        <select className="compta-input compta-input-table" value={ligne.tva}
                          onChange={(e) => updateLigne(ligne.id, 'tva', e.target.value)}>
                          {TAUX_TVA.map(t => <option key={t.value} value={t.value}>{t.label}</option>)}
                        </select>
                      </td>
                      <td>
                        <input type="number" className="compta-input compta-input-table" value={ligne.remise}
                          onChange={(e) => updateLigne(ligne.id, 'remise', e.target.value)} min="0" max="100" step="0.5" />
                      </td>
                      <td className="compta-cell-amount">{formatMontant(totalLigne)} €</td>
                      <td>
                        <button className="compta-btn-icon" onClick={() => removeLigne(ligne.id)} title="Supprimer">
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
              <label className="compta-label">Notes / Observations</label>
              <textarea className="compta-textarea" rows={3} value={avoir.notes}
                onChange={(e) => updateAvoir('notes', e.target.value)}
                placeholder="Raison de l'avoir, références internes..." />
            </div>
            <div className="compta-totals-block">
              <div className="compta-total-row">
                <span>Total HT</span>
                <strong>-{formatMontant(totalHT)} €</strong>
              </div>
              <div className="compta-total-row">
                <span>Total TVA</span>
                <strong>-{formatMontant(totalTVA)} €</strong>
              </div>
              <div className="compta-total-row compta-total-ttc">
                <span>Avoir TTC</span>
                <strong>-{formatMontant(totalTTC)} €</strong>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Avoir;
