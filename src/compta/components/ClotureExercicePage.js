import React, { useState } from 'react';
import Icon from '../../dashboard/Icon';
import {
  COMPTES_REPORTS,
  CLOTURE_PREVIEW_COLUMNS,
  EXERCICES_CLOTURE,
  CLOTURE_DESCRIPTION,
  CLOTURE_WARNING,
} from '../comptaData';

function ClotureExercicePage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedId, setSelectedId] = useState(EXERCICES_CLOTURE[0]?.id || null);

  const [journal, setJournal] = useState(COMPTES_REPORTS.journaux[0]?.value || '');
  const [compteBenefices, setCompteBenefices] = useState(COMPTES_REPORTS.benefices[0]?.value || '');
  const [comptePerte, setComptePerte] = useState(COMPTES_REPORTS.perte[0]?.value || '');
  const [compteOuverture, setCompteOuverture] = useState(COMPTES_REPORTS.ouverture[0]?.value || '');

  const filteredExercices = EXERCICES_CLOTURE.filter(ex => {
    if (!searchTerm) return true;
    return ex.annee.toLowerCase().includes(searchTerm.toLowerCase());
  });

  const selectedExercice = EXERCICES_CLOTURE.find(ex => ex.id === selectedId);

  return (
    <div className="tiers-split-layout">
      {/* Panneau gauche */}
      <div className="tiers-list-panel">
        <div className="tiers-list-header">
          <h1 className="tiers-list-title">
            Cl&ocirc;ture de l'exercice
            <Icon name="check-circle" size="sm" color="green" />
          </h1>
          <div className="tiers-search">
            <Icon name="search" size="sm" />
            <input
              type="text"
              placeholder="Rechercher..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>

        <div className="tiers-list-items">
          {filteredExercices.map(ex => (
            <button
              key={ex.id}
              className={`tiers-list-item ${selectedId === ex.id ? 'active' : ''}`}
              onClick={() => setSelectedId(ex.id)}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <strong>{ex.annee}</strong>
                <span style={{ background: '#00815d', color: '#fff', padding: '2px 10px', borderRadius: 12, fontSize: 12 }}>
                  Ouvert
                </span>
              </div>
              <span style={{ fontSize: 13, color: '#666' }}>{ex.dateDebut} - {ex.dateFin}</span>
            </button>
          ))}
        </div>

        <div className="tiers-list-footer">
          {filteredExercices.length} {filteredExercices.length <= 1 ? 'element' : 'elements'}
        </div>
      </div>

      {/* Panneau droit */}
      <div className="tiers-detail-panel" style={{ display: 'flex', flexDirection: 'column' }}>
        {!selectedExercice ? (
          <div className="tiers-detail-placeholder">
            <div className="tiers-placeholder-circle">
              <div className="tiers-placeholder-inner" />
            </div>
            <p>S&Eacute;LECTIONNER UN &Eacute;L&Eacute;MENT DANS LA LISTE</p>
          </div>
        ) : (
          <>
            <div style={{ padding: 20, flex: 1, overflowY: 'auto' }}>
              {/* En-tete detail */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <h2 style={{ fontSize: 18, fontWeight: 600, margin: 0 }}>{selectedExercice.annee}</h2>
                  <span style={{ background: '#00815d', color: '#fff', padding: '2px 10px', borderRadius: 12, fontSize: 12 }}>
                    Ouvert
                  </span>
                </div>
                <span style={{ color: '#999', cursor: 'not-allowed', fontSize: 14 }}>
                  Simuler la cl&ocirc;ture de l'exercice
                </span>
              </div>

              {/* Description */}
              <p style={{ color: '#666', fontSize: 14, lineHeight: 1.6, marginBottom: 24 }}>
                {CLOTURE_DESCRIPTION}
              </p>

              {/* Section Reports a nouveau */}
              <h3 style={{ fontSize: 16, fontWeight: 600, marginBottom: 16 }}>Reports &agrave; nouveau</h3>

              <div className="saisie-ecritures-filters" style={{ marginBottom: 16 }}>
                <div className="saisie-filter-group">
                  <label className="compta-label">Journal *</label>
                  <select
                    className="compta-input"
                    value={journal}
                    onChange={(e) => setJournal(e.target.value)}
                  >
                    {COMPTES_REPORTS.journaux.map(j => (
                      <option key={j.value} value={j.value}>{j.label}</option>
                    ))}
                  </select>
                </div>
                <div className="saisie-filter-group">
                  <label className="compta-label">Compte de b&eacute;n&eacute;fices *</label>
                  <select
                    className="compta-input"
                    value={compteBenefices}
                    onChange={(e) => setCompteBenefices(e.target.value)}
                  >
                    {COMPTES_REPORTS.benefices.map(b => (
                      <option key={b.value} value={b.value}>{b.label}</option>
                    ))}
                  </select>
                </div>
                <div className="saisie-filter-group">
                  <label className="compta-label">Compte de perte *</label>
                  <select
                    className="compta-input"
                    value={comptePerte}
                    onChange={(e) => setComptePerte(e.target.value)}
                  >
                    {COMPTES_REPORTS.perte.map(p => (
                      <option key={p.value} value={p.value}>{p.label}</option>
                    ))}
                  </select>
                </div>
                <div className="saisie-filter-group">
                  <label className="compta-label">Compte d'ouverture</label>
                  <select
                    className="compta-input"
                    value={compteOuverture}
                    onChange={(e) => setCompteOuverture(e.target.value)}
                  >
                    {COMPTES_REPORTS.ouverture.map(o => (
                      <option key={o.value} value={o.value}>{o.label}</option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Bouton Previsualiser */}
              <div style={{ marginBottom: 24 }}>
                <button className="compta-btn-outline-primary">
                  Pr&eacute;visualiser
                </button>
              </div>

              {/* Tableau de previsualisation */}
              <div className="compta-table-wrapper">
                <table className="compta-table">
                  <thead>
                    <tr>
                      {CLOTURE_PREVIEW_COLUMNS.map(col => (
                        <th key={col}>{col}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td colSpan={CLOTURE_PREVIEW_COLUMNS.length} style={{ textAlign: 'center', padding: 40, color: '#999' }}>
                        Aucun &eacute;l&eacute;ment &agrave; afficher.
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>

              {/* Avertissement */}
              <div style={{
                background: '#fff8e1',
                border: '1px solid #ffe082',
                borderRadius: 4,
                padding: '12px 16px',
                marginTop: 16,
                fontSize: 13,
                color: '#856404',
              }}>
                <Icon name="alert-triangle" size="sm" style={{ marginRight: 8 }} />
                {CLOTURE_WARNING}
              </div>
            </div>

            {/* Footer */}
            <div className="ecriture-footer" style={{ borderTop: '1px solid var(--couleur-bordure)' }}>
              <div className="ecriture-footer-actions">
                <button className="compta-btn-secondary">Annuler</button>
                <button className="compta-btn-primary" disabled style={{ opacity: 0.5, cursor: 'not-allowed' }}>
                  Cl&ocirc;turer l'exercice
                </button>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default ClotureExercicePage;
