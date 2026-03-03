import React from 'react';
import { COLLECTIONS } from './aideData';

function AideCollection({ collectionId, onBack, onSelectArticle }) {
  const col = COLLECTIONS.find(c => c.id === collectionId);
  if (!col) return null;

  return (
    <div>
      <div className="aide-hero aide-hero-small">
        <div className="aide-hero-content">
          <div className="aide-logo">Product</div>
          <div className="aide-search">
            <span className="cicon cicon-search" style={{ marginRight: '8px' }}></span>
            <input type="text" placeholder="Rechercher un article..." />
          </div>
        </div>
      </div>

      <div className="aide-article-container">
        <div className="aide-breadcrumb">
          <button className="aide-breadcrumb-link" onClick={onBack}>Toutes les collections</button>
          <span className="aide-breadcrumb-sep">&gt;</span>
          <span>{col.titre}</span>
        </div>

        <h1 className="aide-page-titre">{col.titre}</h1>
        <p className="aide-page-meta">{col.auteurs} auteur{col.auteurs > 1 ? 's' : ''} - {col.articles} article{col.articles > 1 ? 's' : ''}</p>

        {col.sections.map((section, i) => (
          <div key={i} className="aide-section-block">
            {section.titre && <h3 className="aide-section-titre">{section.titre}</h3>}
            {section.articles.map(art => (
              <button key={art.id} className="aide-article-link" onClick={() => onSelectArticle(art.id)}>
                <span>{art.titre}</span>
                <span className="aide-article-arrow">&gt;</span>
              </button>
            ))}
          </div>
        ))}

        <div className="aide-footer">
          <div className="aide-footer-logo">Product</div>
        </div>
      </div>
    </div>
  );
}

export default AideCollection;
