import React, { useState } from 'react';
import Icon from '../../dashboard/Icon';

const JOURNAUX = [
  { code: 'ACH', intitule: 'Achats' },
  { code: 'BQ', intitule: 'Banque' },
  { code: 'CAI', intitule: 'Caisse' },
  { code: 'OD', intitule: 'Opérations diverses' },
  { code: 'PA', intitule: 'Paie' },
  { code: 'RAN', intitule: 'Report à nouveau' },
  { code: 'VTE', intitule: 'Ventes' },
];

const today = new Date().toISOString().split('T')[0];

function EcritureForm({ onClose, onSave }) {
  const [journal, setJournal] = useState('');
  const [showJournalDropdown, setShowJournalDropdown] = useState(false);
  const [date, setDate] = useState(today);
  const [libelle, setLibelle] = useState('');
  const [dateDocument, setDateDocument] = useState(today);
  const [reference, setReference] = useState('');
  const [dateOperation, setDateOperation] = useState(today);
  const [devise, setDevise] = useState('EUR');
  const [lignes, setLignes] = useState([]);
  const [showDetails, setShowDetails] = useState(false);
  const [taxes, setTaxes] = useState([]);
  const [tvaEncaissement, setTvaEncaissement] = useState(false);

  const addLigne = () => {
    setLignes([...lignes, { compte: '', tiers: '', libelle: libelle, debit: '0,00', credit: '0,00' }]);
  };

  const removeLigne = (i) => setLignes(lignes.filter((_, idx) => idx !== i));

  const updateLigne = (i, field, value) => {
    setLignes(lignes.map((l, idx) => idx === i ? { ...l, [field]: value } : l));
  };

  const addTaxe = () => {
    setTaxes([...taxes, { taxe: '', montantNet: '0,00', pourcent: '0,00%', montantTva: '0,00', regime: '' }]);
  };

  const removeTaxe = (i) => setTaxes(taxes.filter((_, idx) => idx !== i));

  const updateTaxe = (i, field, value) => {
    setTaxes(taxes.map((t, idx) => idx === i ? { ...t, [field]: value } : t));
  };

  const totalDebit = lignes.reduce((sum, l) => sum + parseFloat((l.debit || '0').replace(',', '.') || 0), 0);
  const totalCredit = lignes.reduce((sum, l) => sum + parseFloat((l.credit || '0').replace(',', '.') || 0), 0);
  const solde = totalDebit - totalCredit;
  const balanceTiers = 0;

  const handleSave = () => {
    if (!journal || !date) return;
    if (onSave) onSave({ journal, date, libelle, dateDocument, reference, dateOperation, devise, lignes, taxes, tvaEncaissement });
  };

  const canSave = journal && date;

  return (
    <div className="compta-overlay">
      <div className="compta-overlay-content ecriture-overlay">
        <div className="ecriture-header">
          <div>
            <h2 className="ecriture-title">Écritures</h2>
            <p className="ecriture-desc">Utilisez cette fonction pour créer et modifier des écritures.</p>
          </div>
          <button className="compta-overlay-close" onClick={onClose}>
            <Icon name="close" />
          </button>
        </div>

        <div className="ecriture-body">
          {/* En-tête champs */}
          <div className="ecriture-fields-card">
            <div className="ecriture-fields-row">
              <div className="ecriture-field">
                <label className="compta-label">Journal <span className="required">*</span></label>
                <div className="ecriture-journal-wrapper">
                  <button
                    type="button"
                    className="compta-input ecriture-journal-btn"
                    onClick={() => setShowJournalDropdown(!showJournalDropdown)}
                  >
                    {journal || 'Sélectionn...'} <Icon name="chevron-down" size="sm" />
                  </button>
                  {showJournalDropdown && (
                    <div className="ecriture-journal-dropdown">
                      <table className="ecriture-journal-table">
                        <thead>
                          <tr>
                            <th>Code <Icon name="filter" size="sm" /></th>
                            <th>Intitulé <Icon name="filter" size="sm" /></th>
                          </tr>
                        </thead>
                        <tbody>
                          {JOURNAUX.map(j => (
                            <tr
                              key={j.code}
                              className={journal === j.code ? 'active' : ''}
                              onClick={() => { setJournal(j.code); setShowJournalDropdown(false); }}
                            >
                              <td>{j.code}</td>
                              <td>{j.intitule}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                      <div className="ecriture-journal-footer">
                        <button type="button" className="ecriture-journal-link">
                          <Icon name="list" size="sm" /> Gérer la liste
                        </button>
                        <button type="button" className="ecriture-journal-link">
                          + Ajouter un nouveau
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </div>
              <div className="ecriture-field">
                <label className="compta-label">Date <span className="required">*</span></label>
                <input type="date" className="compta-input" value={date} onChange={(e) => setDate(e.target.value)} />
              </div>
              <div className="ecriture-field" style={{ flex: 2 }}>
                <label className="compta-label">Libellé</label>
                <input type="text" className="compta-input" value={libelle} onChange={(e) => setLibelle(e.target.value)} />
              </div>
              <div className="ecriture-field">
                <label className="compta-label">Date du document</label>
                <input type="date" className="compta-input" value={dateDocument} onChange={(e) => setDateDocument(e.target.value)} />
              </div>
              <div className="ecriture-field">
                <label className="compta-label">Référence</label>
                <input type="text" className="compta-input" value={reference} onChange={(e) => setReference(e.target.value)} />
              </div>
              <div className="ecriture-field">
                <label className="compta-label">Date de l'opération</label>
                <input type="date" className="compta-input" value={dateOperation} onChange={(e) => setDateOperation(e.target.value)} />
              </div>
              <div className="ecriture-field" style={{ flex: 0.5 }}>
                <label className="compta-label">Devise</label>
                <input type="text" className="compta-input" value={devise} onChange={(e) => setDevise(e.target.value)} readOnly />
              </div>
            </div>
          </div>

          {/* Bouton ajouter ligne */}
          <button className="compta-btn-create" style={{ marginBottom: 12 }} onClick={addLigne}>+ Ajouter</button>

          {/* Table lignes écritures */}
          <div className="compta-table-wrapper">
            <table className="compta-table">
              <thead>
                <tr>
                  <th>Compte</th>
                  <th>Tiers</th>
                  <th style={{ flex: 2 }}>Libellé</th>
                  <th>Débit</th>
                  <th>Crédit</th>
                  <th>Modifier</th>
                  <th>Supprimer</th>
                </tr>
              </thead>
              <tbody>
                {lignes.length === 0 ? (
                  <tr><td colSpan={7} style={{ textAlign: 'center', padding: 20, color: 'var(--couleur-texte-secondaire)' }}>Aucun élément à afficher.</td></tr>
                ) : (
                  lignes.map((l, i) => (
                    <tr key={i}>
                      <td>
                        <select className="compta-input" value={l.compte} onChange={(e) => updateLigne(i, 'compte', e.target.value)}>
                          <option value="">Sélectionner...</option>
                          <option value="101000">101000 - Capital</option>
                          <option value="101100">101100 - Capital souscrit</option>
                          <option value="411000">411000 - Clients</option>
                          <option value="401000">401000 - Fournisseurs</option>
                          <option value="512000">512000 - Banque</option>
                          <option value="601020">601020 - Achats matières</option>
                          <option value="606100">606100 - Fournitures</option>
                          <option value="625100">625100 - Déplacements</option>
                        </select>
                      </td>
                      <td><input type="text" className="compta-input" value={l.tiers} onChange={(e) => updateLigne(i, 'tiers', e.target.value)} /></td>
                      <td><input type="text" className="compta-input" value={l.libelle} onChange={(e) => updateLigne(i, 'libelle', e.target.value)} /></td>
                      <td><input type="text" className="compta-input" value={l.debit} onChange={(e) => updateLigne(i, 'debit', e.target.value)} style={{ textAlign: 'right' }} /></td>
                      <td><input type="text" className="compta-input" value={l.credit} onChange={(e) => updateLigne(i, 'credit', e.target.value)} style={{ textAlign: 'right' }} /></td>
                      <td><button className="tiers-action-link green"><Icon name="edit" size="sm" /></button></td>
                      <td><button className="tiers-action-link red" onClick={() => removeLigne(i)}><Icon name="trash" size="sm" /></button></td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          {/* Bouton Equilibrer */}
          <button className="compta-btn-secondary" style={{ marginTop: 8, opacity: 0.6 }}>Equilibrer</button>

          {/* Accordion Détails de la facture */}
          <div className="ecriture-accordion" style={{ marginTop: 16 }}>
            <button
              className="ecriture-accordion-header"
              onClick={() => setShowDetails(!showDetails)}
            >
              <span>Détails de la facture</span>
              <Icon name={showDetails ? 'chevron-up' : 'chevron-down'} size="sm" />
            </button>
            {showDetails && (
              <div className="ecriture-accordion-body">
                <h4 className="tiers-form-subsection">Détails de la taxe</h4>
                <button className="compta-btn-create compta-btn-sm" onClick={addTaxe}>+ Ajouter</button>
                <div className="compta-table-wrapper" style={{ marginTop: 8 }}>
                  <table className="compta-table">
                    <thead>
                      <tr>
                        <th>Taxe</th>
                        <th>Montant net</th>
                        <th>%</th>
                        <th>Montant de la T...</th>
                        <th>Régime fiscal</th>
                        <th>Supprimer</th>
                      </tr>
                    </thead>
                    <tbody>
                      {taxes.length === 0 ? (
                        <tr><td colSpan={6} style={{ textAlign: 'center', padding: 12, color: 'var(--couleur-texte-secondaire)' }}>Aucun élément à afficher.</td></tr>
                      ) : (
                        taxes.map((t, i) => (
                          <tr key={i}>
                            <td>
                              <select className="compta-input" value={t.taxe} onChange={(e) => updateTaxe(i, 'taxe', e.target.value)}>
                                <option value="">Sélectionner...</option>
                                <option value="20">TVA 20%</option>
                                <option value="10">TVA 10%</option>
                                <option value="5.5">TVA 5,5%</option>
                              </select>
                            </td>
                            <td><input type="text" className="compta-input" value={t.montantNet} onChange={(e) => updateTaxe(i, 'montantNet', e.target.value)} style={{ textAlign: 'right' }} /></td>
                            <td style={{ textAlign: 'center' }}>{t.pourcent}</td>
                            <td><input type="text" className="compta-input" value={t.montantTva} readOnly style={{ textAlign: 'right' }} /></td>
                            <td><input type="text" className="compta-input" value={t.regime} onChange={(e) => updateTaxe(i, 'regime', e.target.value)} /></td>
                            <td><button className="tiers-action-link red" onClick={() => removeTaxe(i)}><Icon name="trash" size="sm" /></button></td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>

                <div className="tiers-toggle-row" style={{ marginTop: 16 }}>
                  <label className="compta-label">TVA sur encaissement</label>
                  <button type="button" className={`tiers-toggle ${tvaEncaissement ? 'on' : ''}`}
                    onClick={() => setTvaEncaissement(!tvaEncaissement)}>
                    {tvaEncaissement ? 'ON' : 'OFF'}
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="ecriture-footer">
          <div className="ecriture-totaux">
            <div className="ecriture-total-card">
              <span className="ecriture-total-amount">{balanceTiers.toFixed(2).replace('.', ',')} €</span>
              <span className="ecriture-total-label">Balance tiers</span>
            </div>
            <div className="ecriture-total-card">
              <span className="ecriture-total-amount">{solde.toFixed(2).replace('.', ',')} €</span>
              <span className="ecriture-total-label">Solde</span>
            </div>
            <div className="ecriture-total-card">
              <span className="ecriture-total-amount">{totalDebit.toFixed(2).replace('.', ',')} €</span>
              <span className="ecriture-total-label">Total débit</span>
            </div>
            <div className="ecriture-total-card">
              <span className="ecriture-total-amount">{totalCredit.toFixed(2).replace('.', ',')} €</span>
              <span className="ecriture-total-label">Total crédit</span>
            </div>
          </div>
          <div className="ecriture-footer-actions">
            <button className="compta-btn-secondary" onClick={onClose}>Annuler</button>
            <button className="compta-btn-primary" onClick={handleSave} disabled={!canSave}>
              Enregistrer et Nouveau
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default EcritureForm;
