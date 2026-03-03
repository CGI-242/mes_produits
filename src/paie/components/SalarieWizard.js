import React, { useState, useCallback } from 'react';
import Icon from '../../dashboard/Icon';
import { SALARIE_STEPS, getEmptySalarieForm } from '../data/salarieData';
import SalIdentite from './wizard/salarie/SalIdentite';
import SalAdresse from './wizard/salarie/SalAdresse';
import SalBanque from './wizard/salarie/SalBanque';
import SalContrat from './wizard/salarie/SalContrat';
import SalAnciennetes from './wizard/salarie/SalAnciennetes';
import SalEmploi from './wizard/salarie/SalEmploi';
import SalFormations from './wizard/salarie/SalFormations';
import SalClassification from './wizard/salarie/SalClassification';
import SalSalaireHoraires from './wizard/salarie/SalSalaireHoraires';
import SalAdministratif from './wizard/salarie/SalAdministratif';
import SalIndemnites from './wizard/salarie/SalIndemnites';
import SalParametres from './wizard/salarie/SalParametres';
import SalParametresBulletin from './wizard/salarie/SalParametresBulletin';
import SalParametresDeclaration from './wizard/salarie/SalParametresDeclaration';
import SalOrganismes from './wizard/salarie/SalOrganismes';
import SalContratsSociaux from './wizard/salarie/SalContratsSociaux';
import './EtablissementWizard.css';
import './wizard/WizardSidebar.css';
import './wizard/WizardFooter.css';
import './wizard/WizardForms.css';
import './wizard/WizardToggle.css';

function SalarieWizard({ onClose, onSave, pays, etablissements }) {
  const [activeStep, setActiveStep] = useState('identite');
  const [formData, setFormData] = useState(() => getEmptySalarieForm(pays));

  // Met a jour un champ dans une section du formulaire
  const updateSection = useCallback((section, keyOrData, value) => {
    setFormData(prev => {
      // Si value est defini, c'est un appel onChange('field', value)
      if (value !== undefined) {
        return {
          ...prev,
          [section]: {
            ...prev[section],
            [keyOrData]: value,
          },
        };
      }
      // Sinon c'est un appel onChange({...data, field: value}) - remplacement complet
      return {
        ...prev,
        [section]: keyOrData,
      };
    });
  }, []);

  // Validation par etape - retourne 'done', 'warning' ou 'error'
  const getStepStatus = (stepId) => {
    switch (stepId) {
      case 'identite': {
        const d = formData.identite;
        const hasRequired = !!d.nom;
        const hasWarnings = [d.prenom, d.date_naissance, d.num_ss];
        const filledWarnings = hasWarnings.filter(Boolean).length;
        if (hasRequired && filledWarnings === hasWarnings.length) return 'done';
        if (hasRequired) return 'warning';
        if (filledWarnings > 0 || d.code || d.nom_jeune_fille || d.situation_familiale) return 'warning';
        return 'error';
      }
      case 'adresse': {
        const d = formData.adresse;
        const warnings = [d.numero_voie, d.code_postal, d.ville];
        const filledWarnings = warnings.filter(Boolean).length;
        if (filledWarnings === warnings.length) return 'done';
        if (filledWarnings > 0 || d.email_pro || d.email_perso || d.telephone1) return 'warning';
        return 'error';
      }
      case 'banque': {
        const d = formData.banque;
        const filled = [d.code_bic, d.nom_banque, d.titulaire, d.iban].filter(Boolean).length;
        if (filled >= 2) return 'done';
        if (filled > 0) return 'warning';
        return 'error';
      }
      case 'contrat': {
        const d = formData.contrat;
        const hasRequired = !!d.date_embauche && !!d.type_contrat;
        const hasSome = !!d.date_embauche || !!d.type_contrat || !!d.contrat_particulier;
        if (hasRequired) return 'done';
        if (hasSome) return 'warning';
        return 'error';
      }
      case 'anciennetes': {
        const d = formData.anciennetes;
        if (d.date_anciennete) return 'done';
        const lignesRemplies = Object.values(d.lignes || {}).filter(Boolean).length;
        if (lignesRemplies > 0) return 'warning';
        return 'error';
      }
      case 'emploi': {
        const d = formData.emploi;
        const required = [d.etablissement, d.convention_collective, d.profil, d.categorie, d.taux_at];
        const filledRequired = required.filter(v => v && v !== '0,0000').length;
        if (filledRequired === required.length) return 'done';
        if (filledRequired > 0 || d.emploi || d.qualification) return 'warning';
        return 'error';
      }
      case 'formations': {
        const d = formData.formations;
        if (d.diplome) return 'done';
        return 'error';
      }
      case 'classification': {
        const d = formData.classification;
        const filled = [d.emploi_conventionnel, d.categorie_conventionnelle, d.niveau, d.coefficient, d.indice].filter(Boolean).length;
        if (filled >= 3) return 'done';
        if (filled > 0) return 'warning';
        return 'error';
      }
      case 'salaire_horaires': {
        // Pre-rempli, donc "done" par defaut
        const d = formData.salaire_horaires;
        if (d.horaire_mensuel && d.type_salaire) return 'done';
        return 'warning';
      }
      case 'administratif': {
        const d = formData.administratif;
        const filled = Object.values(d).filter(v => v && Object.keys(v).length > 0).length;
        if (filled > 0) return 'done';
        return 'error';
      }
      case 'indemnites': {
        const d = formData.indemnites;
        if (d && Object.keys(d).length > 0 && (d.maintien_salaire || d.subrogation || d.methode_calcul)) return 'done';
        return 'error';
      }
      case 'parametres': {
        const d = formData.parametres;
        if (d && Object.keys(d).length > 0 && (d.assujetti_taxe_salaires !== undefined || d.deduction_forfaitaire)) return 'done';
        return 'error';
      }
      case 'parametres_bulletin': {
        const d = formData.parametres_bulletin;
        if (d && Object.keys(d).length > 0) return 'done';
        return 'error';
      }
      case 'parametres_declaration': {
        const d = formData.parametres_declaration;
        if (d && d.statut_salarie) return 'done';
        if (d && Object.keys(d).length > 0) return 'warning';
        return 'error';
      }
      case 'organismes': {
        const d = formData.organismes;
        if (d && d.liste && d.liste.length > 0) return 'done';
        return 'error';
      }
      case 'contrats_sociaux': {
        const d = formData.contrats_sociaux;
        if (d && d.liste && d.liste.length > 0) return 'done';
        return 'error';
      }
      default:
        return 'error';
    }
  };

  const stepStatuses = SALARIE_STEPS.map(s => ({
    id: s.id,
    label: s.label,
    status: getStepStatus(s.id),
  }));
  const errorCount = stepStatuses.filter(s => s.status === 'error').length;
  const warningCount = stepStatuses.filter(s => s.status === 'warning').length;
  const doneCount = stepStatuses.filter(s => s.status === 'done').length;

  const currentIdx = SALARIE_STEPS.findIndex(s => s.id === activeStep);

  const handlePrev = () => {
    if (currentIdx > 0) {
      setActiveStep(SALARIE_STEPS[currentIdx - 1].id);
    }
  };

  const handleNext = () => {
    if (currentIdx < SALARIE_STEPS.length - 1) {
      setActiveStep(SALARIE_STEPS[currentIdx + 1].id);
    }
  };

  const handleReset = () => {
    setFormData(getEmptySalarieForm(pays));
    setActiveStep('identite');
  };

  const handleSave = () => {
    onSave(formData);
  };

  const renderStep = () => {
    switch (activeStep) {
      case 'identite':
        return (
          <SalIdentite
            data={formData.identite}
            onChange={(k, v) => updateSection('identite', k, v)}
          />
        );
      case 'adresse':
        return (
          <SalAdresse
            data={formData.adresse}
            onChange={(k, v) => updateSection('adresse', k, v)}
          />
        );
      case 'banque':
        return (
          <SalBanque
            data={formData.banque}
            onChange={(k, v) => updateSection('banque', k, v)}
          />
        );
      case 'contrat':
        return (
          <SalContrat
            data={formData.contrat}
            onChange={(k, v) => updateSection('contrat', k, v)}
          />
        );
      case 'anciennetes':
        return (
          <SalAnciennetes
            data={formData.anciennetes}
            onChange={(k, v) => updateSection('anciennetes', k, v)}
          />
        );
      case 'emploi':
        return (
          <SalEmploi
            data={formData.emploi}
            onChange={(k, v) => updateSection('emploi', k, v)}
            etablissements={etablissements}
            pays={pays}
          />
        );
      case 'formations':
        return (
          <SalFormations
            data={formData.formations}
            onChange={(k, v) => updateSection('formations', k, v)}
          />
        );
      case 'classification':
        return (
          <SalClassification
            data={formData.classification}
            onChange={(k, v) => updateSection('classification', k, v)}
          />
        );
      case 'salaire_horaires':
        return (
          <SalSalaireHoraires
            data={formData.salaire_horaires}
            onChange={(val) => updateSection('salaire_horaires', val)}
          />
        );
      case 'administratif':
        return (
          <SalAdministratif
            data={formData.administratif}
            onChange={(val) => updateSection('administratif', val)}
          />
        );
      case 'indemnites':
        return (
          <SalIndemnites
            data={formData.indemnites}
            onChange={(val) => updateSection('indemnites', val)}
          />
        );
      case 'parametres':
        return (
          <SalParametres
            data={formData.parametres}
            onChange={(val) => updateSection('parametres', val)}
          />
        );
      case 'parametres_bulletin':
        return (
          <SalParametresBulletin
            data={formData.parametres_bulletin}
            onChange={(val) => updateSection('parametres_bulletin', val)}
          />
        );
      case 'parametres_declaration':
        return (
          <SalParametresDeclaration
            data={formData.parametres_declaration}
            onChange={(val) => updateSection('parametres_declaration', val)}
          />
        );
      case 'organismes':
        return (
          <SalOrganismes
            data={formData.organismes}
            onChange={(val) => updateSection('organismes', val)}
          />
        );
      case 'contrats_sociaux':
        return (
          <SalContratsSociaux
            data={formData.contrats_sociaux}
            onChange={(val) => updateSection('contrats_sociaux', val)}
          />
        );
      default:
        return null;
    }
  };

  return (
    <div className="wizard-overlay" onClick={onClose}>
      <div className="wizard-modal" onClick={e => e.stopPropagation()}>
        {/* Header */}
        <div className="wizard-modal-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <h3>Creation d'un salarie</h3>
            <button
              className="btn-add-small"
              style={{ background: '#00815d', fontSize: 12 }}
              onClick={() => {}}
            >
              Recopier
            </button>
          </div>
          <button className="wizard-close-btn" onClick={onClose}>&times;</button>
        </div>

        <div className="wizard-body">
          {/* Sidebar navigation */}
          <nav className="wizard-sidebar">
            {SALARIE_STEPS.map((step) => {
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
          <div className="wizard-footer-left" style={{ display: 'flex', gap: 12, alignItems: 'center', fontSize: 12 }}>
            {errorCount > 0 && (
              <span style={{ color: '#ef4444', fontWeight: 600 }}>
                Il y a {errorCount} erreur{errorCount > 1 ? 's' : ''}
              </span>
            )}
            {warningCount > 0 && (
              <span style={{ color: '#f59e0b', fontWeight: 600 }}>
                {warningCount} avertissement{warningCount > 1 ? 's' : ''}
              </span>
            )}
            {doneCount > 0 && (
              <span style={{ color: '#16a34a', fontWeight: 600 }}>
                {doneCount} complete{doneCount > 1 ? 's' : ''}
              </span>
            )}
          </div>
          <div className="wizard-footer-right">
            <button className="btn-wizard-save" onClick={handleSave}>Enregistrer</button>
            <button className="btn-wizard-cancel" onClick={onClose}>Annuler</button>
          </div>
        </div>

        {/* Boutons navigation bas */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '8px 20px 12px',
          borderTop: '1px solid #e2e5ea',
          background: '#fff',
        }}>
          <button
            className="btn-wizard-cancel"
            onClick={handlePrev}
            disabled={currentIdx === 0}
            style={currentIdx === 0 ? { opacity: 0.4, cursor: 'not-allowed' } : {}}
          >
            Precedent
          </button>
          <button
            className="btn-wizard-cancel"
            onClick={handleReset}
            style={{ color: '#ef4444', borderColor: '#ef4444' }}
          >
            Reinitialiser le dossier
          </button>
          {currentIdx < SALARIE_STEPS.length - 1 && (
            <button className="btn-wizard-next" onClick={handleNext}>
              Suivant
            </button>
          )}
          {currentIdx === SALARIE_STEPS.length - 1 && (
            <div style={{ width: 80 }}></div>
          )}
        </div>
      </div>
    </div>
  );
}

export default SalarieWizard;
