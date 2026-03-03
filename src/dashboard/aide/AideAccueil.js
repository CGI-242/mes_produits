import React from 'react';
import { COLLECTIONS } from './aideData';

function AideAccueil({ onSelectCollection, recherche, setRecherche }) {
  const filtrees = recherche
    ? COLLECTIONS.filter(c => c.titre.toLowerCase().includes(recherche.toLowerCase()))
    : COLLECTIONS;

  return (
    <div>
      <div className="aide-hero">
        <div className="aide-hero-content">
          <div className="aide-logo">Product</div>
          <h1>Conseils et réponses de l'équipe</h1>
          <div className="aide-search">
            <span className="cicon cicon-search" style={{ marginRight: '8px' }}></span>
            <input
              type="text"
              placeholder="Rechercher un article..."
              value={recherche}
              onChange={e => setRecherche(e.target.value)}
            />
          </div>
        </div>
      </div>

      <div className="aide-collections-grid">
        {filtrees.map(col => (
          <button key={col.id} className="aide-collection-card" onClick={() => onSelectCollection(col.id)}>
            <div className="aide-collection-titre">{col.titre}</div>
            <div className="aide-collection-meta">
              {col.auteurs} auteur{col.auteurs > 1 ? 's' : ''} - {col.articles} article{col.articles > 1 ? 's' : ''}
            </div>
          </button>
        ))}
      </div>

      <div className="aide-footer">
        <div className="aide-footer-logo">Product</div>
      </div>
    </div>
  );
}

export default AideAccueil;
