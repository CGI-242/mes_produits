import React, { useState } from 'react';
import './AutoEntry.css';
import AutoEntrySidebar from './components/AutoEntrySidebar';
import DossiersHome from './components/dossiers/DossiersHome';
import FluxPage from './components/dossiers/flux/FluxPage';
import NotesDesFraisPage from './components/dossiers/notesfrais/NotesDesFraisPage';
import GestionFichiersPage from './components/dossiers/fichiers/GestionFichiersPage';
import ParametresEntreprise from './components/dossiers/parametres/ParametresEntreprise';
import UtilisateursListe from './components/utilisateurs/UtilisateursListe';
import ActivitesPage from './components/activites/ActivitesPage';
import UploadPanel from './components/upload/UploadPanel';
import Toast from '../components/Toast';

function AutoEntry({ cabinetId, userName, companyName }) {
  const [activeTab, setActiveTab] = useState('dossiers');
  const [activeMenu, setActiveMenu] = useState('dashboard');
  const [activeFlux, setActiveFlux] = useState(null);
  const [activeSubPage, setActiveSubPage] = useState(null);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  // Upload panel
  const [showUpload, setShowUpload] = useState(false);

  // Toast
  const [toast, setToast] = useState(null);

  const showToast = (message, type = 'success') => {
    setToast({ message, type });
  };

  const handleNavigateFlux = (fluxId, subPage) => {
    setActiveTab('dossiers');
    setActiveMenu(fluxId);
    setActiveFlux(fluxId);
    setActiveSubPage(subPage || 'boite_reception');
  };

  const handleNavigateMenu = (menuId) => {
    setActiveMenu(menuId);
    setActiveFlux(null);
    setActiveSubPage(null);
  };

  const renderContent = () => {
    // Onglet Utilisateurs
    if (activeTab === 'utilisateurs') {
      return (
        <UtilisateursListe
          onToast={showToast}
        />
      );
    }

    // Onglet Activités
    if (activeTab === 'activites') {
      return <ActivitesPage />;
    }

    // Onglet Dossiers
    if (activeMenu === 'dashboard') {
      return (
        <DossiersHome
          userName={userName}
          onNavigateFlux={handleNavigateFlux}
          onOpenUpload={() => setShowUpload(true)}
        />
      );
    }

    if (activeMenu === 'parametres') {
      return (
        <ParametresEntreprise
          companyName={companyName}
          onToast={showToast}
        />
      );
    }

    if (activeMenu === 'notes_frais') {
      return (
        <NotesDesFraisPage
          activeSubPage={activeSubPage}
          onChangeSubPage={setActiveSubPage}
          onToast={showToast}
        />
      );
    }

    if (activeMenu === 'gestion_fichiers') {
      return (
        <GestionFichiersPage
          activeSubPage={activeSubPage}
          onChangeSubPage={setActiveSubPage}
        />
      );
    }

    // Pages de flux (achats, relevés, événements, relevés bancaires)
    if (activeFlux) {
      return (
        <FluxPage
          fluxId={activeFlux}
          activeSubPage={activeSubPage}
          onChangeSubPage={setActiveSubPage}
          onOpenUpload={() => setShowUpload(true)}
          onToast={showToast}
        />
      );
    }

    return (
      <DossiersHome
        userName={userName}
        onNavigateFlux={handleNavigateFlux}
        onOpenUpload={() => setShowUpload(true)}
      />
    );
  };

  return (
    <div className="ae-layout">
      <AutoEntrySidebar
        activeTab={activeTab}
        onChangeTab={(tab) => {
          setActiveTab(tab);
          if (tab === 'dossiers') {
            setActiveMenu('dashboard');
            setActiveFlux(null);
            setActiveSubPage(null);
          }
        }}
        activeMenu={activeMenu}
        activeFlux={activeFlux}
        activeSubPage={activeSubPage}
        onNavigateMenu={handleNavigateMenu}
        onNavigateFlux={handleNavigateFlux}
        collapsed={sidebarCollapsed}
        onToggleCollapse={() => setSidebarCollapsed(!sidebarCollapsed)}
      />

      <div className="ae-content">
        {renderContent()}
      </div>

      {/* Upload Panel */}
      <UploadPanel
        open={showUpload}
        onClose={() => setShowUpload(false)}
        onUploadComplete={(files) => {
          showToast(`${files.length} fichier(s) téléchargé(s) avec succès`);
          setShowUpload(false);
        }}
      />

      {/* Toast */}
      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}
    </div>
  );
}

export default AutoEntry;
