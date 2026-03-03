import React from 'react';
import { ARTICLES, COLLECTIONS } from './aideData';

function AideArticle({ articleId, onBack, onBackCollection }) {
  const article = ARTICLES[articleId];
  if (!article) return null;

  const collection = COLLECTIONS.find(c => c.id === article.collection);

  const renderContenu = (bloc, i) => {
    switch (bloc.type) {
      case 'titre':
        return <h3 key={i} className="aide-contenu-titre" id={`section-${i}`}>{bloc.texte}</h3>;
      case 'paragraphe':
        return <p key={i} className="aide-contenu-paragraphe">{bloc.texte}</p>;
      case 'liste':
        return (
          <ul key={i} className="aide-contenu-liste">
            {bloc.items.map((item, j) => <li key={j}>{item}</li>)}
          </ul>
        );
      case 'liste-numerotee':
        return (
          <ol key={i} className="aide-contenu-liste">
            {bloc.items.map((item, j) => <li key={j}>{item}</li>)}
          </ol>
        );
      case 'remarque':
        return (
          <div key={i} className="aide-remarque">
            <span style={{ marginRight: '8px' }}>&#128204;</span>{bloc.texte}
          </div>
        );
      default:
        return null;
    }
  };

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
          {article.chemin.map((segment, i) => (
            <React.Fragment key={i}>
              <span className="aide-breadcrumb-sep">&gt;</span>
              {i === 0 ? (
                <button className="aide-breadcrumb-link" onClick={() => onBackCollection(article.collection)}>{segment}</button>
              ) : (
                <span>{segment}</span>
              )}
            </React.Fragment>
          ))}
          <span className="aide-breadcrumb-sep">&gt;</span>
          <span>{article.titre}</span>
        </div>

        <div className="aide-article-layout">
          <div className="aide-article-main">
            <h1 className="aide-page-titre">{article.titre}</h1>
            {article.sousTitre && (
              <p className="aide-contenu-paragraphe" style={{ color: '#666' }}>{article.sousTitre}</p>
            )}

            {article.contenu.map(renderContenu)}

            <div className="aide-feedback">
              <p>Avez-vous trouvé la réponse à votre question ?</p>
              <div className="aide-feedback-icons">
                <button className="aide-feedback-btn" title="Non">&#128542;</button>
                <button className="aide-feedback-btn" title="Pas vraiment">&#128528;</button>
                <button className="aide-feedback-btn" title="Oui">&#128515;</button>
              </div>
            </div>
          </div>

          {article.sidebar && article.sidebar.length > 0 && (
            <aside className="aide-article-sidebar">
              {article.sidebar.map((item, i) => (
                <a key={i} href={`#section-${i}`} className="aide-sidebar-link">{item}</a>
              ))}
            </aside>
          )}
        </div>

        <div className="aide-footer">
          <div className="aide-footer-logo">Product</div>
        </div>
      </div>
    </div>
  );
}

export default AideArticle;
