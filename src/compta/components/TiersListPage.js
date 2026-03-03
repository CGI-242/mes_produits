import React, { useState } from 'react';
import Icon from '../../dashboard/Icon';

const TIERS_CONFIGS = {
  clients: {
    title: 'Clients',
    addLabel: 'Ajouter',
    actionsItems: [{ id: 'import-tiers', label: 'Importation des tiers' }],
  },
  fournisseurs: {
    title: 'Fournisseurs',
    addLabel: 'Ajouter',
    actionsItems: [{ id: 'import-tiers', label: 'Importation des tiers' }],
  },
  salaries: {
    title: 'Salariés',
    addLabel: 'Ajouter',
    actionsItems: [],
  },
};

function TiersListPage({ pageId, items = [], onAdd, onSelectItem, onAction }) {
  const config = TIERS_CONFIGS[pageId] || TIERS_CONFIGS.clients;
  const [searchTerm, setSearchTerm] = useState('');
  const [showActions, setShowActions] = useState(false);
  const [selectedId, setSelectedId] = useState(null);

  const filteredItems = items.filter(item => {
    if (!searchTerm) return true;
    const term = searchTerm.toLowerCase();
    return (item.name || '').toLowerCase().includes(term) ||
           (item.code || '').toLowerCase().includes(term);
  });

  const handleSelect = (item) => {
    setSelectedId(item.id);
    if (onSelectItem) onSelectItem(item);
  };

  return (
    <div className="tiers-split-layout">
      {/* Panneau gauche */}
      <div className="tiers-list-panel">
        <div className="tiers-list-header">
          <h1 className="tiers-list-title">
            {config.title}
            <Icon name="chevron-down" size="sm" color="green" />
          </h1>
          <div className="tiers-list-actions-row">
            <button className="compta-btn-create" onClick={onAdd}>
              + {config.addLabel}
            </button>
            {config.actionsItems.length > 0 && (
              <div className="tiers-actions-wrapper">
                <button
                  className="compta-btn-outline-primary"
                  onClick={() => setShowActions(!showActions)}
                >
                  <Icon name="more-vertical" size="sm" /> Actions
                </button>
                {showActions && (
                  <div className="tiers-actions-dropdown">
                    {config.actionsItems.map(a => (
                      <button
                        key={a.id}
                        className="tiers-actions-dropdown-item"
                        onClick={() => {
                          setShowActions(false);
                          if (onAction) onAction(a.id);
                        }}
                      >
                        {a.label}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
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
          {filteredItems.length === 0 ? (
            <div className="tiers-empty-list">
              <div className="tiers-empty-illustration">
                <div className="tiers-empty-circle">
                  <div className="tiers-empty-figure" />
                </div>
              </div>
              <p className="tiers-empty-text">AUCUN ÉLÉMENT</p>
            </div>
          ) : (
            filteredItems.map(item => (
              <button
                key={item.id}
                className={`tiers-list-item ${selectedId === item.id ? 'active' : ''}`}
                onClick={() => handleSelect(item)}
              >
                <strong>{item.name}</strong>
                {item.code && <span>{item.code}</span>}
              </button>
            ))
          )}
        </div>

        <div className="tiers-list-footer">
          {filteredItems.length === 0 ? 'Éléments : 0' : `${filteredItems.length} éléments`}
        </div>
      </div>

      {/* Panneau droit - placeholder */}
      <div className="tiers-detail-panel">
        <div className="tiers-detail-placeholder">
          <div className="tiers-placeholder-circle">
            <div className="tiers-placeholder-inner" />
          </div>
          <p>SÉLECTIONNER UN ÉLÉMENT DANS LA LISTE</p>
        </div>
      </div>
    </div>
  );
}

export default TiersListPage;
