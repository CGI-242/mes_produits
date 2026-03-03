import React, { useState } from 'react';
import Icon from '../../dashboard/Icon';
import {
  SIDEBAR_TABS,
  DOSSIERS_MENU,
  FLUX_TYPES,
  SUB_PAGE_LABELS,
} from '../AutoEntryData';

function AutoEntrySidebar({
  activeTab,
  onChangeTab,
  activeMenu,
  activeFlux,
  activeSubPage,
  onNavigateMenu,
  onNavigateFlux,
  collapsed,
  onToggleCollapse,
}) {
  const [expandedMenus, setExpandedMenus] = useState({});

  const toggleSubmenu = (id) => {
    setExpandedMenus(prev => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <aside className={`ae-sidebar ${collapsed ? 'collapsed' : ''}`}>
      <div className="ae-sidebar-header">
        {!collapsed && <span className="ae-sidebar-title">Automatisation</span>}
      </div>

      <button className="ae-sidebar-toggle" onClick={onToggleCollapse}>
        {collapsed ? '\u25B6' : '\u25C0'}
      </button>

      {/* 3 onglets principaux */}
      {!collapsed && (
        <div className="ae-sidebar-tabs">
          {SIDEBAR_TABS.map(tab => (
            <button
              key={tab.id}
              className={`ae-sidebar-tab ${activeTab === tab.id ? 'active' : ''}`}
              onClick={() => onChangeTab(tab.id)}
            >
              <Icon name={tab.icon} size="sm" />
              <span>{tab.label}</span>
            </button>
          ))}
        </div>
      )}

      {/* Navigation Dossiers */}
      {activeTab === 'dossiers' && (
        <nav className="ae-sidebar-nav">
          {DOSSIERS_MENU.map(item => (
            <div key={item.id}>
              <button
                className={`ae-nav-item ${activeMenu === item.id ? 'active' : ''}`}
                onClick={() => {
                  if (item.hasSubmenu) {
                    toggleSubmenu(item.id);
                    const flux = FLUX_TYPES[item.id];
                    if (flux) {
                      onNavigateFlux(item.id, flux.subPages[0]);
                    }
                  } else {
                    onNavigateMenu(item.id);
                  }
                }}
              >
                <span className="ae-nav-icon">
                  <Icon name={item.icon} />
                </span>
                {!collapsed && (
                  <>
                    <span className="ae-nav-label">{item.label}</span>
                    {item.hasSubmenu && (
                      <span className="ae-nav-arrow">
                        <Icon name={expandedMenus[item.id] ? 'chevron-up' : 'chevron-down'} size="sm" />
                      </span>
                    )}
                  </>
                )}
              </button>

              {/* Sous-menu flux */}
              {item.hasSubmenu && expandedMenus[item.id] && !collapsed && FLUX_TYPES[item.id] && (
                <div className="ae-submenu">
                  {FLUX_TYPES[item.id].subPages.map(sp => (
                    <button
                      key={sp}
                      className={`ae-submenu-item ${activeFlux === item.id && activeSubPage === sp ? 'active' : ''}`}
                      onClick={() => onNavigateFlux(item.id, sp)}
                    >
                      {SUB_PAGE_LABELS[sp] || sp}
                    </button>
                  ))}
                </div>
              )}
            </div>
          ))}
        </nav>
      )}

      {!collapsed && (
        <div className="ae-sidebar-bottom">
          <span className="logo-m">m</span>otua +
        </div>
      )}
    </aside>
  );
}

export default AutoEntrySidebar;
