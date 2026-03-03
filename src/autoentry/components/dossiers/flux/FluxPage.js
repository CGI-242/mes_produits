import React from 'react';
import Icon from '../../../../dashboard/Icon';
import { FLUX_TYPES, SUB_PAGE_LABELS } from '../../../AutoEntryData';
import BoiteReception from './BoiteReception';
import Activites from './Activites';
import Archives from './Archives';
import Rejets from './Rejets';
import FluxUtilisateurs from './FluxUtilisateurs';

function FluxPage({ fluxId, activeSubPage, onChangeSubPage, onOpenUpload, onToast }) {
  const flux = FLUX_TYPES[fluxId];
  if (!flux) return null;

  const renderSubPage = () => {
    switch (activeSubPage) {
      case 'boite_reception':
        return <BoiteReception fluxId={fluxId} onOpenUpload={onOpenUpload} onToast={onToast} />;
      case 'activites':
        return <Activites fluxId={fluxId} />;
      case 'archives':
        return <Archives fluxId={fluxId} />;
      case 'rejets':
        return <Rejets fluxId={fluxId} onToast={onToast} />;
      case 'utilisateurs':
        return <FluxUtilisateurs fluxId={fluxId} />;
      default:
        return <BoiteReception fluxId={fluxId} onOpenUpload={onOpenUpload} onToast={onToast} />;
    }
  };

  return (
    <div className="ae-flux-page">
      <div className="ae-flux-page-header">
        <div className="ae-flux-page-title-row">
          <div className="ae-flux-page-icon" style={{ background: flux.color + '18' }}>
            <Icon name={flux.icon} />
          </div>
          <h2 className="ae-flux-page-title">{flux.label}</h2>
        </div>
      </div>

      <div className="ae-flux-tabs">
        {flux.subPages.map(sp => (
          <button
            key={sp}
            className={`ae-flux-tab ${activeSubPage === sp ? 'active' : ''}`}
            onClick={() => onChangeSubPage(sp)}
          >
            {SUB_PAGE_LABELS[sp] || sp}
          </button>
        ))}
      </div>

      <div className="ae-flux-content">
        {renderSubPage()}
      </div>
    </div>
  );
}

export default FluxPage;
