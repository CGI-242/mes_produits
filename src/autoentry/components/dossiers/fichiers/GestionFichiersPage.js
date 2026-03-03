import React from 'react';
import Icon from '../../../../dashboard/Icon';
import DossierRacine from './DossierRacine';
import FluxBancaire from './FluxBancaire';
import FluxFournisseurs from './FluxFournisseurs';
import Corbeille from './Corbeille';

const TABS = [
  { id: 'dossier_racine', label: 'Dossier racine' },
  { id: 'flux_bancaire', label: 'Flux bancaire' },
  { id: 'flux_fournisseurs', label: 'Flux fournisseurs' },
  { id: 'corbeille', label: 'Corbeille' },
];

function GestionFichiersPage({ activeSubPage, onChangeSubPage }) {
  const currentTab = activeSubPage || 'dossier_racine';

  const renderContent = () => {
    switch (currentTab) {
      case 'dossier_racine':
        return <DossierRacine />;
      case 'flux_bancaire':
        return <FluxBancaire />;
      case 'flux_fournisseurs':
        return <FluxFournisseurs />;
      case 'corbeille':
        return <Corbeille />;
      default:
        return <DossierRacine />;
    }
  };

  return (
    <div className="ae-flux-page">
      <div className="ae-flux-page-header">
        <div className="ae-flux-page-title-row">
          <div className="ae-flux-page-icon" style={{ background: '#34495e18' }}>
            <Icon name="folder" />
          </div>
          <h2 className="ae-flux-page-title">Gestion des fichiers</h2>
        </div>
      </div>

      <div className="ae-flux-tabs">
        {TABS.map(tab => (
          <button
            key={tab.id}
            className={`ae-flux-tab ${currentTab === tab.id ? 'active' : ''}`}
            onClick={() => onChangeSubPage(tab.id)}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="ae-flux-content">
        {renderContent()}
      </div>
    </div>
  );
}

export default GestionFichiersPage;
