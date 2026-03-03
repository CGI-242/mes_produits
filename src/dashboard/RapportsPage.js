import React, { useState } from 'react';
import './RapportsPage.css';
import RapportVueEnsemble from './rapports/RapportVueEnsemble';
import RapportEffectif from './rapports/RapportEffectif';
import RapportMouvements from './rapports/RapportMouvements';
import RapportRotation from './rapports/RapportRotation';
import RapportRemunerationPage from './rapports/RapportRemunerationPage';
import RapportGenre from './rapports/RapportGenre';
import RapportAge from './rapports/RapportAge';
import RapportAnciennete from './rapports/RapportAnciennete';
import DonneesMateriel from './rapports/DonneesMateriel';
import DonneesTaches from './rapports/DonneesTaches';
import DonneesNotes from './rapports/DonneesNotes';
import DonneesFormation from './rapports/DonneesFormation';
import DonneesEvenements from './rapports/DonneesEvenements';
import DonneesDocuments from './rapports/DonneesDocuments';
import DonneesRapportDocuments from './rapports/DonneesRapportDocuments';
import DonneesProcessusDepart from './rapports/DonneesProcessusDepart';
import DonneesContactsUrgence from './rapports/DonneesContactsUrgence';
import DonneesAnciensEmployes from './rapports/DonneesAnciensEmployes';
import DonneesRapportsPerso from './rapports/DonneesRapportsPerso';
import AccueilVueEnsemble from './rapports/AccueilVueEnsemble';
import AccueilTaches from './rapports/AccueilTaches';
import JournauxAcces from './rapports/JournauxAcces';

// Sous-menu items pour "Tableau de bord RH"
const tbdrhItems = [
  { id: 'vue-ensemble', label: 'Vue d\u2019ensemble' },
  { id: 'effectif', label: 'Effectif' },
  { id: 'mouvements', label: 'Mouvements des effectifs' },
  { id: 'rotation', label: 'Rotation des effectifs' },
  { id: 'remuneration-rapport', label: 'R\u00e9mun\u00e9ration' },
  { id: 'genre', label: 'Genre' },
  { id: 'age', label: '\u00c2ge' },
  { id: 'anciennete', label: 'Anciennet\u00e9' },
];

// Sous-menu items pour "Données sur les employés"
const donneesItems = [
  { id: 'don-materiel', label: 'Mat\u00e9riel' },
  { id: 'don-taches', label: 'T\u00e2ches' },
  { id: 'don-notes', label: 'Notes' },
  { id: 'don-formation', label: 'Formation' },
  { id: 'don-evenements', label: '\u00c9v\u00e8nements de formation' },
  { id: 'don-apercu-docs', label: 'Aper\u00e7u des documents' },
  { id: 'don-rapport-docs', label: 'Rapport sur les documents' },
  { id: 'don-processus-depart', label: 'Processus de d\u00e9part' },
  { id: 'don-contacts-urgence', label: 'Contacts d\u2019urgence' },
  { id: 'don-anciens', label: 'Anciens employ\u00e9s' },
  { id: 'don-rapports-perso', label: 'Rapports personnalis\u00e9s' },
];

// Sous-menu items pour "Accueil et intégration"
const accueilItems = [
  { id: 'acc-vue-ensemble', label: 'Vue d\u2019ensemble' },
  { id: 'acc-taches', label: 'T\u00e2ches' },
];

function RapportsPage({ employes, userName, documentsSignes }) {
  const [sousMenu, setSousMenu] = useState('vue-ensemble');
  const [tbdrhOuvert, setTbdrhOuvert] = useState(true);
  const [donneesOuvert, setDonneesOuvert] = useState(false);
  const [accueilOuvert, setAccueilOuvert] = useState(false);

  // Déterminer la section active
  const isTbdrh = tbdrhItems.some(i => i.id === sousMenu);
  const isDonnees = donneesItems.some(i => i.id === sousMenu);
  const isAccueil = accueilItems.some(i => i.id === sousMenu);

  const handleSelectTbdrh = (id) => {
    setSousMenu(id);
    setTbdrhOuvert(true);
    setDonneesOuvert(false);
    setAccueilOuvert(false);
  };

  const handleSelectDonnees = (id) => {
    setSousMenu(id);
    setTbdrhOuvert(false);
    setDonneesOuvert(true);
    setAccueilOuvert(false);
  };

  const handleSelectAccueil = (id) => {
    setSousMenu(id);
    setTbdrhOuvert(false);
    setDonneesOuvert(false);
    setAccueilOuvert(true);
  };

  const handleSelectJournaux = () => {
    setSousMenu('journaux');
    setTbdrhOuvert(false);
    setDonneesOuvert(false);
    setAccueilOuvert(false);
  };

  return (
    <div className="rapports-page">
      {/* Sous-sidebar */}
      <aside className="rapports-sidebar">
        {/* Section Tableau de bord RH */}
        <button className="rapports-sidebar-header" onClick={() => { setTbdrhOuvert(!tbdrhOuvert); if (!tbdrhOuvert) handleSelectTbdrh('vue-ensemble'); }}>
          <span className="rapports-sidebar-icone">&#128203;</span>
          <span>Tableau de bord RH</span>
          <span className="rapports-sidebar-chevron">{tbdrhOuvert ? '\u25BC' : '\u25B6'}</span>
        </button>

        {tbdrhOuvert && (
          <nav className="rapports-sidebar-nav">
            {tbdrhItems.map(item => (
              <button
                key={item.id}
                className={`rapports-nav-item ${sousMenu === item.id ? 'rapports-nav-active' : ''}`}
                onClick={() => handleSelectTbdrh(item.id)}
              >
                {item.label}
                {sousMenu === item.id && <span className="rapports-nav-fleche-droite">&#8250;</span>}
              </button>
            ))}
          </nav>
        )}

        {/* Section Données sur les employés */}
        <div className="rapports-sidebar-section">
          <button
            className={`rapports-section-toggle ${isDonnees ? 'rapports-section-toggle-actif' : ''}`}
            onClick={() => { setDonneesOuvert(!donneesOuvert); if (!donneesOuvert && !isDonnees) handleSelectDonnees('don-materiel'); }}
          >
            <span className="rapports-section-icone">&#128100;</span>
            <span>Donn&eacute;es sur les employ&eacute;s</span>
            <span className="rapports-sidebar-chevron">{donneesOuvert ? '\u25BC' : '\u25B6'}</span>
          </button>
          {donneesOuvert && (
            <nav className="rapports-sidebar-nav rapports-sidebar-nav-sous">
              {donneesItems.map(item => (
                <button
                  key={item.id}
                  className={`rapports-nav-item ${sousMenu === item.id ? 'rapports-nav-active' : ''}`}
                  onClick={() => handleSelectDonnees(item.id)}
                >
                  {item.label}
                  {sousMenu === item.id && <span className="rapports-nav-fleche-droite">&#8250;</span>}
                </button>
              ))}
            </nav>
          )}
        </div>

        {/* Section Accueil et intégration */}
        <div className="rapports-sidebar-section">
          <button
            className={`rapports-section-toggle ${isAccueil ? 'rapports-section-toggle-actif' : ''}`}
            onClick={() => { setAccueilOuvert(!accueilOuvert); if (!accueilOuvert && !isAccueil) handleSelectAccueil('acc-vue-ensemble'); }}
          >
            <span className="rapports-section-icone">&#10133;</span>
            <span>Accueil et int&eacute;gration</span>
            <span className="rapports-sidebar-chevron">{accueilOuvert ? '\u25BC' : '\u25B6'}</span>
          </button>
          {accueilOuvert && (
            <nav className="rapports-sidebar-nav rapports-sidebar-nav-sous">
              {accueilItems.map(item => (
                <button
                  key={item.id}
                  className={`rapports-nav-item ${sousMenu === item.id ? 'rapports-nav-active' : ''}`}
                  onClick={() => handleSelectAccueil(item.id)}
                >
                  {item.label}
                  {sousMenu === item.id && <span className="rapports-nav-fleche-droite">&#8250;</span>}
                </button>
              ))}
            </nav>
          )}
        </div>

        {/* Journaux d'accès */}
        <div className="rapports-sidebar-section">
          <button
            className={`rapports-section-toggle ${sousMenu === 'journaux' ? 'rapports-section-toggle-actif' : ''}`}
            onClick={handleSelectJournaux}
          >
            <span className="rapports-section-icone">&#128221;</span>
            <span>Journaux d'acc&egrave;s</span>
            {sousMenu === 'journaux' && <span className="rapports-nav-fleche-droite">&#8250;</span>}
          </button>
        </div>
      </aside>

      {/* Contenu principal */}
      <div className="rapports-contenu-principal">
        {/* Tableau de bord RH */}
        {sousMenu === 'vue-ensemble' && <RapportVueEnsemble employes={employes} />}
        {sousMenu === 'effectif' && <RapportEffectif employes={employes} />}
        {sousMenu === 'mouvements' && <RapportMouvements employes={employes} />}
        {sousMenu === 'rotation' && <RapportRotation />}
        {sousMenu === 'remuneration-rapport' && <RapportRemunerationPage />}
        {sousMenu === 'genre' && <RapportGenre employes={employes} />}
        {sousMenu === 'age' && <RapportAge employes={employes} />}
        {sousMenu === 'anciennete' && <RapportAnciennete employes={employes} />}

        {/* Données sur les employés */}
        {sousMenu === 'don-materiel' && <DonneesMateriel />}
        {sousMenu === 'don-taches' && <DonneesTaches />}
        {sousMenu === 'don-notes' && <DonneesNotes />}
        {sousMenu === 'don-formation' && <DonneesFormation />}
        {sousMenu === 'don-evenements' && <DonneesEvenements />}
        {sousMenu === 'don-apercu-docs' && <DonneesDocuments documentsSignes={documentsSignes} />}
        {sousMenu === 'don-rapport-docs' && <DonneesRapportDocuments />}
        {sousMenu === 'don-processus-depart' && <DonneesProcessusDepart />}
        {sousMenu === 'don-contacts-urgence' && <DonneesContactsUrgence />}
        {sousMenu === 'don-anciens' && <DonneesAnciensEmployes />}
        {sousMenu === 'don-rapports-perso' && <DonneesRapportsPerso />}

        {/* Accueil et intégration */}
        {sousMenu === 'acc-vue-ensemble' && <AccueilVueEnsemble employes={employes} />}
        {sousMenu === 'acc-taches' && <AccueilTaches employes={employes} />}

        {/* Journaux d'accès */}
        {sousMenu === 'journaux' && <JournauxAcces />}
      </div>
    </div>
  );
}

export default RapportsPage;
