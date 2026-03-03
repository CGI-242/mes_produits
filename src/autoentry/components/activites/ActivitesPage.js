import React, { useState } from 'react';
import Icon from '../../../dashboard/Icon';
import { ACTIVITES_TABS, ACTIVITES_FILTRES } from '../../AutoEntryData';
import FichiersATelecharger from './FichiersATelecharger';
import ElementsTraites from './ElementsTraites';

function ActivitesPage() {
  const [activeTab, setActiveTab] = useState('fichiers_telecharger');
  const [filtrePeriode, setFiltrePeriode] = useState('month');
  const [filtreType, setFiltreType] = useState('all');

  return (
    <div className="ae-activites-page">
      <div className="ae-page-header">
        <h2>Activités</h2>
      </div>

      <div className="ae-flux-tabs">
        {ACTIVITES_TABS.map(tab => (
          <button
            key={tab.id}
            className={`ae-flux-tab ${activeTab === tab.id ? 'active' : ''}`}
            onClick={() => setActiveTab(tab.id)}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="ae-flux-toolbar">
        <div className="ae-flux-search">
          <Icon name="search" size="sm" />
          <input type="text" placeholder="Rechercher..." className="ae-input ae-input-search" />
        </div>
        <div className="ae-flux-filters">
          <select
            className="ae-input ae-select-sm"
            value={filtrePeriode}
            onChange={(e) => setFiltrePeriode(e.target.value)}
          >
            {ACTIVITES_FILTRES.periodes.map(p => (
              <option key={p.value} value={p.value}>{p.label}</option>
            ))}
          </select>
          <select
            className="ae-input ae-select-sm"
            value={filtreType}
            onChange={(e) => setFiltreType(e.target.value)}
          >
            {ACTIVITES_FILTRES.types.map(t => (
              <option key={t.value} value={t.value}>{t.label}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="ae-flux-content">
        {activeTab === 'fichiers_telecharger' ? (
          <FichiersATelecharger />
        ) : (
          <ElementsTraites />
        )}
      </div>
    </div>
  );
}

export default ActivitesPage;
