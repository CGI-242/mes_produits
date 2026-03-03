import React, { useState } from 'react';
import Icon from '../../dashboard/Icon';
import PaieMainDashboard from './PaieMainDashboard';
import ActualitesConventionnelles from './ActualitesConventionnelles';
import SalariesListPage from './SalariesListPage';
import SalariesATraiter from './SalariesATraiter';
import ConsultationBulletins from './ConsultationBulletins';
import DocumentsSalarie from './DocumentsSalarie';
import ModificationMultiSalaries from './ModificationMultiSalaries';
import DecompteEffectifs from './DecompteEffectifs';
import AnonymisationDonnees from './AnonymisationDonnees';
import CongesAbsences from './CongesAbsences';
import CongesAbsencesMulti from './CongesAbsencesMulti';
import ArretsTravail from './ArretsTravail';
import SalarieWizard from './SalarieWizard';

const PAIE_NAV_ITEMS = [
  { id: 'tableau-de-bord', label: 'Tableau de bord', icon: 'dashboard' },
  { id: 'actualites', label: 'Actualit\u00e9s CCN', icon: 'info' },
  { id: 'salaries', label: 'Salari\u00e9s', icon: 'people', children: [
    { id: 'salaries-liste', label: 'Liste des salari\u00e9s' },
    { id: 'salaries-a-traiter', label: 'Salari\u00e9s \u00e0 traiter' },
    { id: 'consultation-bulletins', label: 'Consultation bulletins' },
    { id: 'documents-salarie', label: 'Documents' },
    { id: 'modification-multi', label: 'Modification multi-salari\u00e9s' },
    { id: 'decompte-effectifs', label: 'D\u00e9compte des effectifs' },
    { id: 'anonymisation', label: 'Anonymisation' },
  ]},
  { id: 'absences', label: 'Absences', icon: 'calendar', children: [
    { id: 'conges-absences', label: 'Cong\u00e9s et absences' },
    { id: 'conges-multi', label: 'Cong\u00e9s et absences multi-salari\u00e9s' },
    { id: 'arrets-travail', label: 'Liste des arr\u00eats de travail' },
    { id: 'param-arret-travail', label: 'Param\u00e9trages arr\u00eat de travail' },
  ]},
  { id: 'bulletins', label: 'Bulletins', icon: 'document' },
  { id: 'dsn', label: 'DSN', icon: 'send' },
  { id: 'modules', label: 'Modules', icon: 'grid' },
  { id: 'etats-declarations', label: '\u00c9tats et d\u00e9clarations', icon: 'document' },
  { id: 'etats-controle', label: '\u00c9tats de contr\u00f4le', icon: 'check' },
  { id: 'comptabilite', label: 'Comptabilit\u00e9', icon: 'euro' },
  { id: 'dossier', label: 'Dossier', icon: 'folder' },
];

function PaieApp({ salaries, etablissements, pays, periodeLabel, onSalarieAdded }) {
  const [activePaiePage, setActivePaiePage] = useState('tableau-de-bord');
  const [expandedNavGroups, setExpandedNavGroups] = useState(['salaries']);
  const [showSalarieWizard, setShowSalarieWizard] = useState(false);

  // Helper: render the active page content in app mode
  const renderAppPage = () => {
    switch (activePaiePage) {
      case 'tableau-de-bord':
        return <PaieMainDashboard salaries={salaries} etablissements={etablissements} />;
      case 'actualites':
        return <ActualitesConventionnelles />;
      case 'salaries-liste':
        return <SalariesListPage salaries={salaries.map(s => ({ ...s, nom: s.identite?.nom || '', prenom: s.identite?.prenom || '', etablissement_nom: etablissements.find(e => String(e.id) === String(s.emploi?.etablissement))?.raison_sociale || '' }))} onAddSalarie={() => setShowSalarieWizard(true)} />;
      case 'salaries-a-traiter':
        return <SalariesATraiter salaries={[]} />;
      case 'consultation-bulletins':
        return <ConsultationBulletins salaries={salaries} />;
      case 'documents-salarie':
        return <DocumentsSalarie salaries={salaries} />;
      case 'modification-multi':
        return <ModificationMultiSalaries salaries={salaries} />;
      case 'decompte-effectifs':
        return <DecompteEffectifs salaries={salaries} />;
      case 'anonymisation':
        return <AnonymisationDonnees salaries={salaries} />;
      case 'conges-absences':
        return <CongesAbsences salaries={salaries} />;
      case 'conges-multi':
        return <CongesAbsencesMulti salaries={salaries} />;
      case 'arrets-travail':
        return <ArretsTravail salaries={salaries} />;
      case 'param-arret-travail':
        return <div style={{ padding: 24 }}><h2 style={{ fontSize: 18, fontWeight: 600 }}>Param\u00e9trages arr\u00eat de travail</h2><p style={{ color: '#999', fontSize: 13, marginTop: 12 }}>Configuration en cours...</p></div>;
      default:
        return (
          <div className="paie-placeholder">
            <h3>{PAIE_NAV_ITEMS.find(n => n.id === activePaiePage)?.label || activePaiePage}</h3>
            <p>Cette page sera disponible prochainement.</p>
          </div>
        );
    }
  };

  return (
    <>
      <div className="paie-app-layout">
        {/* Sidebar navigation */}
        <aside className="paie-app-sidebar">
          <nav className="paie-app-nav">
            {PAIE_NAV_ITEMS.map(item => {
              const hasChildren = item.children && item.children.length > 0;
              const isExpanded = expandedNavGroups.includes(item.id);
              const isActive = activePaiePage === item.id;
              const isChildActive = hasChildren && item.children.some(c => c.id === activePaiePage);

              return (
                <div key={item.id} className="paie-nav-group">
                  <button
                    className={`paie-nav-item ${isActive || isChildActive ? 'active' : ''}`}
                    onClick={() => {
                      if (hasChildren) {
                        setExpandedNavGroups(prev =>
                          prev.includes(item.id) ? prev.filter(g => g !== item.id) : [...prev, item.id]
                        );
                      } else {
                        setActivePaiePage(item.id);
                      }
                    }}
                  >
                    <Icon name={item.icon} size="sm" />
                    <span>{item.label}</span>
                    {hasChildren && (
                      <Icon name={isExpanded ? 'chevron-up' : 'chevron-down'} size="sm" style={{ marginLeft: 'auto' }} />
                    )}
                  </button>
                  {hasChildren && isExpanded && (
                    <div className="paie-nav-children">
                      {item.children.map(child => (
                        <button
                          key={child.id}
                          className={`paie-nav-child ${activePaiePage === child.id ? 'active' : ''}`}
                          onClick={() => setActivePaiePage(child.id)}
                        >
                          {child.label}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </nav>
        </aside>

        {/* Contenu principal app */}
        <div className="paie-app-content">
          {renderAppPage()}
        </div>
      </div>

      {showSalarieWizard && (
        <SalarieWizard
          onClose={() => setShowSalarieWizard(false)}
          onSave={(data) => {
            onSalarieAdded(data);
            setShowSalarieWizard(false);
          }}
          pays={pays}
          etablissements={etablissements}
        />
      )}
    </>
  );
}

export default PaieApp;
