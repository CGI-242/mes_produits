import React, { useState } from 'react';
import Icon from '../../dashboard/Icon';

const CARDS = [
  {
    id: 'preferences',
    icon: 'gear',
    title: 'Préférences des documents',
    description: 'Personnalisez vos documents : logo, mise en page, style et mentions légales.',
    action: 'onOpenPreferences',
    buttonLabel: 'Configurer',
  },
  {
    id: 'facture',
    icon: 'document',
    title: 'Créer une facture de vente',
    description: 'Émettez votre première facture client avec tous les éléments obligatoires.',
    action: 'onOpenFacture',
    buttonLabel: 'Créer',
  },
  {
    id: 'paiements',
    icon: 'money',
    title: 'Paiements en ligne',
    description: 'Configurez vos moyens de paiement pour recevoir les règlements clients.',
    action: 'onOpenPaiements',
    buttonLabel: 'Configurer',
  },
  {
    id: 'connexion-bancaire',
    icon: 'link',
    title: 'Connexion bancaire',
    description: 'Connectez votre compte bancaire pour synchroniser vos transactions.',
    action: 'onOpenConnexionBancaire',
    buttonLabel: 'Connecter',
  },
  {
    id: 'declarations',
    icon: 'folder',
    title: 'Déclarations fiscales',
    description: 'Gérez vos déclarations de TVA et autres obligations fiscales.',
    action: 'onOpenDeclarations',
    buttonLabel: 'Gérer',
  },
  {
    id: 'plan-comptable',
    icon: 'list',
    title: 'Plan comptable',
    description: 'Consultez et personnalisez votre plan de comptes selon vos besoins.',
    action: null,
    buttonLabel: 'Consulter',
  },
];

const TABS = [
  { id: 'commencer', label: 'Pour commencer' },
  { id: 'comptabilite', label: 'Comptabilité' },
  { id: 'ventes-achats', label: 'Ventes et achats' },
];

function ComptaDashboard({
  userName,
  companyName,
  onOpenPreferences,
  onOpenFacture,
  onOpenPaiements,
  onOpenConnexionBancaire,
  onOpenDeclarations,
}) {
  const [activeTab, setActiveTab] = useState('commencer');
  const [showPremiersPas, setShowPremiersPas] = useState(true);
  const [completedCards, setCompletedCards] = useState(new Set());

  const handlers = {
    onOpenPreferences,
    onOpenFacture,
    onOpenPaiements,
    onOpenConnexionBancaire,
    onOpenDeclarations,
  };

  const completedCount = completedCards.size;

  const handleCardAction = (card) => {
    if (card.action && handlers[card.action]) {
      handlers[card.action]();
      setCompletedCards(prev => new Set([...prev, card.id]));
    }
  };

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Bonjour';
    if (hour < 18) return 'Bon après-midi';
    return 'Bonsoir';
  };

  return (
    <div className="compta-dashboard">
      {/* Header */}
      <div className="compta-dashboard-header">
        <h1 className="compta-dashboard-greeting">
          {getGreeting()}, {userName || 'Utilisateur'}{' '}
          <Icon name="wave" style={{ color: '#e6a817' }} />
        </h1>
        <p className="compta-dashboard-subtitle">{companyName || 'Mon entreprise'} — Tableau de bord Comptabilité</p>
      </div>

      {/* Onglets */}
      <div className="compta-tabs">
        <div className="compta-tabs-list">
          {TABS.map(tab => (
            <button
              key={tab.id}
              className={`compta-tab ${activeTab === tab.id ? 'active' : ''}`}
              onClick={() => setActiveTab(tab.id)}
            >
              {tab.label}
            </button>
          ))}
        </div>
        <label className="compta-toggle-premiers-pas">
          <input
            type="checkbox"
            checked={showPremiersPas}
            onChange={(e) => setShowPremiersPas(e.target.checked)}
          />
          <span>Afficher l'onglet Premiers pas</span>
        </label>
      </div>

      {/* Contenu des onglets */}
      {activeTab === 'commencer' && showPremiersPas && (
        <div className="compta-premiers-pas">
          {/* Bannière progrès */}
          <div className="compta-progress-banner">
            <div className="compta-progress-info">
              <Icon name="task" color="green" />
              <span className="compta-progress-text">
                <strong>{completedCount} sur 6</strong> étapes complétées
              </span>
            </div>
            <div className="compta-progress-bar">
              <div
                className="compta-progress-fill"
                style={{ width: `${(completedCount / 6) * 100}%` }}
              />
            </div>
          </div>

          {/* 6 cartes action */}
          <div className="compta-cards-grid">
            {CARDS.map(card => (
              <div
                key={card.id}
                className={`compta-action-card ${completedCards.has(card.id) ? 'completed' : ''}`}
              >
                <div className="compta-card-icon-wrapper">
                  <Icon name={card.icon} color="green" size="lg" />
                </div>
                <h3 className="compta-card-title">{card.title}</h3>
                <p className="compta-card-desc">{card.description}</p>
                <button
                  className="compta-card-btn"
                  onClick={() => handleCardAction(card)}
                >
                  {completedCards.has(card.id) ? (
                    <><Icon name="check" color="white" /> Terminé</>
                  ) : (
                    card.buttonLabel
                  )}
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'comptabilite' && (
        <div className="compta-tab-content">
          <div className="compta-tab-placeholder">
            <Icon name="folder" size="lg" />
            <h3>Comptabilité</h3>
            <p>Consultez vos écritures comptables, le grand livre et la balance.</p>
          </div>
        </div>
      )}

      {activeTab === 'ventes-achats' && (
        <div className="compta-tab-content">
          <div className="compta-tab-placeholder">
            <Icon name="document" size="lg" />
            <h3>Ventes et achats</h3>
            <p>Gérez vos factures de vente, factures d'achat et avoirs.</p>
          </div>
        </div>
      )}
    </div>
  );
}

export default ComptaDashboard;
