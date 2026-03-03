import React, { useState } from 'react';
import Icon from '../../dashboard/Icon';

const SAMPLE_ECRITURES = [
  {
    id: 1, numero: 1, journal: 'OD', date: '18/02/2026', reference: '',
    dateDoc: '18/02/2026', statut: '', compte: '101000 - Capital', tiers: '',
    libelle: 'Capital', debit: '0,00', credit: '1 000,00', devise: 'EUR',
  },
  {
    id: 2, numero: null, journal: '', date: '', reference: '',
    dateDoc: '', statut: '', compte: '101100 - Capital souscri...', tiers: '',
    libelle: 'capital', debit: '1 000,00', credit: '0,00', devise: 'EUR',
  },
];

const MOIS = [
  'Janvier', 'Février', 'Mars', 'Avril', 'Mai', 'Juin',
  'Juillet', 'Août', 'Septembre', 'Octobre', 'Novembre', 'Décembre',
];

function SaisieEcrituresPage({ onOpenCreate, onOpenImport, onOpenConfig }) {
  const [journal, setJournal] = useState('');
  const [exercice, setExercice] = useState('2026');
  const [mois, setMois] = useState('Février');
  const [dateDu, setDateDu] = useState('2026-02-01');
  const [dateAu, setDateAu] = useState('2026-02-28');
  const [searchTerm, setSearchTerm] = useState('');
  const [ecritures, setEcritures] = useState(SAMPLE_ECRITURES);
  const [showConfigDropdown, setShowConfigDropdown] = useState(false);

  const handleDelete = (id) => {
    setEcritures(ecritures.filter(e => e.id !== id));
  };

  const filteredEcritures = ecritures.filter(e => {
    if (!searchTerm) return true;
    const term = searchTerm.toLowerCase();
    return (e.libelle || '').toLowerCase().includes(term) ||
           (e.compte || '').toLowerCase().includes(term) ||
           (e.journal || '').toLowerCase().includes(term);
  });

  return (
    <div className="saisie-ecritures-page">
      <div className="saisie-ecritures-header">
        <h1 className="saisie-ecritures-title">Saisie des écritures</h1>
        <div className="saisie-ecritures-header-actions">
          <button className="compta-btn-outline-primary" onClick={onOpenImport}>
            <Icon name="download" size="sm" /> Importer des écritures
          </button>
          <div className="tiers-actions-wrapper">
            <button
              className="compta-btn-outline-primary"
              onClick={() => setShowConfigDropdown(!showConfigDropdown)}
            >
              <Icon name="settings" size="sm" /> Configuration
            </button>
            {showConfigDropdown && (
              <div className="tiers-actions-dropdown">
                <button className="tiers-actions-dropdown-item"
                  onClick={() => { setShowConfigDropdown(false); if (onOpenConfig) onOpenConfig('import-comptes'); }}>
                  Importation des comptes généraux
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="saisie-ecritures-filters">
        <button className="compta-btn-create" onClick={onOpenCreate}>+ Créer</button>

        <div className="saisie-filter-group">
          <label className="compta-label">Journal</label>
          <select className="compta-input" value={journal} onChange={(e) => setJournal(e.target.value)}>
            <option value="">Sélectionn...</option>
            <option value="ACH">ACH</option>
            <option value="BQ">BQ</option>
            <option value="OD">OD</option>
            <option value="VTE">VTE</option>
          </select>
        </div>
        <div className="saisie-filter-group">
          <label className="compta-label">Exercice</label>
          <select className="compta-input" value={exercice} onChange={(e) => setExercice(e.target.value)}>
            <option value="2026">2026</option>
            <option value="2025">2025</option>
          </select>
        </div>
        <div className="saisie-filter-group">
          <label className="compta-label">Mois</label>
          <select className="compta-input" value={mois} onChange={(e) => setMois(e.target.value)}>
            {MOIS.map(m => <option key={m} value={m}>{m}</option>)}
          </select>
        </div>
        <div className="saisie-filter-group">
          <label className="compta-label">Date du</label>
          <input type="date" className="compta-input" value={dateDu} onChange={(e) => setDateDu(e.target.value)} />
        </div>
        <div className="saisie-filter-group">
          <label className="compta-label">au</label>
          <input type="date" className="compta-input" value={dateAu} onChange={(e) => setDateAu(e.target.value)} />
        </div>

        <div className="saisie-filter-right">
          <div className="tiers-search" style={{ marginBottom: 0, width: 180 }}>
            <Icon name="search" size="sm" />
            <input type="text" placeholder="Rechercher..." value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)} />
          </div>
          <button className="compta-btn-outline-primary">
            <Icon name="filter" size="sm" /> Filtre
          </button>
        </div>
      </div>

      <div className="compta-table-wrapper">
        <table className="compta-table">
          <thead>
            <tr>
              <th>Numéro</th>
              <th>Journal</th>
              <th>Date</th>
              <th>Référence</th>
              <th>Date du docu...</th>
              <th>Statut</th>
              <th>Compte</th>
              <th>Tiers</th>
              <th>Libellé</th>
              <th>Débit</th>
              <th>Crédit</th>
              <th>Devi...</th>
              <th>Modifier</th>
              <th>Supprimer</th>
            </tr>
          </thead>
          <tbody>
            {filteredEcritures.length === 0 ? (
              <tr>
                <td colSpan={14} style={{ textAlign: 'center', padding: 60 }}>
                  <div className="saisie-empty">
                    <div className="saisie-empty-icon">
                      <Icon name="search" size="lg" />
                    </div>
                    <p className="saisie-empty-title">Aucun élément à afficher.</p>
                    <p className="saisie-empty-desc">La recherche n'a donné aucun résultat. Réessayez.</p>
                  </div>
                </td>
              </tr>
            ) : (
              filteredEcritures.map(e => (
                <tr key={e.id}>
                  <td>{e.numero}</td>
                  <td>{e.journal}</td>
                  <td>{e.date}</td>
                  <td>{e.reference}</td>
                  <td>{e.dateDoc}</td>
                  <td>{e.statut}</td>
                  <td>{e.compte}</td>
                  <td>{e.tiers}</td>
                  <td>{e.libelle}</td>
                  <td style={{ textAlign: 'right' }}>{e.debit}</td>
                  <td style={{ textAlign: 'right' }}>{e.credit}</td>
                  <td>{e.devise}</td>
                  <td><button className="tiers-action-link green"><Icon name="edit" size="sm" /></button></td>
                  <td><button className="tiers-action-link red" onClick={() => handleDelete(e.id)}><Icon name="trash" size="sm" /></button></td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <div className="saisie-ecritures-footer">
        Éléments : {filteredEcritures.length}
      </div>
    </div>
  );
}

export default SaisieEcrituresPage;
