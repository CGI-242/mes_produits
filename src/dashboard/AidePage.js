import React, { useState } from 'react';
import './AidePage.css';
import AideAccueil from './aide/AideAccueil';
import AideCollection from './aide/AideCollection';
import AideArticle from './aide/AideArticle';

function AidePage() {
  const [vue, setVue] = useState('accueil');
  const [collectionId, setCollectionId] = useState(null);
  const [articleId, setArticleId] = useState(null);
  const [recherche, setRecherche] = useState('');

  const allerCollection = (id) => {
    setCollectionId(id);
    setVue('collection');
  };

  const allerArticle = (id) => {
    setArticleId(id);
    setVue('article');
  };

  const retourAccueil = () => {
    setVue('accueil');
    setCollectionId(null);
    setArticleId(null);
  };

  switch (vue) {
    case 'collection':
      return (
        <AideCollection
          collectionId={collectionId}
          onBack={retourAccueil}
          onSelectArticle={allerArticle}
        />
      );
    case 'article':
      return (
        <AideArticle
          articleId={articleId}
          onBack={retourAccueil}
          onBackCollection={allerCollection}
        />
      );
    default:
      return (
        <AideAccueil
          onSelectCollection={allerCollection}
          recherche={recherche}
          setRecherche={setRecherche}
        />
      );
  }
}

export default AidePage;
