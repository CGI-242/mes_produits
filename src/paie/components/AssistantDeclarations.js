import React, { useState } from 'react';
import ToggleSwitch from './wizard/params/ToggleSwitch';
import Icon from '../../dashboard/Icon';
import './EtablissementWizard.css';
import './wizard/WizardSidebar.css';
import './wizard/WizardFooter.css';
import './wizard/WizardForms.css';
import './wizard/WizardToggle.css';

const STEPS = [
  { id: 'adv', label: 'Signalement ADV' },
  { id: 'dpae', label: 'DPAE' },
  { id: 'recapitulatif', label: 'Récapitulatif' },
];

function AssistantDeclarations({ salarie, onClose }) {
  const [activeStep, setActiveStep] = useState(0);
  const [faireAdv, setFaireAdv] = useState(false);
  const [faireDpae, setFaireDpae] = useState(false);

  const salarieName = salarie ? `${salarie.code || '0001'} - ${salarie.nom || ''} ${salarie.prenom || ''}` : '';

  const canGoNext = activeStep < STEPS.length - 1;
  const canGoPrev = activeStep > 0;

  const handleNext = () => {
    if (canGoNext) setActiveStep(activeStep + 1);
  };

  const handlePrev = () => {
    if (canGoPrev) setActiveStep(activeStep - 1);
  };

  const renderStepContent = () => {
    if (activeStep === 0) {
      return (
        <div className="wizard-form-section">
          <h4>Signalement ADV</h4>
          <p style={{ fontSize: 13, color: '#475569', lineHeight: 1.6, marginBottom: 16 }}>
            Le Signalement Amorçage des Données Variables « ADV » permet de transmettre, en amont de la DSN mensuelle,
            toutes les informations pouvant avoir un impact sur le calcul du PAS, mais également d'effectuer les affiliations
            auprès des organismes de prévoyance complémentaire et de retraite supplémentaire.
          </p>
          <p style={{ fontSize: 13, color: '#475569', lineHeight: 1.6, marginBottom: 20 }}>
            Concernant l'affiliation auprès des organismes complémentaires, il est nécessaire d'avoir renseigné au préalable
            dans la fiche Salarié la partie Contrats sociaux : association des contrats du salarié et renseignements sur ses ayants droits.
          </p>
          <ToggleSwitch
            label="Voulez-vous faire le Signalement d'Amorçage des Données Variables ?"
            checked={faireAdv}
            onChange={setFaireAdv}
          />
        </div>
      );
    }

    if (activeStep === 1) {
      return (
        <div className="wizard-form-section">
          <h4>DPAE</h4>
          <p style={{ fontSize: 13, color: '#475569', lineHeight: 1.6, marginBottom: 16 }}>
            La Déclaration Préalable à l'Embauche (DPAE) est une obligation légale que tout employeur doit accomplir
            avant l'embauche d'un salarié. Elle doit être effectuée au plus tôt 8 jours avant la date prévisible
            de l'embauche et au plus tard le jour de l'embauche.
          </p>
          <p style={{ fontSize: 13, color: '#475569', lineHeight: 1.6, marginBottom: 16 }}>
            Vous pourrez à tout moment accéder au fichier DPAE depuis le menu documents du salarié.
          </p>
          <ToggleSwitch
            label="Voulez-vous faire la DPAE maintenant ?"
            checked={faireDpae}
            onChange={setFaireDpae}
          />
        </div>
      );
    }

    // Récapitulatif
    return (
      <div className="wizard-form-section">
        <h4>Récapitulatif</h4>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <p style={{ fontSize: 13, color: '#475569', lineHeight: 1.6 }}>
            {faireAdv
              ? "Vous avez choisi de créer le Signalement d'Amorçage des Données Variables."
              : "Vous avez choisi de ne pas créer dans l'immédiat le Signalement d'Amorçage des Données Variables. Vous pourrez à tout moment le faire depuis la liste des salariés via les actions associées au salarié."}
          </p>
          <p style={{ fontSize: 13, color: '#475569', lineHeight: 1.6 }}>
            {faireDpae
              ? "Vous avez choisi de réaliser la DPAE."
              : "Vous avez choisi de ne pas réaliser dans l'immédiat la DPAE. Vous pourrez à tout moment accéder à la fiche DPAE depuis le menu documents du salarié."}
          </p>
        </div>
      </div>
    );
  };

  return (
    <div className="etab-wizard-overlay">
      <div className="etab-wizard-modal" style={{ maxWidth: 900 }}>
        {/* Header */}
        <div className="etab-wizard-header">
          <h3 style={{ fontSize: 16, fontWeight: 600 }}>
            Assistant de déclarations suite à l'embauche du salarié {salarieName}
          </h3>
          <button className="etab-wizard-close" onClick={onClose}>&#10005;</button>
        </div>

        <div className="etab-wizard-body">
          {/* Sidebar */}
          <div className="wizard-sidebar">
            {STEPS.map((step, index) => {
              const isDone = index < activeStep;
              const isActive = index === activeStep;
              return (
                <div
                  key={step.id}
                  className={`wizard-sidebar-item ${isActive ? 'active' : ''} ${isDone ? 'done' : ''}`}
                  onClick={() => index <= activeStep && setActiveStep(index)}
                  style={{ cursor: index <= activeStep ? 'pointer' : 'default' }}
                >
                  <span className="wizard-sidebar-indicator">
                    {isDone ? <Icon name="check" size="sm" /> : (index + 1)}
                  </span>
                  <span className="wizard-sidebar-label">{step.label}</span>
                </div>
              );
            })}
          </div>

          {/* Content */}
          <div className="etab-wizard-content">
            {renderStepContent()}
          </div>
        </div>

        {/* Footer */}
        <div className="etab-wizard-footer">
          <div>
            {canGoPrev && (
              <button className="btn-secondary" onClick={handlePrev}>Précédent</button>
            )}
          </div>
          <div style={{ display: 'flex', gap: 8 }}>
            {activeStep === STEPS.length - 1 ? (
              <button className="btn-primary" onClick={onClose} style={{ background: '#00815d' }}>Terminer</button>
            ) : (
              <button className="btn-primary" onClick={handleNext} style={{ background: '#00815d' }}>Suivant</button>
            )}
            <button className="btn-secondary" onClick={onClose}>Annuler</button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AssistantDeclarations;
