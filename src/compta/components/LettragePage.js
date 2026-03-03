import React, { useState } from 'react';
import Icon from '../../dashboard/Icon';
import { SAMPLE_SALARIES, COMPTES_GENERAUX, STATUTS_LETTRAGE, EXERCICES, LETTRAGE_COLUMNS } from '../comptaData';

function LettragePage({ type = 'tiers' }) {
  const isComptesGeneraux = type === 'comptes-generaux';

  const sourceData = isComptesGeneraux
    ? COMPTES_GENERAUX.map((c, idx) => ({ id: idx + 1, code: c.code, intitule: c.intitule }))
    : SAMPLE_SALARIES;

  const [selectedId, setSelectedId] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [statut, setStatut] = useState('ecritures-non-lettrees');
  const [exerciceDe, setExerciceDe] = useState('2026');
  const [exerciceA, setExerciceA] = useState('2026');

  const selectedItem = sourceData.find(s => s.id === selectedId);

  const filteredItems = sourceData.filter(item => {
    if (!searchTerm) return true;
    const term = searchTerm.toLowerCase();
    if (isComptesGeneraux) {
      return item.code.toLowerCase().includes(term) || item.intitule.toLowerCase().includes(term);
    }
    return item.name.toLowerCase().includes(term);
  });

  const getItemDisplayName = (item) => {
    if (isComptesGeneraux) {
      return `${item.code} - ${item.intitule}`;
    }
    return item.name;
  };

  return (
    <div className="tiers-split-layout">
      {/* Panneau gauche */}
      <div className="tiers-list-panel">
        <div className="tiers-list-header">
          <h1 className="tiers-list-title">
            Lettrage
            <Icon name="chevron-down" size="sm" color="green" />
          </h1>
          {isComptesGeneraux && (
            <>
              <div className="compta-form-group" style={{ marginBottom: 8 }}>
                <select className="compta-input">
                  <option value="">Sélectionner...</option>
                </select>
              </div>
              <div className="saisie-ecritures-filters" style={{ marginBottom: 8, gap: 8 }}>
                <div className="saisie-filter-group">
                  <label className="compta-label">Statut</label>
                  <select className="compta-input" value={statut} onChange={(e) => setStatut(e.target.value)}>
                    {STATUTS_LETTRAGE.map(s => (
                      <option key={s.value} value={s.value}>{s.label}</option>
                    ))}
                  </select>
                </div>
                <div className="saisie-filter-group">
                  <label className="compta-label">Exercice de</label>
                  <select className="compta-input" value={exerciceDe} onChange={(e) => setExerciceDe(e.target.value)}>
                    {EXERCICES.map(ex => (
                      <option key={ex.value} value={ex.value}>{ex.label}</option>
                    ))}
                  </select>
                </div>
                <div className="saisie-filter-group">
                  <label className="compta-label">à</label>
                  <select className="compta-input" value={exerciceA} onChange={(e) => setExerciceA(e.target.value)}>
                    {EXERCICES.map(ex => (
                      <option key={ex.value} value={ex.value}>{ex.label}</option>
                    ))}
                  </select>
                </div>
              </div>
            </>
          )}
          {!isComptesGeneraux && (
            <div className="compta-form-group" style={{ marginBottom: 8 }}>
              <select className="compta-input">
                <option value="">Sélectionner...</option>
              </select>
            </div>
          )}
          <div className="tiers-search">
            <Icon name="search" size="sm" />
            <input type="text" placeholder="Rechercher..." value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)} />
          </div>
        </div>

        <div className="tiers-list-items">
          {filteredItems.map(item => (
            <button
              key={item.id}
              className={`tiers-list-item ${selectedId === item.id ? 'active' : ''}`}
              onClick={() => setSelectedId(item.id)}
            >
              {isComptesGeneraux ? (
                <>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <strong>{item.code}</strong>
                    <span>0,00 EUR</span>
                  </div>
                  <span>{item.intitule}</span>
                </>
              ) : (
                <>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <strong>{item.name}</strong>
                    <span className="tiers-badge-salarie">Salarié</span>
                  </div>
                  <span>{item.code}</span>
                  <span>0,00 €</span>
                </>
              )}
            </button>
          ))}
        </div>

        <div className="tiers-list-footer">
          {filteredItems.length} éléments
        </div>
      </div>

      {/* Panneau droit */}
      <div className="tiers-detail-panel" style={{ display: 'flex', flexDirection: 'column' }}>
        {!selectedItem ? (
          <div className="tiers-detail-placeholder">
            <div className="tiers-placeholder-circle">
              <div className="tiers-placeholder-inner" />
            </div>
            <p>SÉLECTIONNER UN ÉLÉMENT DANS LA LISTE</p>
          </div>
        ) : (
          <>
            <div style={{ padding: 20, flex: 1 }}>
              <h2 style={{ fontSize: 18, fontWeight: 600, marginBottom: 16 }}>{getItemDisplayName(selectedItem)}</h2>
              <div className="saisie-ecritures-filters" style={{ marginBottom: 16 }}>
                <div className="saisie-filter-group">
                  <label className="compta-label">Statut</label>
                  <select className="compta-input" value={statut} onChange={(e) => setStatut(e.target.value)}>
                    {STATUTS_LETTRAGE.map(s => (
                      <option key={s.value} value={s.value}>{s.label}</option>
                    ))}
                  </select>
                </div>
                <div className="saisie-filter-group">
                  <label className="compta-label">Exercice de</label>
                  <select className="compta-input" value={exerciceDe} onChange={(e) => setExerciceDe(e.target.value)}>
                    {EXERCICES.map(ex => (
                      <option key={ex.value} value={ex.value}>{ex.label}</option>
                    ))}
                  </select>
                </div>
                <div className="saisie-filter-group">
                  <label className="compta-label">à</label>
                  <select className="compta-input" value={exerciceA} onChange={(e) => setExerciceA(e.target.value)}>
                    {EXERCICES.map(ex => (
                      <option key={ex.value} value={ex.value}>{ex.label}</option>
                    ))}
                  </select>
                </div>
                <div className="saisie-filter-right">
                  <button className="compta-btn-outline-primary">
                    Exporter <Icon name="chevron-down" size="sm" />
                  </button>
                  <button className="compta-btn-outline-primary">
                    <Icon name="filter" size="sm" /> Filtre
                  </button>
                </div>
              </div>

              <div className="compta-table-wrapper">
                <table className="compta-table">
                  <thead>
                    <tr>
                      <th><input type="checkbox" /></th>
                      {LETTRAGE_COLUMNS.map(col => (
                        <th key={col}>{col}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td colSpan={LETTRAGE_COLUMNS.length + 1} style={{ textAlign: 'center', padding: 60, color: 'var(--couleur-texte-secondaire)' }}>
                        Aucun élément à afficher.
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            <div className="ecriture-footer" style={{ borderTop: '1px solid var(--couleur-bordure)' }}>
              <div className="ecriture-totaux">
                <div className="ecriture-total-card">
                  <span className="ecriture-total-amount">0,00 €</span>
                  <span className="ecriture-total-label">Solde comptable</span>
                </div>
                <div className="ecriture-total-card">
                  <span className="ecriture-total-amount">0,00 €</span>
                  <span className="ecriture-total-label">Ecart</span>
                </div>
              </div>
              <div className="ecriture-footer-actions">
                <button className="compta-btn-secondary">Annuler</button>
                <button className="compta-btn-primary" disabled>Lettrer</button>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default LettragePage;
