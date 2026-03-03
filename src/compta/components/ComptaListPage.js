import React, { useState } from 'react';
import Icon from '../../dashboard/Icon';
import { LIST_PAGE_CONFIGS, CONFIG_DROPDOWN_ITEMS } from '../comptaData';

function ComptaListPage({ pageId, onOpenCreate, onOpenConfig, onOpenPreferences }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [showConfigDropdown, setShowConfigDropdown] = useState(false);
  const config = LIST_PAGE_CONFIGS[pageId];

  if (!config) return <div className="compta-page">Page non trouvée</div>;

  const handleConfigAction = (itemId) => {
    setShowConfigDropdown(false);
    if (itemId === 'preferences-documents' && onOpenPreferences) onOpenPreferences();
    else if (onOpenConfig) onOpenConfig(itemId);
  };

  return (
    <div className="compta-page">
      <div className="compta-page-header">
        <div className="compta-page-header-left">
          <h1 className="compta-page-title">{config.title}</h1>
          {config.hasConfigDropdown && (
            <div className="compta-config-dropdown-wrapper">
              <button
                className="compta-config-btn"
                onClick={() => setShowConfigDropdown(!showConfigDropdown)}
              >
                <Icon name="gear" /> Configuration <Icon name="chevron-down" size="sm" />
              </button>
              {showConfigDropdown && (
                <div className="compta-config-dropdown">
                  {CONFIG_DROPDOWN_ITEMS.map(item => (
                    <button
                      key={item.id}
                      className="compta-config-dropdown-item"
                      onClick={() => handleConfigAction(item.id)}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {config.subtitle && (
        <p className="compta-page-subtitle">{config.subtitle}</p>
      )}

      {config.hasBanner && (
        <div className="compta-efacture-banner">
          <div className="compta-efacture-banner-content">
            <h3>Cap sur la facturation électronique</h3>
            <p>Dans le cadre de la réforme sur la facturation électronique, chaque entreprise doit déclarer une Plateforme Agréée (PA), seule habilitée à transmettre et recevoir des factures numériques conformes à la législation.</p>
          </div>
          <button className="compta-efacture-close" onClick={() => {}}>&times;</button>
        </div>
      )}

      {config.hasDropZone && (
        <div className="compta-dropzone">
          <div className="compta-dropzone-content">
            <Icon name="upload" size="lg" color="green" />
            <div>
              <strong>Déposez ici vos fichiers</strong>
              <p>Ou cliquez ici pour ouvrir l'explorateur</p>
            </div>
          </div>
        </div>
      )}

      <div className="compta-page-toolbar">
        {config.createLabel && (
          <button className="compta-btn-create" onClick={onOpenCreate}>
            + {config.createLabel}
          </button>
        )}

        {config.hasDateFilters && (
          <div className="compta-date-filters">
            <div className="compta-date-input">
              <label>Date de début de création</label>
              <input type="date" />
            </div>
            <div className="compta-date-input">
              <label>Date de fin de création</label>
              <input type="date" />
            </div>
            <div className="compta-date-input">
              <label>Facture d'origine</label>
              <select><option>Sélectionner...</option></select>
            </div>
          </div>
        )}

        <div className="compta-page-toolbar-right">
          <div className="compta-search-box">
            <Icon name="search" size="sm" />
            <input
              type="text"
              placeholder="Rechercher..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <button className="compta-btn-filter">
            <Icon name="filter" size="sm" /> Filtre
          </button>
        </div>
      </div>

      <div className="compta-table-wrapper">
        <table className="compta-table">
          <thead>
            <tr>
              {config.columns.map((col, i) => (
                <th key={i}>{col}</th>
              ))}
            </tr>
          </thead>
          <tbody>
          </tbody>
        </table>

        <div className="compta-empty-state">
          <div className="compta-empty-icon">
            <Icon name="search" size="lg" />
          </div>
          <h3>Aucun élément à afficher.</h3>
          <p>La recherche n'a donné aucun résultat. Réessayez.</p>
        </div>
      </div>

      <div className="compta-table-footer">
        Éléments : 0
      </div>
    </div>
  );
}

export default ComptaListPage;
