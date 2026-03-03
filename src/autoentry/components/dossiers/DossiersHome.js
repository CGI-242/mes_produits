import React from 'react';
import Icon from '../../../dashboard/Icon';
import { FLUX_TYPES, getGreeting } from '../../AutoEntryData';
import FluxCard from './FluxCard';

function DossiersHome({ userName, onNavigateFlux, onOpenUpload }) {
  const fluxList = Object.values(FLUX_TYPES);

  return (
    <div className="ae-dashboard">
      <div className="ae-dashboard-header">
        <div>
          <h1 className="ae-dashboard-greeting">{getGreeting()}, {userName || 'Utilisateur'}</h1>
          <p className="ae-dashboard-subtitle">Gérez vos documents et flux automatisés</p>
        </div>
        <button className="ae-btn-primary" onClick={onOpenUpload}>
          <Icon name="export" color="white" size="sm" />
          <span>Télécharger des fichiers</span>
        </button>
      </div>

      <div className="ae-flux-grid">
        {fluxList.map(flux => (
          <FluxCard
            key={flux.id}
            flux={flux}
            onClick={() => onNavigateFlux(flux.id, flux.subPages[0])}
          />
        ))}
      </div>
    </div>
  );
}

export default DossiersHome;
