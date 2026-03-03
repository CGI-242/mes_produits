import React, { useState } from 'react';
import './ParametresPage.css';
import SettingsGeneral from './parametres/SettingsGeneral';
import SettingsAnnonces from './parametres/SettingsAnnonces';
import SettingsAutorisations from './parametres/SettingsAutorisations';
import SettingsDonneesEmployes from './parametres/SettingsDonneesEmployes';
import SettingsMateriel from './parametres/SettingsMateriel';
import SettingsAccueil from './parametres/SettingsAccueil';
import SettingsProcessusDepart from './parametres/SettingsProcessusDepart';
import SettingsIntegrations from './parametres/SettingsIntegrations';
import SettingsSecurite from './parametres/SettingsSecurite';
import SettingsFluxTravail from './parametres/SettingsFluxTravail';

const SECTIONS = [
  {
    id: 'general',
    label: 'Général',
    icon: 'cicon-gear',
    subItems: null,
  },
  {
    id: 'annonces',
    label: 'Annonces',
    icon: 'cicon-megaphone',
    subItems: [
      { id: 'general', label: 'Général' },
      { id: 'sujets', label: 'Sujets' },
    ],
  },
  {
    id: 'autorisations',
    label: 'Autorisations',
    icon: 'cicon-lock',
    subItems: [
      { id: 'global', label: 'Global' },
      { id: 'roles', label: 'Rôles' },
      { id: 'autorisations', label: 'Autorisations' },
      { id: 'admin', label: 'Admin' },
      { id: 'employes', label: 'Employés' },
    ],
  },
  {
    id: 'donnees-employes',
    label: 'Données sur les employés',
    icon: 'cicon-person',
    subItems: [
      { id: 'equipes', label: 'Équipes' },
      { id: 'formation', label: 'Formation' },
      { id: 'evenements-formation', label: 'Événements de formation' },
      { id: 'organigramme', label: 'Organigramme' },
      { id: 'postes', label: 'Postes' },
      { id: 'categories-emploi', label: "Catégories d'emploi" },
      { id: 'emplacements', label: 'Emplacements' },
      { id: 'documents', label: 'Documents' },
      { id: 'documents-tracables', label: 'Documents traçables' },
      { id: 'modeles-document', label: 'Modèles de document' },
      { id: 'champs-personnalises', label: 'Champs personnalisés' },
      { id: 'diversite', label: 'Informations sur la diversité' },
      { id: 'motifs-departs', label: 'Motifs de départs' },
      { id: 'situations-emploi', label: "Situations d'emploi et régimes de travail" },
      { id: 'langues', label: 'Langues' },
      { id: 'remuneration', label: 'Rémunération' },
      { id: 'edition-masse', label: 'Édition de masse' },
    ],
  },
  {
    id: 'materiel',
    label: 'Matériel',
    icon: 'cicon-laptop',
    subItems: [
      { id: 'inventaire', label: 'Inventaire' },
      { id: 'categories', label: 'Catégories' },
      { id: 'champs-personnalises', label: 'Champs personnalisés' },
    ],
  },
  {
    id: 'accueil',
    label: 'Accueil et intégration',
    icon: 'cicon-task',
    subItems: [
      { id: 'taches', label: 'Tâches' },
      { id: 'categories', label: 'Catégories' },
      { id: 'flux-travail', label: 'Flux de travail' },
      { id: 'automatisations', label: 'Automatisations' },
    ],
  },
  {
    id: 'processus-depart',
    label: 'Processus de départ',
    icon: 'cicon-folder',
    subItems: [
      { id: 'taches', label: 'Tâches' },
      { id: 'categories', label: 'Catégories' },
      { id: 'flux-travail', label: 'Flux de travail' },
    ],
  },
  {
    id: 'integrations',
    label: 'Intégrations',
    icon: 'cicon-gear',
    subItems: [
      { id: 'api', label: 'API' },
    ],
  },
  {
    id: 'securite',
    label: 'Sécurité',
    icon: 'cicon-lock',
    subItems: [
      { id: 'general', label: 'Général' },
      { id: 'comptes-sage', label: 'Comptes Sage et authentification à deux facteurs' },
    ],
  },
  {
    id: 'flux-travail',
    label: 'Flux de travail',
    icon: 'cicon-list',
    subItems: null,
  },
];

function ParametresPage({ employes }) {
  const [activeSection, setActiveSection] = useState('general');
  const [activeSubSection, setActiveSubSection] = useState(null);
  const [expandedSections, setExpandedSections] = useState({ general: true });

  const handleSectionClick = (section) => {
    if (section.subItems) {
      setExpandedSections(prev => ({ ...prev, [section.id]: !prev[section.id] }));
      if (activeSection !== section.id) {
        setActiveSection(section.id);
        setActiveSubSection(section.subItems[0].id);
        setExpandedSections(prev => ({ ...prev, [section.id]: true }));
      }
    } else {
      setActiveSection(section.id);
      setActiveSubSection(null);
      setExpandedSections({});
    }
  };

  const handleSubItemClick = (sectionId, subItemId) => {
    setActiveSection(sectionId);
    setActiveSubSection(subItemId);
  };

  const renderContent = () => {
    switch (activeSection) {
      case 'general':
        return <SettingsGeneral />;
      case 'annonces':
        return <SettingsAnnonces subSection={activeSubSection || 'general'} />;
      case 'autorisations':
        return <SettingsAutorisations subSection={activeSubSection || 'global'} employes={employes} />;
      case 'donnees-employes':
        return <SettingsDonneesEmployes subSection={activeSubSection || 'equipes'} employes={employes} />;
      case 'materiel':
        return <SettingsMateriel subSection={activeSubSection || 'inventaire'} />;
      case 'accueil':
        return <SettingsAccueil subSection={activeSubSection || 'taches'} />;
      case 'processus-depart':
        return <SettingsProcessusDepart subSection={activeSubSection || 'taches'} />;
      case 'integrations':
        return <SettingsIntegrations subSection={activeSubSection || 'api'} />;
      case 'securite':
        return <SettingsSecurite subSection={activeSubSection || 'general'} />;
      case 'flux-travail':
        return <SettingsFluxTravail />;
      default:
        return <SettingsGeneral />;
    }
  };

  return (
    <div className="parametres-page">
      <nav className="settings-sidebar">
        {SECTIONS.map(section => (
          <div className="settings-nav-section" key={section.id}>
            <button
              className={`settings-nav-header ${activeSection === section.id ? 'active' : ''}`}
              onClick={() => handleSectionClick(section)}
            >
              <span className={`nav-header-icon cicon ${section.icon}`}></span>
              <span className="nav-header-label">{section.label}</span>
              {section.subItems && (
                <span className={`nav-header-arrow ${expandedSections[section.id] ? 'open' : ''}`}>&#9660;</span>
              )}
            </button>
            {section.subItems && expandedSections[section.id] && (
              <div className="settings-subnav">
                {section.subItems.map(sub => (
                  <button
                    key={sub.id}
                    className={`settings-subnav-item ${activeSection === section.id && activeSubSection === sub.id ? 'active' : ''}`}
                    onClick={() => handleSubItemClick(section.id, sub.id)}
                  >
                    {sub.label}
                  </button>
                ))}
              </div>
            )}
          </div>
        ))}
      </nav>

      <div className="settings-content">
        {renderContent()}
      </div>
    </div>
  );
}

export default ParametresPage;
