import React, { useState } from 'react';
import Icon from '../../dashboard/Icon';
import { AUTOMATISATION_COLUMNS, SAMPLE_REGLES_BANCAIRES, REGLE_ACTIONS } from '../comptaData';

function AutomatisationBancairePage() {
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [compteBancaire, setCompteBancaire] = useState('');
  const [showInactive, setShowInactive] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  // Formulaire de creation
  const [ruleName, setRuleName] = useState('');
  const [accountScope, setAccountScope] = useState('tous');
  const [ruleAction, setRuleAction] = useState('');
  const [setInactive, setSetInactive] = useState(false);

  const totalRegles = SAMPLE_REGLES_BANCAIRES.length;
  const reglesActives = SAMPLE_REGLES_BANCAIRES.filter(r => r.actif).length;

  const filteredRegles = SAMPLE_REGLES_BANCAIRES.filter(r => {
    if (!showInactive && !r.actif) return false;
    if (searchTerm) {
      return r.nom.toLowerCase().includes(searchTerm.toLowerCase());
    }
    return true;
  });

  const handleCancelCreate = () => {
    setShowCreateForm(false);
    setRuleName('');
    setAccountScope('tous');
    setRuleAction('');
    setSetInactive(false);
  };

  if (showCreateForm) {
    return (
      <div className="automatisation-create-form">
        <h2 style={{ fontSize: 18, fontWeight: 600, color: 'var(--couleur-texte)', margin: '0 0 8px' }}>
          Creer une regle
        </h2>
        <p style={{ fontSize: 14, color: 'var(--couleur-texte-secondaire)', margin: '0 0 24px' }}>
          Creez une regle pour suggerer des correspondances ou des transactions pour vos mouvements bancaires.
        </p>

        {/* Section details de la regle */}
        <div style={{ marginBottom: 24 }}>
          <h3 style={{ fontSize: 15, fontWeight: 600, color: 'var(--couleur-texte)', margin: '0 0 16px', paddingBottom: 8, borderBottom: '1px solid var(--couleur-bordure)' }}>
            Ajouter les details de la regle
          </h3>

          <div className="compta-form-group">
            <label className="compta-label">Nom <span style={{ color: '#e53e3e' }}>*</span></label>
            <input
              type="text"
              className="compta-input"
              value={ruleName}
              onChange={(e) => setRuleName(e.target.value)}
            />
          </div>

          <div className="compta-form-group">
            <div className="compta-radio-group" style={{ flexDirection: 'column', gap: 8 }}>
              <label className="compta-radio">
                <input
                  type="radio"
                  name="accountScope"
                  checked={accountScope === 'tous'}
                  onChange={() => setAccountScope('tous')}
                />
                Tous les comptes
              </label>
              <label className="compta-radio">
                <input
                  type="radio"
                  name="accountScope"
                  checked={accountScope === 'specifique'}
                  onChange={() => setAccountScope('specifique')}
                />
                Un compte specifique
              </label>
            </div>
          </div>
        </div>

        {/* Section action de la regle */}
        <div style={{ marginBottom: 24 }}>
          <h3 style={{ fontSize: 15, fontWeight: 600, color: 'var(--couleur-texte)', margin: '0 0 16px', paddingBottom: 8, borderBottom: '1px solid var(--couleur-bordure)' }}>
            Choisir ce que fait votre regle
          </h3>

          <div className="compta-form-group">
            <select
              className="compta-input"
              value={ruleAction}
              onChange={(e) => setRuleAction(e.target.value)}
            >
              <option value="">Selectionner...</option>
              {REGLE_ACTIONS.map((action) => (
                <option key={action.value} value={action.value}>{action.label}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Section conditions */}
        <div style={{ marginBottom: 24 }}>
          <h3 style={{ fontSize: 15, fontWeight: 600, color: 'var(--couleur-texte)', margin: '0 0 16px', paddingBottom: 8, borderBottom: '1px solid var(--couleur-bordure)' }}>
            Definir les conditions de la regle
          </h3>

          <div style={{
            padding: 24,
            textAlign: 'center',
            color: 'var(--couleur-texte-secondaire)',
            fontSize: 14,
            background: '#fafbfc',
            borderRadius: 6,
            border: '1px solid var(--couleur-bordure)',
            marginBottom: 12
          }}>
            Aucune condition definie.
          </div>

          <button className="compta-btn-add">
            + Ajouter une condition
          </button>
        </div>

        {/* Checkbox inactive */}
        <div style={{ marginBottom: 24 }}>
          <label className="compta-checkbox-row">
            <input
              type="checkbox"
              checked={setInactive}
              onChange={(e) => setSetInactive(e.target.checked)}
            />
            Definir la regle comme inactive
          </label>
        </div>

        {/* Footer */}
        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 12, paddingTop: 16, borderTop: '1px solid var(--couleur-bordure)' }}>
          <button className="compta-btn-secondary" onClick={handleCancelCreate}>
            Annuler
          </button>
          <button className="compta-btn-primary" disabled={!ruleName.trim()}>
            Enregistrer
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="automatisation-bancaire-page">
      {/* En-tete */}
      <h2 style={{ fontSize: 18, fontWeight: 600, color: 'var(--couleur-texte)', margin: '0 0 8px' }}>
        Automatisation bancaire
      </h2>
      <p style={{ fontSize: 14, color: 'var(--couleur-texte-secondaire)', margin: '0 0 20px' }}>
        Configurez des regles permettant de generer des suggestions pendant la reconciliation.
      </p>

      {/* Filtres */}
      <div style={{ display: 'flex', alignItems: 'flex-end', gap: 12, marginBottom: 16, flexWrap: 'wrap' }}>
        <div className="compta-form-group" style={{ marginBottom: 0, minWidth: 180 }}>
          <label className="compta-label">Compte bancaire</label>
          <select className="compta-input" value={compteBancaire} onChange={(e) => setCompteBancaire(e.target.value)}>
            <option value="">Selectionner...</option>
          </select>
        </div>

        <div style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: 6,
          padding: '6px 14px',
          background: 'var(--couleur-primaire-light)',
          color: 'var(--couleur-primaire)',
          borderRadius: 16,
          fontSize: 13,
          fontWeight: 600
        }}>
          {reglesActives} Regles actives
        </div>

        <div style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: 6,
          padding: '6px 14px',
          background: '#f5f6f7',
          color: 'var(--couleur-texte-secondaire)',
          borderRadius: 16,
          fontSize: 13,
          fontWeight: 600
        }}>
          {totalRegles} Total des regles
        </div>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 16, flexWrap: 'wrap' }}>
        <button className="compta-btn-create" onClick={() => setShowCreateForm(true)}>
          + Creer une nouvelle regle
        </button>

        <label className="compta-checkbox-row" style={{ marginLeft: 8 }}>
          <input
            type="checkbox"
            checked={showInactive}
            onChange={(e) => setShowInactive(e.target.checked)}
          />
          Afficher les regles inactives
        </label>

        <div style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: 8 }}>
          <div className="compta-search-box">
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
      </div>

      {/* Tableau des regles */}
      <div className="compta-table-wrapper">
        <table className="compta-table">
          <thead>
            <tr>
              {AUTOMATISATION_COLUMNS.map((col, idx) => (
                <th key={idx}>{col}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filteredRegles.map((regle) => (
              <tr key={regle.id}>
                <td>
                  <span style={{
                    display: 'inline-block',
                    padding: '2px 10px',
                    fontSize: 12,
                    fontWeight: 600,
                    background: regle.actif ? 'var(--couleur-primaire-light)' : '#f5f6f7',
                    color: regle.actif ? 'var(--couleur-primaire)' : 'var(--couleur-texte-secondaire)',
                    borderRadius: 10
                  }}>
                    {regle.actif ? 'Actif' : 'Inactif'}
                  </span>
                </td>
                <td>Tous les comptes</td>
                <td>{regle.nom}</td>
                <td>Cette regle contient {regle.conditions} condition(s)</td>
                <td></td>
                <td>
                  <button className="tiers-action-link green">
                    <Icon name="edit" size="sm" />
                  </button>
                </td>
                <td>
                  <button className="compta-btn-icon">
                    <Icon name="more" size="sm" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="compta-table-footer">
        Elements : {filteredRegles.length}
      </div>
    </div>
  );
}

export default AutomatisationBancairePage;
