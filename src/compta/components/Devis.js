import React, { useState } from 'react';
import Icon from '../../dashboard/Icon';
import {
  TAUX_TVA,
  createEmptyLigne,
  generateNumeroDocument,
  formatMontant,
} from '../comptaData';

const VALIDITES = [
  { value: '15', label: '15 jours' },
  { value: '30', label: '30 jours' },
  { value: '60', label: '60 jours' },
  { value: '90', label: '90 jours' },
];

function Devis({ companyName, onClose, onSave }) {
  const [devis, setDevis] = useState({
    numero: generateNumeroDocument('DV'),
    date: new Date().toISOString().split('T')[0],
    validite: '30',
    client: '',
    projet: '',
    reference: '',
    notes: '',
    conditionsParticulieres: '',
  });

  const [lignes, setLignes] = useState([createEmptyLigne()]);

  const updateDevis = (field, value) => {
    setDevis(prev => ({ ...prev, [field]: value }));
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
          <h2>Nouveau devis</h2>
          <div className="compta-overlay-header-actions">
            <button className="compta-btn-secondary" onClick={onClose}>Annuler</button>
            <button className="compta-btn-outline-primary" onClick={() => onSave({ devis, lignes, totalHT, totalTVA, totalTTC, statut: 'brouillon' })}>
              Brouillon
            </button>
            <button className="compta-btn-primary" onClick={() => onSave({ devis, lignes, totalHT, totalTVA, totalTTC, statut: 'envoye' })}>
              Enregistrer et envoyer
            </button>
          </div>
        </div>

        <div className="compta-facture-body">
          {/* Infos devis */}
          <div className="compta-facture-section">
            <div className="compta-form-row">
              <div className="compta-form-group compta-form-quarter">
                <label className="compta-label">Numéro *</label>
                <input type="text" className="compta-input" value={devis.numero}
                  onChange={(e) => updateDevis('numero', e.target.value)} />
              </div>
              <div className="compta-form-group compta-form-quarter">
                <label className="compta-label">Date *</label>
                <input type="date" className="compta-input" value={devis.date}
                  onChange={(e) => updateDevis('date', e.target.value)} />
              </div>
              <div className="compta-form-group compta-form-quarter">
                <label className="compta-label">Validité</label>
                <select className="compta-input" value={devis.validite}
                  onChange={(e) => updateDevis('validite', e.target.value)}>
                  {VALIDITES.map(v => <option key={v.value} value={v.value}>{v.label}</option>)}
                </select>
              </div>
              <div className="compta-form-group compta-form-quarter">
                <label className="compta-label">Référence</label>
                <input type="text" className="compta-input" value={devis.reference}
                  onChange={(e) => updateDevis('reference', e.target.value)} placeholder="Réf. interne" />
              </div>
            </div>
            <div className="compta-form-row">
              <div className="compta-form-group compta-form-half">
                <label className="compta-label">Client / Prospect *</label>
                <input type="text" className="compta-input" value={devis.client}
                  onChange={(e) => updateDevis('client', e.target.value)} placeholder="Nom du client ou prospect" />
              </div>
              <div className="compta-form-group compta-form-half">
                <label className="compta-label">Objet / Projet</label>
                <input type="text" className="compta-input" value={devis.projet}
                  onChange={(e) => updateDevis('projet', e.target.value)} placeholder="Ex : Refonte site web, Mission audit..." />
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
                        <input type="text" className="compta-input compta-input-table" value={ligne.designation}
                          onChange={(e) => updateLigne(ligne.id, 'designation', e.target.value)} placeholder="Prestation ou article" />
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

          {/* Totaux + conditions */}
          <div className="compta-facture-totals">
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <div className="compta-form-group">
                <label className="compta-label">Notes / Description détaillée</label>
                <textarea className="compta-textarea" rows={2} value={devis.notes}
                  onChange={(e) => updateDevis('notes', e.target.value)}
                  placeholder="Détails complémentaires, périmètre de la prestation..." />
              </div>
              <div className="compta-form-group">
                <label className="compta-label">Conditions particulières</label>
                <textarea className="compta-textarea" rows={2} value={devis.conditionsParticulieres}
                  onChange={(e) => updateDevis('conditionsParticulieres', e.target.value)}
                  placeholder="Conditions de règlement, délais, acompte requis..." />
              </div>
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

export default Devis;
