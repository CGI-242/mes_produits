import React from 'react';

// Couleurs pour les avatars des employes
const COULEURS = ['#a8c5da', '#f0c4c8', '#b8d8d0', '#d4b8e0', '#f0d8a8', '#a8d8b8', '#d0a8c0', '#b0c8e0'];

function getCouleur(index) {
  return COULEURS[index % COULEURS.length];
}

function getInitiales(prenom, nom) {
  return `${(prenom || '').charAt(0)}${(nom || '').charAt(0)}`.toUpperCase();
}

// Carte d'un employe dans la grille de l'annuaire
function EmployeeCard({ employe, index }) {
  return (
    <div className="employee-card">
      <div className="employee-avatar" style={{ backgroundColor: getCouleur(index) }}>
        {getInitiales(employe.prenom, employe.nom)}
      </div>
      <div className="employee-name">
        {employe.prenom} {employe.nom.toUpperCase()}
      </div>
    </div>
  );
}

export default EmployeeCard;
