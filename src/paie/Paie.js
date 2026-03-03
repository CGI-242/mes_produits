import React, { useState, useEffect, useCallback } from 'react';
import './Paie.css';
import Icon from '../dashboard/Icon';
import StepDemarrage from './components/StepDemarrage';
import StepInitialisation from './components/StepInitialisation';
import PaieDashboard from './components/PaieDashboard';
import SalarieWizard from './components/SalarieWizard';
import AssistantDeclarations from './components/AssistantDeclarations';
import PaieApp from './components/PaieApp';
import API_BASE from '../utils/api';

const MOIS = [
  'Janvier','Fevrier','Mars','Avril','Mai','Juin',
  'Juillet','Aout','Septembre','Octobre','Novembre','Decembre'
];

const STEPS = [
  { id: 1, label: 'Demarrage' },
  { id: 2, label: 'Initialisation' },
  { id: 3, label: 'Etablissements' },
  { id: 4, label: 'Salaries' },
  { id: 5, label: 'Finalisation' },
];

function Paie({ cabinetId }) {
  const now = new Date();
  const [mois, setMois] = useState(0);
  const [annee, setAnnee] = useState(now.getFullYear());
  const [currentStep, setCurrentStep] = useState(1);
  const [completedSteps, setCompletedSteps] = useState(new Set());
  const [etablissements, setEtablissements] = useState([]);
  const [salaries, setSalaries] = useState([]);
  const [showSalarieWizard, setShowSalarieWizard] = useState(false);
  const [showAssistantDeclarations, setShowAssistantDeclarations] = useState(false);
  const [lastCreatedSalarie, setLastCreatedSalarie] = useState(null);
  const [pays, setPays] = useState('france');
  const [devise, setDevise] = useState('EUR');

  // Post-wizard navigation state
  const [paieMode, setPaieMode] = useState('wizard');

  // Recherche salaries
  const [searchNom, setSearchNom] = useState('');
  const [searchPrenom, setSearchPrenom] = useState('');

  // Flag pour eviter de sauvegarder la config avant le premier chargement
  const [configLoaded, setConfigLoaded] = useState(false);

  // ============ CHARGEMENT DONNEES API ============

  const loadData = useCallback(async () => {
    if (!cabinetId) return;
    try {
      const [configRes, etabRes, salRes] = await Promise.all([
        fetch(`${API_BASE}/api/paie/config?cabinet_id=${cabinetId}`),
        fetch(`${API_BASE}/api/paie/etablissements?cabinet_id=${cabinetId}`),
        fetch(`${API_BASE}/api/paie/salaries?cabinet_id=${cabinetId}`),
      ]);
      const configData = await configRes.json();
      const etabData = await etabRes.json();
      const salData = await salRes.json();

      // Restaurer la config si elle existe
      if (configData.config) {
        const c = configData.config;
        setPays(c.pays || 'france');
        setDevise(c.devise || 'EUR');
        setMois(c.mois ?? 0);
        setAnnee(c.annee || now.getFullYear());
        setCurrentStep(c.step || 1);
        setPaieMode(c.mode || 'wizard');
        // Reconstituer les completedSteps a partir du step sauvegarde
        if (c.step > 1) {
          const steps = new Set();
          for (let i = 1; i < c.step; i++) steps.add(i);
          if (c.mode === 'app') steps.add(5);
          setCompletedSteps(steps);
        }
      }

      // Restaurer les etablissements (les données JSONB sont dans le champ data)
      if (etabData.etablissements) {
        setEtablissements(etabData.etablissements.map(e => ({
          ...e,
          ...(typeof e.data === 'string' ? JSON.parse(e.data) : e.data || {}),
        })));
      }

      // Restaurer les salaries (les données JSONB sont dans le champ data)
      if (salData.salaries) {
        setSalaries(salData.salaries.map(s => ({
          id: s.id,
          etablissement_id: s.etablissement_id,
          ...(typeof s.data === 'string' ? JSON.parse(s.data) : s.data || {}),
        })));
      }

      setConfigLoaded(true);
    } catch (err) {
      console.error('Erreur chargement données paie:', err);
      setConfigLoaded(true);
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [cabinetId]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  // ============ SAUVEGARDE CONFIG AUTO ============

  const saveConfig = useCallback(async () => {
    if (!cabinetId || !configLoaded) return;
    try {
      await fetch(`${API_BASE}/api/paie/config`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          cabinet_id: cabinetId,
          pays, devise, mois, annee,
          step: currentStep,
          mode: paieMode,
        }),
      });
    } catch (err) {
      console.error('Erreur sauvegarde config paie:', err);
    }
  }, [cabinetId, configLoaded, pays, devise, mois, annee, currentStep, paieMode]);

  useEffect(() => {
    saveConfig();
  }, [saveConfig]);

  // ============ HANDLERS ============

  const periodeDefinie = completedSteps.has(2);
  const periodeLabel = periodeDefinie ? `${MOIS[mois]} ${annee}` : 'Periode non definie';
  const periodeOuverte = completedSteps.has(1);

  const handleSuivant = () => {
    if (currentStep < 5) {
      setCompletedSteps(prev => new Set([...prev, currentStep]));
      setCurrentStep(s => s + 1);
    }
  };

  const handleAddEtablissement = async (etab) => {
    if (!cabinetId) {
      setEtablissements(prev => [...prev, { ...etab, id: Date.now() }]);
      return;
    }
    try {
      const res = await fetch(`${API_BASE}/api/paie/etablissements`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          cabinet_id: cabinetId,
          raison_sociale: etab.raison_sociale || etab.raisonSociale || '',
          siret: etab.siret || null,
          pays: etab.pays || pays,
          data: etab,
        }),
      });
      const result = await res.json();
      if (result.etablissement) {
        const saved = result.etablissement;
        setEtablissements(prev => [...prev, {
          ...saved,
          ...(typeof saved.data === 'string' ? JSON.parse(saved.data) : saved.data || {}),
        }]);
      }
    } catch (err) {
      console.error('Erreur création établissement:', err);
      setEtablissements(prev => [...prev, { ...etab, id: Date.now() }]);
    }
  };

  const handleAddSalarie = async (data) => {
    const etabId = data.emploi?.etablissement || null;

    if (!cabinetId) {
      const newSalarie = { ...data, id: Date.now() };
      setSalaries(prev => [...prev, newSalarie]);
      setShowSalarieWizard(false);
      setLastCreatedSalarie({
        code: newSalarie.identite?.code || '0001',
        nom: newSalarie.identite?.nom || '',
        prenom: newSalarie.identite?.prenom || '',
      });
      setShowAssistantDeclarations(true);
      return;
    }

    try {
      const res = await fetch(`${API_BASE}/api/paie/salaries`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          cabinet_id: cabinetId,
          etablissement_id: etabId ? Number(etabId) : null,
          data: data,
        }),
      });
      const result = await res.json();
      if (result.salarie) {
        const saved = result.salarie;
        const newSalarie = {
          id: saved.id,
          etablissement_id: saved.etablissement_id,
          ...(typeof saved.data === 'string' ? JSON.parse(saved.data) : saved.data || {}),
        };
        setSalaries(prev => [...prev, newSalarie]);
        setShowSalarieWizard(false);
        setLastCreatedSalarie({
          code: newSalarie.identite?.code || '0001',
          nom: newSalarie.identite?.nom || '',
          prenom: newSalarie.identite?.prenom || '',
        });
        setShowAssistantDeclarations(true);
      }
    } catch (err) {
      console.error('Erreur création salarié:', err);
      const newSalarie = { ...data, id: Date.now() };
      setSalaries(prev => [...prev, newSalarie]);
      setShowSalarieWizard(false);
      setLastCreatedSalarie({
        code: newSalarie.identite?.code || '0001',
        nom: newSalarie.identite?.nom || '',
        prenom: newSalarie.identite?.prenom || '',
      });
      setShowAssistantDeclarations(true);
    }
  };

  const handlePaysChange = (val) => {
    setPays(val);
    setDevise(val === 'congo' ? 'XAF' : 'EUR');
  };

  // Filtrage des salaries
  const filteredSalaries = salaries.filter(s =>
    (s.identite?.nom || '').toLowerCase().includes(searchNom.toLowerCase()) &&
    (s.identite?.prenom || '').toLowerCase().includes(searchPrenom.toLowerCase())
  );

  // App mode: post-wizard navigation
  if (paieMode === 'app') {
    return (
      <div className="paie-module">
        <div className="paie-periode-bar">
          <span className="periode-icon"><Icon name="lock-open" color="green" /></span>
          <span className="periode-label">{periodeLabel}</span>
        </div>
        <PaieApp
          salaries={salaries}
          etablissements={etablissements}
          pays={pays}
          periodeLabel={periodeLabel}
          onSalarieAdded={handleAddSalarie}
        />
      </div>
    );
  }

  // Wizard mode (original)
  return (
    <div className="paie-module">
      {/* Barre periode centree */}
      <div className="paie-periode-bar">
        <span className="periode-icon"><Icon name={periodeOuverte ? 'lock-open' : 'lock'} color={periodeOuverte ? 'green' : 'gray'} /></span>
        <span className="periode-label">{periodeLabel}</span>
      </div>

      {/* Titre + sous-titre */}
      <div className="paie-header-bar">
        <div>
          <h2 className="paie-title">Creation de votre dossier</h2>
          <p className="paie-subtitle">Cet assistant vous accompagne dans le parametrage de votre dossier.</p>
        </div>
      </div>

      <div className="paie-body">
        {/* Sidebar stepper avec lignes verticales */}
        <aside className="paie-stepper">
          {STEPS.map((step, index) => {
            const isActive = step.id === currentStep;
            const isDone = completedSteps.has(step.id);
            const isLast = index === STEPS.length - 1;
            return (
              <div key={step.id} className="stepper-wrapper">
                <button
                  className={`stepper-item ${isActive ? 'active' : ''} ${isDone ? 'done' : ''}`}
                  onClick={() => setCurrentStep(step.id)}
                >
                  <span className="stepper-indicator">
                    {isDone ? (
                      <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                        <path d="M3 7l3 3 5-5" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    ) : step.id}
                  </span>
                  <span className="stepper-label">{step.label}</span>
                </button>
                {!isLast && <div className={`stepper-line ${isDone ? 'done' : ''}`}></div>}
              </div>
            );
          })}
        </aside>

        {/* Contenu principal */}
        <div className="paie-content">
          {currentStep === 1 && (
            <StepDemarrage />
          )}
          {currentStep === 2 && (
            <StepInitialisation
              pays={pays}
              onPaysChange={handlePaysChange}
              devise={devise}
              onDeviseChange={setDevise}
              mois={mois}
              annee={annee}
              onMoisChange={setMois}
              onAnneeChange={setAnnee}
            />
          )}
          {currentStep === 3 && (
            <PaieDashboard
              etablissements={etablissements}
              onAddEtablissement={handleAddEtablissement}
              cabinetId={cabinetId}
              pays={pays}
            />
          )}
          {currentStep === 4 && (
            <div className="paie-dashboard">
              <div className="paie-dashboard-header">
                <h3>Salaries</h3>
                <p>
                  Ajoutez les salaries rattaches a vos etablissements.
                  Renseignez leur identite, contrat, emploi et parametres de paie.
                  <span className="paie-info-icon"><Icon name="info" size="sm" /></span>
                </p>
                <p>Vous devez creer au moins un salarie pour passer a l'etape suivante.</p>
              </div>

              <div className="paie-dashboard-actions">
                <button className="btn-add-etab" onClick={() => setShowSalarieWizard(true)}>
                  + Ajouter un salarie
                </button>
              </div>

              <div className="etab-table-wrapper">
                <table className="etab-table">
                  <thead>
                    <tr>
                      <th>Nom <Icon name="chevron-up" size="sm" /></th>
                      <th>Prenom</th>
                      <th>Emploi</th>
                      <th>Etablissement</th>
                    </tr>
                    <tr className="etab-search-row">
                      <th>
                        <div className="etab-search-cell">
                          <input
                            type="text"
                            value={searchNom}
                            onChange={e => setSearchNom(e.target.value)}
                            placeholder=""
                          />
                          <span className="etab-search-icon"><Icon name="search" size="sm" /></span>
                        </div>
                      </th>
                      <th>
                        <div className="etab-search-cell">
                          <input
                            type="text"
                            value={searchPrenom}
                            onChange={e => setSearchPrenom(e.target.value)}
                            placeholder=""
                          />
                          <span className="etab-search-icon"><Icon name="search" size="sm" /></span>
                        </div>
                      </th>
                      <th></th>
                      <th></th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredSalaries.length === 0 ? (
                      <tr>
                        <td colSpan={4} className="etab-table-empty">Aucune donnee</td>
                      </tr>
                    ) : (
                      filteredSalaries.map((sal) => {
                        const etab = etablissements.find(e => String(e.id) === String(sal.emploi?.etablissement));
                        return (
                          <tr key={sal.id}>
                            <td>{sal.identite?.nom || '-'}</td>
                            <td>{sal.identite?.prenom || '-'}</td>
                            <td>{sal.emploi?.emploi || '-'}</td>
                            <td>{etab ? etab.raison_sociale : '-'}</td>
                          </tr>
                        );
                      })
                    )}
                  </tbody>
                </table>
              </div>

              <div className="paie-pagination">
                <span>Voir <select className="pagination-select"><option>25</option></select> elements</span>
                <span>Page <input className="pagination-input" type="text" value={filteredSalaries.length > 0 ? '1' : '0'} readOnly /> sur {filteredSalaries.length > 0 ? 1 : 0}</span>
                <span>{filteredSalaries.length} element{filteredSalaries.length !== 1 ? 's' : ''}</span>
              </div>

              {showSalarieWizard && (
                <SalarieWizard
                  onClose={() => setShowSalarieWizard(false)}
                  onSave={handleAddSalarie}
                  pays={pays}
                  etablissements={etablissements}
                />
              )}

              {showAssistantDeclarations && lastCreatedSalarie && (
                <AssistantDeclarations
                  salarie={lastCreatedSalarie}
                  onClose={() => {
                    setShowAssistantDeclarations(false);
                    setLastCreatedSalarie(null);
                  }}
                />
              )}
            </div>
          )}
          {currentStep === 5 && (
            <div className="paie-placeholder">
              <h3>Finalisation</h3>
              <p>Verifiez et finalisez la configuration de votre dossier.</p>
              <div style={{ marginTop: 24, display: 'flex', gap: 12 }}>
                <button
                  className="btn-paie-suivant"
                  onClick={() => {
                    setCompletedSteps(prev => new Set([...prev, 5]));
                    setPaieMode('app');
                  }}
                >
                  Fermer
                </button>
              </div>
            </div>
          )}

          {/* Bouton Suivant en bas a droite */}
          <div className="paie-footer-bar">
            <div></div>
            <button className="btn-paie-suivant" onClick={handleSuivant}>
              Suivant
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Paie;
