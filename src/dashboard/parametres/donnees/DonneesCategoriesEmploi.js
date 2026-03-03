import React from 'react';

function DonneesCategoriesEmploi({ onShowModal }) {
  return (
    <div>
      <h2>Catégories d'emploi</h2>
      <p className="settings-description">Structurez vos rôles et votre organisation avec des catégories de postes.</p>
      <div className="settings-info-banner">
        <span className="settings-link">En savoir plus sur les catégories d'emplois (s'ouvre dans un nouvel onglet).</span>
      </div>
      <button className="settings-add-btn" onClick={onShowModal}>+ Ajouter une catégorie d'emploi</button>
      <p style={{ color: '#888', fontSize: '14px' }}>Aucune catégorie d'emploi attribuée</p>
    </div>
  );
}

export default DonneesCategoriesEmploi;
