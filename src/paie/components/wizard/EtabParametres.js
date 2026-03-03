import React from 'react';
import WizardAccordion from './WizardAccordion';
import PlanningSection from './params/PlanningSection';
import DsnSection from './params/DsnSection';
import PaiementSection from './params/PaiementSection';
import FormationSection from './params/FormationSection';
import TaxeApprentissageSection from './params/TaxeApprentissageSection';
import CongesPayesSection from './params/CongesPayesSection';
import ChomageSection from './params/ChomageSection';
import { CONFIG_PAYS } from '../../data/configPays';

const COMPONENT_MAP = {
  PlanningSection: ({ data, onChange, pays }) => (
    <PlanningSection planning={data.planning} onChange={val => onChange('planning', val)} pays={pays} />
  ),
  DsnSection: ({ data, onChange }) => (
    <DsnSection dsn={data.dsn} onChange={val => onChange('dsn', val)} />
  ),
  PaiementSection: ({ data, onChange, pays }) => (
    <PaiementSection paiement={data.paiement} onChange={val => onChange('paiement', val)} pays={pays} />
  ),
  FormationSection: ({ data, onChange }) => (
    <FormationSection formation={data.formation} onChange={val => onChange('formation', val)} />
  ),
  TaxeApprentissageSection: ({ data, onChange }) => (
    <TaxeApprentissageSection taxe={data.taxe_apprentissage} onChange={val => onChange('taxe_apprentissage', val)} />
  ),
  CongesPayesSection: ({ data, onChange }) => (
    <CongesPayesSection conges={data.conges_payes} onChange={val => onChange('conges_payes', val)} />
  ),
  ChomageSection: ({ data, onChange }) => (
    <ChomageSection chomage={data.chomage_bonus_malus} onChange={val => onChange('chomage_bonus_malus', val)} />
  ),
};

function EtabParametres({ data, onChange, pays }) {
  const config = CONFIG_PAYS[pays] || CONFIG_PAYS.france;
  const sections = config.parametresSections;

  return (
    <div className="wizard-form-section">
      <h4>Parametres</h4>

      {sections.map(section => {
        const Renderer = COMPONENT_MAP[section.component];
        if (!Renderer) return null;
        return (
          <WizardAccordion key={section.key} title={section.label}>
            <Renderer data={data} onChange={onChange} pays={pays} />
          </WizardAccordion>
        );
      })}
    </div>
  );
}

export default EtabParametres;
