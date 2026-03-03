import React from 'react';
import AccueilTaches from './accueil/AccueilTaches';
import AccueilCategories from './accueil/AccueilCategories';
import AccueilFluxTravail from './accueil/AccueilFluxTravail';
import AccueilAutomatisations from './accueil/AccueilAutomatisations';

function SettingsAccueil({ subSection }) {
  switch (subSection) {
    case 'categories': return <AccueilCategories />;
    case 'flux-travail': return <AccueilFluxTravail />;
    case 'automatisations': return <AccueilAutomatisations />;
    default: return <AccueilTaches />;
  }
}

export default SettingsAccueil;
