import React, { useState } from 'react';
import Icon from '../../dashboard/Icon';

const MENU_ITEMS = [
  { id: 'tableau-de-bord', label: 'Tableau de bord', icon: 'list' },
  { id: 'ventes', label: 'Ventes', icon: 'document', hasArrow: true },
  { id: 'factures-achat', label: "Factures d'achat", icon: 'folder' },
  { id: 'tiers', label: 'Tiers', icon: 'people', hasArrow: true },
  { id: 'articles', label: 'Articles', icon: 'gift', hasArrow: true },
  { id: 'banques-caisses', label: 'Banques / Caisses', icon: 'money' },
  { id: 'comptabilite', label: 'Comptabilité', icon: 'folder', hasArrow: true },
  { id: 'declaration-tva', label: 'Déclaration de TVA', icon: 'document' },
  { id: 'etats', label: 'États', icon: 'export' },
  { id: 'configuration', label: 'Configuration', icon: 'gear' },
];

function ComptaSidebar({ activeMenu, onMenuChange, collapsed, onToggleCollapse }) {
  const [expandedMenus, setExpandedMenus] = useState({});

  const toggleSubMenu = (id) => {
    setExpandedMenus(prev => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <aside className={`compta-sidebar ${collapsed ? 'collapsed' : ''}`}>
      <div className="compta-sidebar-header">
        {!collapsed && <span className="compta-sidebar-title">Comptabilité</span>}
      </div>

      <button
        className="compta-sidebar-toggle"
        onClick={onToggleCollapse}
      >
        {collapsed ? '\u25B6' : '\u25C0'}
      </button>

      <nav className="compta-sidebar-nav">
        {MENU_ITEMS.map(item => (
          <div key={item.id}>
            <button
              className={`compta-nav-item ${activeMenu === item.id ? 'active' : ''}`}
              onClick={() => {
                onMenuChange(item.id);
                if (item.hasArrow) toggleSubMenu(item.id);
              }}
            >
              <span className="compta-nav-icon">
                <Icon name={item.icon} />
              </span>
              {!collapsed && (
                <>
                  <span className="compta-nav-label">{item.label}</span>
                  {item.hasArrow && (
                    <span className="compta-nav-arrow">
                      <Icon name={expandedMenus[item.id] ? 'chevron-up' : 'chevron-down'} size="sm" />
                    </span>
                  )}
                </>
              )}
            </button>
          </div>
        ))}
      </nav>

      {!collapsed && (
        <div className="compta-sidebar-bottom">
          <span className="logo-m">m</span>otua +
        </div>
      )}
    </aside>
  );
}

export default ComptaSidebar;
