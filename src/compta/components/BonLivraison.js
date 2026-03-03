import React, { useState } from 'react';
import Icon from '../../dashboard/Icon';
import { generateNumeroDocument } from '../comptaData';

const createEmptyLigneBL = () => ({
  id: Date.now() + Math.random(),
  designation: '',
  quantite: 1,
  unite: 'unité',
  reference: '',
  observations: '',
});

const UNITES = [
  { value: 'unité', label: 'Unité' },
  { value: 'lot', label: 'Lot' },
  { value: 'carton', label: 'Carton' },
  { value: 'palette', label: 'Palette' },
  { value: 'kg', label: 'Kg' },
  { value: 'm', label: 'Mètre' },
  { value: 'h', label: 'Heure' },
];

function BonLivraison({ companyName, onClose, onSave }) {
  const [bon, setBon] = useState({
    numero: generateNumeroDocument('BL'),
    date: new Date().toISOString().split('T')[0],
    client: '',
    adresseLivraison: '',
    commandeRef: '',
    transporteur: '',
    observations: '',
  });

  const [lignes, setLignes] = useState([createEmptyLigneBL()]);

  const updateBon = (field, value) => {
    setBon(prev => ({ ...prev, [field]: value }));
  };

  const updateLigne = (id, field, value) => {
    setLignes(prev => prev.map(l =>
      l.id === id ? { ...l, [field]: value } : l
    ));
  };

  const addLigne = () => {
    setLignes(prev => [...prev, createEmptyLigneBL()]);
  };

  const removeLigne = (id) => {
    if (lignes.length > 1) {
      setLignes(prev => prev.filter(l => l.id !== id));
    }
  };

  const totalArticles = lignes.reduce((sum, l) => sum + (parseInt(l.quantite, 10) || 0), 0);

  return (
    <div className="compta-overlay">
      <div className="compta-overlay-content compta-facture-layout">
        <div className="compta-overlay-header">
          <h2>Nouveau bon de livraison</h2>
          <div className="compta-overlay-header-actions">
            <button className="compta-btn-secondary" onClick={onClose}>Annuler</button>
            <button className="compta-btn-primary" onClick={() => onSave({ bon, lignes, totalArticles })}>
              Enregistrer
            </button>
          </div>
        </div>

        <div className="compta-facture-body">
          {/* Infos livraison */}
          <div className="compta-facture-section">
            <div className="compta-form-row">
              <div className="compta-form-group compta-form-third">
                <label className="compta-label">Numéro *</label>
                <input type="text" className="compta-input" value={bon.numero}
                  onChange={(e) => updateBon('numero', e.target.value)} />
              </div>
              <div className="compta-form-group compta-form-third">
                <label className="compta-label">Date de livraison *</label>
                <input type="date" className="compta-input" value={bon.date}
                  onChange={(e) => updateBon('date', e.target.value)} />
              </div>
              <div className="compta-form-group compta-form-third">
                <label className="compta-label">Réf. commande</label>
                <input type="text" className="compta-input" value={bon.commandeRef}
                  onChange={(e) => updateBon('commandeRef', e.target.value)} placeholder="CMD-2026-XXXX" />
              </div>
            </div>
            <div className="compta-form-row">
              <div className="compta-form-group compta-form-half">
                <label className="compta-label">Client / Destinataire *</label>
                <input type="text" className="compta-input" value={bon.client}
                  onChange={(e) => updateBon('client', e.target.value)} placeholder="Nom du destinataire" />
              </div>
              <div className="compta-form-group compta-form-half">
                <label className="compta-label">Transporteur</label>
                <input type="text" className="compta-input" value={bon.transporteur}
                  onChange={(e) => updateBon('transporteur', e.target.value)} placeholder="Nom du transporteur ou Livraison directe" />
              </div>
            </div>
            <div className="compta-form-group">
              <label className="compta-label">Adresse de livraison</label>
              <textarea className="compta-textarea" rows={2} value={bon.adresseLivraison}
                onChange={(e) => updateBon('adresseLivraison', e.target.value)}
                placeholder="Adresse complète de livraison..." />
            </div>
          </div>

          {/* Table articles livres */}
          <div className="compta-facture-section">
            <table className="compta-table compta-table-articles">
              <thead>
                <tr>
                  <th style={{ width: '10%' }}>Référence</th>
                  <th style={{ width: '40%' }}>Désignation</th>
                  <th style={{ width: '10%' }}>Quantité</th>
                  <th style={{ width: '12%' }}>Unité</th>
                  <th style={{ width: '25%' }}>Observations</th>
                  <th style={{ width: '3%' }}></th>
                </tr>
              </thead>
              <tbody>
                {lignes.map(ligne => (
                  <tr key={ligne.id}>
                    <td>
                      <input type="text" className="compta-input compta-input-table" value={ligne.reference}
                        onChange={(e) => updateLigne(ligne.id, 'reference', e.target.value)} placeholder="Réf." />
                    </td>
                    <td>
                      <input type="text" className="compta-input compta-input-table" value={ligne.designation}
                        onChange={(e) => updateLigne(ligne.id, 'designation', e.target.value)} placeholder="Description de l'article livré" />
                    </td>
                    <td>
                      <input type="number" className="compta-input compta-input-table" value={ligne.quantite}
                        onChange={(e) => updateLigne(ligne.id, 'quantite', e.target.value)} min="0" step="1" />
                    </td>
                    <td>
                      <select className="compta-input compta-input-table" value={ligne.unite}
                        onChange={(e) => updateLigne(ligne.id, 'unite', e.target.value)}>
                        {UNITES.map(u => <option key={u.value} value={u.value}>{u.label}</option>)}
                      </select>
                    </td>
                    <td>
                      <input type="text" className="compta-input compta-input-table" value={ligne.observations}
                        onChange={(e) => updateLigne(ligne.id, 'observations', e.target.value)} placeholder="État, remarque..." />
                    </td>
                    <td>
                      <button className="compta-btn-icon" onClick={() => removeLigne(ligne.id)} title="Supprimer">
                        <Icon name="trash" color="red" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            <button className="compta-btn-add" onClick={addLigne}>
              <Icon name="plus" color="green" /> Ajouter une ligne
            </button>
          </div>

          {/* Résumé + signatures */}
          <div className="compta-facture-totals">
            <div className="compta-form-group" style={{ flex: 1 }}>
              <label className="compta-label">Observations générales</label>
              <textarea className="compta-textarea" rows={3} value={bon.observations}
                onChange={(e) => updateBon('observations', e.target.value)}
                placeholder="Réserves éventuelles, conditions particulières de livraison..." />
            </div>
            <div className="compta-totals-block compta-bl-summary">
              <div className="compta-total-row">
                <span>Nombre de lignes</span>
                <strong>{lignes.length}</strong>
              </div>
              <div className="compta-total-row compta-total-ttc">
                <span>Total articles</span>
                <strong>{totalArticles}</strong>
              </div>
              <div className="compta-bl-signatures">
                <div className="compta-bl-sig-block">
                  <span className="compta-label">Expéditeur</span>
                  <div className="compta-bl-sig-line"></div>
                </div>
                <div className="compta-bl-sig-block">
                  <span className="compta-label">Destinataire</span>
                  <div className="compta-bl-sig-line"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default BonLivraison;
