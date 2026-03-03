import React, { useState } from 'react';
import Icon from '../../dashboard/Icon';
import { MOUVEMENTS_BANCAIRES_STEPS, MOUVEMENTS_BANCAIRES_TABS, MOUVEMENTS_LEFT_COLUMNS, MOUVEMENTS_RIGHT_COLUMNS } from '../comptaData';

function MouvementsBancairesPage({ onOpenAutomatisation }) {
  const [showSteps, setShowSteps] = useState(true);
  const [activeTab, setActiveTab] = useState('a-reconcilier');
  const [compteBancaire, setCompteBancaire] = useState('');
  const [dateDu, setDateDu] = useState('');
  const [dateAu, setDateAu] = useState(new Date().toISOString().split('T')[0]);
  const [montantDe, setMontantDe] = useState('');
  const [montantA, setMontantA] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [showConfigDropdown, setShowConfigDropdown] = useState(false);

  return (
    <div className="compta-page mouvements-bancaires-page">
      {/* En-tete */}
      <div className="compta-page-header">
        <div className="compta-page-header-left">
          <h1 className="compta-page-title">
            Mouvements bancaires
            <Icon name="help" size="sm" color="green" />
          </h1>
        </div>
        <div className="compta-page-header-right" style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <button
            className="mouvements-refresh-link"
            style={{ display: 'flex', alignItems: 'center', gap: 6, background: 'none', border: 'none', color: 'var(--couleur-primaire)', fontSize: 14, fontWeight: 500, cursor: 'pointer' }}
          >
            <Icon name="refresh" size="sm" color="green" />
            Actualiser les suggestions
          </button>
          <div className="tiers-actions-wrapper">
            <button
              className="compta-btn-outline-primary"
              style={{ borderColor: showConfigDropdown ? 'var(--couleur-primaire)' : undefined }}
              onClick={() => setShowConfigDropdown(!showConfigDropdown)}
            >
              <Icon name="settings" size="sm" /> Configuration
            </button>
            {showConfigDropdown && (
              <div className="tiers-actions-dropdown">
                <button
                  className="tiers-actions-dropdown-item"
                  onClick={() => {
                    setShowConfigDropdown(false);
                    if (onOpenAutomatisation) onOpenAutomatisation();
                  }}
                >
                  Automatisation bancaire
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      <p className="compta-page-subtitle">
        Reconciliez vos mouvements bancaires pour verifier ce qui a ete paye et garder votre comptabilite a jour.
      </p>

      {/* Bloc etapes */}
      {showSteps && (
        <div className="mouvements-steps-box" style={{
          background: '#f5f6f7',
          border: '1px solid var(--couleur-bordure)',
          borderRadius: 8,
          padding: '20px 24px',
          marginBottom: 20,
          position: 'relative'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 }}>
            <h3 style={{ fontSize: 16, fontWeight: 600, margin: 0, color: 'var(--couleur-texte)' }}>
              Etapes des mouvements bancaires
            </h3>
            <button
              className="compta-btn-secondary"
              style={{ fontSize: 12 }}
              onClick={() => setShowSteps(false)}
            >
              Ne plus afficher
            </button>
          </div>
          <div style={{ display: 'flex', gap: 24 }}>
            {MOUVEMENTS_BANCAIRES_STEPS.map((step, idx) => (
              <div key={idx} style={{ flex: 1 }}>
                <div style={{ marginBottom: 8 }}>
                  <Icon name={step.icon} color="green" />
                </div>
                <strong style={{ fontSize: 14, color: 'var(--couleur-texte)', display: 'block', marginBottom: 6 }}>
                  {step.title}
                </strong>
                <p style={{ fontSize: 13, color: 'var(--couleur-texte-secondaire)', margin: 0, lineHeight: 1.5 }}>
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Filtres */}
      <div className="saisie-ecritures-filters" style={{ display: 'flex', alignItems: 'flex-end', gap: 12, marginBottom: 16, flexWrap: 'wrap' }}>
        <div className="compta-form-group" style={{ marginBottom: 0, minWidth: 160 }}>
          <label className="compta-label">Compte bancaire</label>
          <select className="compta-input" value={compteBancaire} onChange={(e) => setCompteBancaire(e.target.value)}>
            <option value="">Selectionner...</option>
          </select>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', minWidth: 100 }}>
          <span style={{ fontSize: 16, fontWeight: 600, color: 'var(--couleur-texte)' }}>0,00 &euro;</span>
          <span style={{ fontSize: 12, color: 'var(--couleur-texte-secondaire)' }}>Solde bancaire</span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', minWidth: 130 }}>
          <span style={{ fontSize: 16, fontWeight: 600, color: 'var(--couleur-texte)' }}>0,00 &euro;</span>
          <span style={{ fontSize: 12, color: 'var(--couleur-texte-secondaire)' }}>Montant non reconcilie</span>
        </div>

        <div className="compta-form-group" style={{ marginBottom: 0 }}>
          <label className="compta-label">Du</label>
          <input type="date" className="compta-input" value={dateDu} onChange={(e) => setDateDu(e.target.value)} />
        </div>

        <div className="compta-form-group" style={{ marginBottom: 0 }}>
          <label className="compta-label">au</label>
          <input type="date" className="compta-input" value={dateAu} onChange={(e) => setDateAu(e.target.value)} />
        </div>

        <div className="compta-form-group" style={{ marginBottom: 0, minWidth: 100 }}>
          <label className="compta-label">Montant de</label>
          <input type="text" className="compta-input" value={montantDe} onChange={(e) => setMontantDe(e.target.value)} />
        </div>

        <div className="compta-form-group" style={{ marginBottom: 0, minWidth: 100 }}>
          <label className="compta-label">a</label>
          <input type="text" className="compta-input" value={montantA} onChange={(e) => setMontantA(e.target.value)} />
        </div>

        <div className="compta-search-box" style={{ marginBottom: 0 }}>
          <Icon name="search" size="sm" />
          <input
            type="text"
            placeholder="Rechercher"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <button className="compta-btn-outline-primary" style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          <Icon name="filter" size="sm" /> Filtre
        </button>
      </div>

      {/* Onglets */}
      <div className="tiers-form-tabs" style={{ padding: '0 0 0 0', marginBottom: 0 }}>
        {MOUVEMENTS_BANCAIRES_TABS.map((tab) => (
          <button
            key={tab.id}
            className={`tiers-form-tab ${activeTab === tab.id ? 'active' : ''}`}
            onClick={() => setActiveTab(tab.id)}
          >
            {tab.label}
            {tab.count !== null && tab.count !== undefined && (
              <span style={{
                display: 'inline-block',
                marginLeft: 6,
                padding: '1px 8px',
                fontSize: 11,
                fontWeight: 600,
                background: activeTab === tab.id ? 'var(--couleur-primaire)' : '#e0e0e0',
                color: activeTab === tab.id ? '#fff' : 'var(--couleur-texte-secondaire)',
                borderRadius: 10
              }}>
                {tab.count}
              </span>
            )}
          </button>
        ))}
      </div>

      {/* Tableau double */}
      <div style={{ display: 'flex', gap: 0, border: '1px solid var(--couleur-bordure)', borderRadius: '0 0 8px 8px', overflow: 'hidden', background: '#fff' }}>
        {/* Gauche - Mouvements bancaires */}
        <div style={{ flex: 1, borderRight: '1px solid var(--couleur-bordure)' }}>
          <div style={{ padding: '10px 12px', background: '#fafbfc', borderBottom: '1px solid var(--couleur-bordure)', fontWeight: 600, fontSize: 14, color: 'var(--couleur-texte)' }}>
            Mouvements bancaires
          </div>
          <div className="compta-table-wrapper" style={{ border: 'none', borderRadius: 0 }}>
            <table className="compta-table">
              <thead>
                <tr>
                  {MOUVEMENTS_LEFT_COLUMNS.map((col, idx) => (
                    <th key={idx}>{col}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td colSpan={MOUVEMENTS_LEFT_COLUMNS.length} style={{ textAlign: 'center', padding: 60, color: 'var(--couleur-texte-secondaire)' }}>
                    Aucun element a afficher.
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Droite - Transactions proposees */}
        <div style={{ flex: 1 }}>
          <div style={{ padding: '10px 12px', background: '#fafbfc', borderBottom: '1px solid var(--couleur-bordure)', fontWeight: 600, fontSize: 14, color: 'var(--couleur-texte)' }}>
            Transactions proposees
          </div>
          <div className="compta-table-wrapper" style={{ border: 'none', borderRadius: 0 }}>
            <table className="compta-table">
              <thead>
                <tr>
                  {MOUVEMENTS_RIGHT_COLUMNS.map((col, idx) => (
                    <th key={idx}>{col}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td colSpan={MOUVEMENTS_RIGHT_COLUMNS.length} style={{ textAlign: 'center', padding: 60, color: 'var(--couleur-texte-secondaire)' }}>
                    Aucun element a afficher.
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}

export default MouvementsBancairesPage;
