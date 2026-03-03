import React, { useState } from 'react';
import './Dashboard.css';

function Dashboard({ userName, companyName, onLogout }) {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [actionsOpen, setActionsOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const [activeMenu, setActiveMenu] = useState('tableau-de-bord');

  return (
    <div className="dashboard">
      {/* Top Bar */}
      <header className="topbar">
        <div className="topbar-left">
          <div className="topbar-logo">Sage</div>
          <div className="topbar-module">
            HR <span className="dropdown-arrow">&#9662;</span>
          </div>
        </div>
        <div className="topbar-right">
          <div className="topbar-actions-wrapper">
            <button
              className="topbar-actions-btn"
              onClick={() => { setActionsOpen(!actionsOpen); setUserMenuOpen(false); }}
            >
              + Actions rapides <span className="dropdown-arrow">&#9662;</span>
            </button>
            {actionsOpen && (
              <div className="dropdown-menu actions-dropdown">
                <button onClick={() => setActionsOpen(false)}>
                  <span className="menu-icon">&#128196;</span> Nouveau document
                </button>
                <button onClick={() => setActionsOpen(false)}>
                  <span className="menu-icon">&#128203;</span> Nouvelle tâche
                </button>
                <button onClick={() => setActionsOpen(false)}>
                  <span className="menu-icon">&#128100;</span> Nouvel employé
                </button>
                <button onClick={() => setActionsOpen(false)}>
                  <span className="menu-icon">&#128227;</span> Ajouter une annonce
                </button>
                <button onClick={() => setActionsOpen(false)}>
                  <span className="menu-icon">&#127891;</span> Nouvelle formation
                </button>
              </div>
            )}
          </div>
          <div className="topbar-user-wrapper">
            <button
              className="topbar-user-btn"
              onClick={() => { setUserMenuOpen(!userMenuOpen); setActionsOpen(false); }}
            >
              <span className="user-avatar">{userName ? userName.charAt(0) : 'C'}</span>
              {userName || 'Christelle MABIKA'} <span className="dropdown-arrow">&#9662;</span>
            </button>
            {userMenuOpen && (
              <div className="dropdown-menu user-dropdown">
                <button onClick={() => setUserMenuOpen(false)}>
                  <span className="menu-icon">&#128100;</span> Mon profil
                </button>
                <button onClick={() => setUserMenuOpen(false)}>
                  <span className="menu-icon">&#9881;</span> Paramètres
                </button>
                <button onClick={() => setUserMenuOpen(false)}>
                  <span className="menu-icon">&#128274;</span> Confidentialité
                </button>
                <button onClick={() => { setUserMenuOpen(false); onLogout(); }}>
                  <span className="menu-icon">&#128682;</span> Se déconnecter
                </button>
              </div>
            )}
          </div>
          <span className="topbar-company">{companyName || 'Cabinet AFECOM'}</span>
          <button className="topbar-aide-btn">Aide</button>
        </div>
      </header>

      {/* Main Layout */}
      <div className="dashboard-body">
        {/* Sidebar */}
        <aside className={`sidebar ${sidebarCollapsed ? 'collapsed' : ''}`}>
          <div className="sidebar-search">
            <input type="text" placeholder="Chercher des emplo..." />
            <span className="search-icon">&#128269;</span>
          </div>
          <button
            className="sidebar-toggle"
            onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
          >
            {sidebarCollapsed ? '&#9654;' : '&#9664;'}
          </button>
          <nav className="sidebar-nav">
            <button
              className={`nav-item ${activeMenu === 'tableau-de-bord' ? 'active' : ''}`}
              onClick={() => setActiveMenu('tableau-de-bord')}
            >
              <span className="nav-icon">&#9632;</span>
              {!sidebarCollapsed && <span>Tableau de bord</span>}
            </button>
            <button
              className={`nav-item ${activeMenu === 'annonces' ? 'active' : ''}`}
              onClick={() => setActiveMenu('annonces')}
            >
              <span className="nav-icon">&#128227;</span>
              {!sidebarCollapsed && <span>Annonces</span>}
            </button>
            <button
              className={`nav-item ${activeMenu === 'entreprise' ? 'active' : ''}`}
              onClick={() => setActiveMenu('entreprise')}
            >
              <span className="nav-icon">&#128101;</span>
              {!sidebarCollapsed && <span>Entreprise</span>}
            </button>
            <button
              className={`nav-item ${activeMenu === 'documents' ? 'active' : ''}`}
              onClick={() => setActiveMenu('documents')}
            >
              <span className="nav-icon">&#128193;</span>
              {!sidebarCollapsed && <span>Documents</span>}
            </button>
            <button
              className={`nav-item ${activeMenu === 'rapports' ? 'active' : ''}`}
              onClick={() => setActiveMenu('rapports')}
            >
              <span className="nav-icon">&#128200;</span>
              {!sidebarCollapsed && <span>Rapports</span>}
            </button>
          </nav>
          {!sidebarCollapsed && <div className="sidebar-bottom-logo">Sage</div>}
        </aside>

        {/* Main Content */}
        <main className="dashboard-main">
          <div className="main-header">
            <h1>Bienvenue, {userName ? userName.split(' ')[0] : 'Christelle'} &#128075;</h1>
            <button className="settings-btn">&#128295;</button>
          </div>

          <div className="main-content-grid">
            <div className="main-left">
              {/* Welcome Banner */}
              <div className="welcome-banner">
                <div className="welcome-text">
                  <h3>Bienvenue chez Sage HR !</h3>
                  <p>Commencez à explorer notre solution avec ces étapes faciles</p>
                </div>
                <button className="close-banner">&times;</button>
              </div>

              {/* Essayez-le */}
              <div className="section-card">
                <h4>Essayez-le</h4>
                <ul className="action-links">
                  <li><span className="link-icon edit">&#9999;</span> <a href="#logo">Ajoutez le logo de votre entreprise</a></li>
                  <li><span className="link-icon user">&#128100;</span> <a href="#info">Ajoutez plus d'informations à votre sujet</a></li>
                  <li><span className="link-icon pay">&#128176;</span> <a href="#paie">Affichez vos bulletins de paie</a></li>
                  <li><span className="link-icon mobile">&#128241;</span> <a href="#app">Télécharger l'application mobile Sage HR</a></li>
                </ul>
                <h4>En savoir plus</h4>
                <ul className="action-links">
                  <li><span className="link-icon help">&#10067;</span> <a href="#kb">Explorez notre base de connaissances</a></li>
                </ul>
              </div>

              {/* Bulletin de paie */}
              <div className="section-card paie-section">
                <div className="paie-header">
                  <div className="paie-title">
                    <span className="paie-icon">&#127909;</span>
                    <strong>Bulletin de paie</strong>
                  </div>
                  <div className="paie-actions">
                    <button className="btn-green">&#128065; Voir toutes bulletin de paie</button>
                    <button className="btn-outline">&#128197; Bulletin de paie historique</button>
                  </div>
                </div>
                <div className="paie-empty">
                  <strong>Vous n'avez pas encore de bulletin de paie</strong>
                  <p>Votre dernier bulletin de paie apparaîtra ici lorsque votre employeur le publiera.</p>
                </div>
              </div>

              {/* Mes tâches */}
              <div className="section-card">
                <div className="taches-header">
                  <span className="taches-icon">&#128204;</span>
                  <strong>Mes tâches</strong>
                </div>
                <div className="taches-empty">
                  Toutes complétées !
                </div>
              </div>
            </div>

            {/* Right Sidebar */}
            <div className="main-right">
              <div className="section-card anniversaires">
                <div className="anniversaires-header">
                  <span>&#127874;</span>
                  <strong>Anniversaires de travail</strong>
                  <button className="settings-small">&#9881;</button>
                </div>
                <p className="anniversaires-empty">Aucun anniversaire de travail à venir</p>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}

export default Dashboard;
