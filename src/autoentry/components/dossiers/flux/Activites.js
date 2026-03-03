import React, { useState } from 'react';
import Icon from '../../../../dashboard/Icon';
import { getStatutBadge } from '../../../AutoEntryData';

function Activites({ fluxId }) {
  const [activites] = useState([]);
  const [filtrePeriode, setFiltrePeriode] = useState('month');

  return (
    <div className="ae-activites-flux">
      <div className="ae-flux-toolbar">
        <div className="ae-flux-search">
          <Icon name="search" size="sm" />
          <input
            type="text"
            placeholder="Rechercher dans les activités..."
            className="ae-input ae-input-search"
          />
        </div>
        <select
          className="ae-input ae-select-sm"
          value={filtrePeriode}
          onChange={(e) => setFiltrePeriode(e.target.value)}
        >
          <option value="today">Aujourd'hui</option>
          <option value="week">Cette semaine</option>
          <option value="month">Ce mois</option>
          <option value="3months">3 derniers mois</option>
        </select>
      </div>

      {activites.length === 0 ? (
        <div className="ae-empty-state">
          <Icon name="list" size="lg" color="gray" />
          <h3>Aucune activité</h3>
          <p>Les activités liées à ce flux apparaîtront ici.</p>
        </div>
      ) : (
        <div className="ae-activites-list">
          {activites.map(act => {
            const badge = getStatutBadge(act.statut);
            return (
              <div key={act.id} className="ae-activite-item">
                <div className="ae-activite-icon">
                  <Icon name={act.type === 'upload' ? 'export' : act.type === 'rejet' ? 'close' : 'check'} size="sm" />
                </div>
                <div className="ae-activite-body">
                  <span className="ae-activite-desc">{act.description}</span>
                  <span className="ae-activite-meta">{act.utilisateur} - {act.date}</span>
                </div>
                <span className="ae-badge" style={{ color: badge.color, background: badge.bg }}>
                  {badge.label}
                </span>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default Activites;
