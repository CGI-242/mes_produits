import React, { useState, useCallback, useMemo } from 'react';
import Icon from '../../dashboard/Icon';
import EtabIdentite from './wizard/EtabIdentite';
import './EtablissementWizard.css';
import './wizard/WizardSidebar.css';
import './wizard/WizardFooter.css';
import './wizard/WizardMiniModal.css';
import './wizard/WizardToggle.css';
import EtabAdresse from './wizard/EtabAdresse';
import EtabBanques from './wizard/EtabBanques';
import EtabContacts from './wizard/EtabContacts';
import EtabOrganismes from './wizard/EtabOrganismes';
import EtabParamOrganismes from './wizard/EtabParamOrganismes';
import EtabTaux from './wizard/EtabTaux';
import EtabParametres from './wizard/EtabParametres';
import EtabRetraite from './wizard/EtabRetraite';
import EtabSpecificites from './wizard/EtabSpecificites';
import EtabServiceSante from './wizard/EtabServiceSante';
import { CONFIG_PAYS } from '../../paie/data/configPays';

const ALL_STEPS = [
  { id: 'identite', label: 'Identite' },
  { id: 'adresse', label: 'Adresse' },
  { id: 'banques', label: 'Banques' },
  { id: 'contacts', label: 'Contacts' },
  { id: 'organismes', label: 'Organismes' },
  { id: 'param_organismes', label: 'Param. organismes' },
  { id: 'taux', label: 'Taux' },
  { id: 'parametres', label: 'Parametres' },
  { id: 'retraite', label: 'Retraite et Prevoyance' },
  { id: 'specificites', label: 'Specificites' },
  { id: 'service_sante', label: 'Service de sante' },
];

function getEmptyForm(pays) {
  const config = CONFIG_PAYS[pays] || CONFIG_PAYS.france;
  const heuresJour = config.planningDefaults.heuresJour;

  const organismesInit = {};
  config.organismes.forEach(org => { organismesInit[org.key] = []; });

  return {
    raison_sociale: '',
    siret: '',
    forme_juridique: '',
    activite: '',
    convention_collective: '',
    ape: '',
    adresse: { numero_voie: '', complement: '', code_postal: '', ville: '', pays: pays === 'congo' ? 'CONGO' : 'FRANCE', code_insee: '', code_distribution: '' },
    banques: [],
    contacts: [],
    organismes: organismesInit,
    param_organismes: { parametrage: [], groupes: [] },
    taux: pays === 'congo'
      ? { taux_cnss: [], taux_camu: [], taux_tus: [] }
      : { taux_at: [], taux_retraite_apprenti: [
          { element: 'Taux Salarial Societe Retraite Complementaire Apprenti', aide: '', valeur: '3.150', unite: '%' },
          { element: 'Taux Patronal Societe Retraite Complementaire Apprenti', aide: '', valeur: '4.720', unite: '%' },
        ]},
    parametres: {
      planning: [
        { jour: 'Lundi', statut: 'Ouvert', heures: heuresJour },
        { jour: 'Mardi', statut: 'Ouvert', heures: heuresJour },
        { jour: 'Mercredi', statut: 'Ouvert', heures: heuresJour },
        { jour: 'Jeudi', statut: 'Ouvert', heures: heuresJour },
        { jour: 'Vendredi', statut: 'Ouvert', heures: heuresJour },
        { jour: 'Samedi', statut: 'Ferme', heures: '0' },
        { jour: 'Dimanche', statut: 'Ferme', heures: '0' },
      ],
      dsn: { echeance_declarative: '', echeance_mensuelle: '', parametre_dsn: '', regime_mixte: false, assujetti_cvae: false, date_cessation: '', nb_fractions: '', oeth: false },
      paiement: { jour_paiement: '31', mode_paiement: 'Virement', norme_sepa: 'ISO 20022', format_utf8: true },
      formation: { opca: '' },
      taxe_apprentissage: { appliquer: false, forcer_exoneration: false },
      conges_payes: { mode_declaratif: false },
      chomage_bonus_malus: { appliquer: false, taux: [] },
    },
    retraite_prevoyance: {},
    specificites: {},
    service_sante: {},
    pays: pays || 'france',
  };
}

function EtablissementWizard({ onClose, onSave, pays }) {
  const [mode, setMode] = useState(null); // null = choix, 'dsn' ou 'formulaire'
  const [activeStep, setActiveStep] = useState('identite');
  const [formData, setFormData] = useState(() => getEmptyForm(pays));
  const [dsnRaisonSociale, setDsnRaisonSociale] = useState('');
  const [dsnRegimeMixte, setDsnRegimeMixte] = useState(false);
  const [dsnFichier, setDsnFichier] = useState('');

  const config = CONFIG_PAYS[pays] || CONFIG_PAYS.france;

  const wizardSteps = useMemo(() => {
    const visibleIds = config.steps;
    return ALL_STEPS.filter(step => visibleIds.includes(step.id));
  }, [config.steps]);

  const updateField = useCallback((path, value) => {
    setFormData(prev => {
      const keys = path.split('.');
      if (keys.length === 1) return { ...prev, [keys[0]]: value };
      const copy = { ...prev };
      let obj = copy;
      for (let i = 0; i < keys.length - 1; i++) {
        obj[keys[i]] = Array.isArray(obj[keys[i]]) ? [...obj[keys[i]]] : { ...obj[keys[i]] };
        obj = obj[keys[i]];
      }
      obj[keys[keys.length - 1]] = value;
      return copy;
    });
  }, []);

  const getStepStatus = (stepId) => {
    if (stepId === 'identite' && formData.raison_sociale && formData.siret) return 'done';
    if (stepId === 'banques' && formData.banques.length === 0) return 'warning';
    if (stepId === 'contacts' && formData.contacts.length === 0) return 'warning';
    if (stepId === 'organismes') return 'warning';
    if (stepId === 'param_organismes') return 'warning';
    return '';
  };

  const errorCount = [
    !formData.raison_sociale && 'Raison sociale requise',
    !formData.siret && (pays === 'congo' ? 'NUI requis' : 'SIRET requis'),
    formData.banques.length === 0 && 'Au moins une banque',
    formData.contacts.length === 0 && 'Au moins un contact',
  ].filter(Boolean).length;

  const currentIdx = wizardSteps.findIndex(s => s.id === activeStep);

  const handleNext = () => {
    if (currentIdx < wizardSteps.length - 1) {
      setActiveStep(wizardSteps[currentIdx + 1].id);
    }
  };

  const handleSave = () => {
    onSave(formData);
  };

  const handleSaveDsn = () => {
    onSave({ raison_sociale: dsnRaisonSociale, regime_mixte: dsnRegimeMixte, dsn_fichier: dsnFichier, mode: 'dsn' });
  };

  const renderStep = () => {
    switch (activeStep) {
      case 'identite': return <EtabIdentite data={formData} onChange={updateField} pays={pays} />;
      case 'adresse': return <EtabAdresse data={formData.adresse} onChange={(k, v) => updateField(`adresse.${k}`, v)} pays={pays} />;
      case 'banques': return <EtabBanques banques={formData.banques} onChange={(val) => updateField('banques', val)} />;
      case 'contacts': return <EtabContacts contacts={formData.contacts} onChange={(val) => updateField('contacts', val)} />;
      case 'organismes': return <EtabOrganismes organismes={formData.organismes} onChange={(val) => updateField('organismes', val)} pays={pays} />;
      case 'param_organismes': return <EtabParamOrganismes data={formData.param_organismes} onChange={(val) => updateField('param_organismes', val)} />;
      case 'taux': return <EtabTaux data={formData.taux} onChange={(val) => updateField('taux', val)} pays={pays} />;
      case 'parametres': return <EtabParametres data={formData.parametres} onChange={(k, v) => updateField(`parametres.${k}`, v)} pays={pays} />;
      case 'retraite': return <EtabRetraite data={formData.retraite_prevoyance} onChange={(val) => updateField('retraite_prevoyance', val)} conventionCollective={formData.convention_collective} pays={pays} />;
      case 'specificites': return <EtabSpecificites data={formData.specificites} onChange={(val) => updateField('specificites', val)} pays={pays} />;
      case 'service_sante': return <EtabServiceSante data={formData.service_sante} onChange={(val) => updateField('service_sante', val)} />;
      default: return null;
    }
  };

  return (
    <div className="wizard-overlay" onClick={onClose}>
      <div className={`wizard-modal ${mode === null || mode === 'dsn' ? 'wizard-modal-small' : ''}`} onClick={e => e.stopPropagation()}>
        {/* Header */}
        <div className="wizard-modal-header">
          <h3>Creation d'un nouvel etablissement</h3>
          <button className="wizard-close-btn" onClick={onClose}>&times;</button>
        </div>

        {/* Choix initial ou wizard */}
        {mode === null ? (
          <div className="wizard-choice">
            <p>
              Vous pouvez creer votre etablissement a partir d'un fichier DSN
              ou remplir manuellement le formulaire de creation.
            </p>
            <div className="wizard-choice-btns">
              <button className="btn-choice" onClick={() => setMode('dsn')}>DSN</button>
              <button className="btn-choice primary" onClick={() => setMode('formulaire')}>Formulaire</button>
            </div>
          </div>
        ) : mode === 'dsn' ? (
          <div className="wizard-choice">
            <h4 style={{ margin: '0 0 16px', display: 'flex', alignItems: 'center', gap: 6, fontSize: 15, color: '#1a2b3c' }}>
              Sélection d'un fichier DSN <Icon name="info" size="sm" />
            </h4>
            <div className="wizard-form-group">
              <label>Raison sociale <span className="required">*</span></label>
              <input type="text" value={dsnRaisonSociale} onChange={e => setDsnRaisonSociale(e.target.value)} />
            </div>
            <div className="wizard-form-group" style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
              <label className="wizard-toggle">
                <input type="checkbox" checked={dsnRegimeMixte} onChange={e => setDsnRegimeMixte(e.target.checked)} />
                <span className="wizard-toggle-slider"></span>
              </label>
              <span style={{ fontSize: 13, color: '#374151' }}>{dsnRegimeMixte ? 'OUI' : 'NON'}</span>
              <span style={{ fontSize: 13, color: '#374151' }}>Etablissement en régime mixte</span>
              <Icon name="info" size="sm" />
            </div>
            <div className="wizard-form-group">
              <label>DSN régime général <span className="required">*</span></label>
              <div style={{ position: 'relative' }}>
                <input type="text" value={dsnFichier} onChange={e => setDsnFichier(e.target.value)} placeholder="Sélectionnez un fichier ..." />
                <span style={{ position: 'absolute', right: 8, top: '50%', transform: 'translateY(-50%)' }}><Icon name="search" size="sm" /></span>
              </div>
            </div>
            <div className="mini-modal-actions">
              <button className="btn-mini-save" onClick={handleSaveDsn}>Ajouter</button>
              <button className="btn-mini-cancel" onClick={onClose}>Annuler</button>
            </div>
          </div>
        ) : (
          <>
            <div className="wizard-body">
              {/* Sidebar navigation */}
              <nav className="wizard-sidebar">
                {wizardSteps.map((step) => {
                  const status = getStepStatus(step.id);
                  const isActive = step.id === activeStep;
                  return (
                    <button
                      key={step.id}
                      className={`wizard-nav-item ${isActive ? 'active' : ''} ${status}`}
                      onClick={() => setActiveStep(step.id)}
                    >
                      <span className="wizard-nav-icon">
                        {status === 'done' && <Icon name="check" size="sm" color="green" />}
                        {status === 'warning' && <Icon name="warning" size="sm" />}
                        {status === 'error' && <Icon name="close" size="sm" color="red" />}
                      </span>
                      {step.label}
                    </button>
                  );
                })}
              </nav>

              {/* Contenu etape */}
              <div className="wizard-step-content">
                {renderStep()}
              </div>
            </div>

            {/* Footer */}
            <div className="wizard-footer">
              <div className="wizard-footer-left">
                {errorCount > 0 && (
                  <span className="wizard-error-count">
                    Il y a {errorCount} erreur{errorCount > 1 ? 's' : ''}
                  </span>
                )}
              </div>
              <div className="wizard-footer-right">
                <button className="btn-wizard-save" onClick={handleSave}>Enregistrer</button>
                <button className="btn-wizard-cancel" onClick={onClose}>Annuler</button>
                {currentIdx < wizardSteps.length - 1 && (
                  <button className="btn-wizard-next" onClick={handleNext}>Suivant</button>
                )}
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default EtablissementWizard;
