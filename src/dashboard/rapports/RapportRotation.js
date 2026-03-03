import React from 'react';

function RapportRotation() {
  return (
    <div className="rapport-contenu">
      <h2 className="rapport-titre">Rotation des effectifs</h2>
      <p className="rapport-sous-titre">
        Le taux de rotation est calcul&eacute; &agrave; l'aide de cette formule: Taux de rotation mensuel = (nombre d'employ&eacute;s ayant quitt&eacute; l'entreprise au cours du mois / nombre moyen d'employ&eacute;s au cours du mois) x 100
      </p>

      {/* Filtres */}
      <div className="rapport-filtres">
        <select className="rapport-filtre-btn">
          <option>Mensuel</option>
          <option>Trimestriel</option>
          <option>Annuel</option>
        </select>
        <select className="rapport-filtre-btn">
          <option>Toutes les p&eacute;riodes</option>
        </select>
        <select className="rapport-filtre-btn">
          <option>Tous les types de d&eacute;part</option>
        </select>
        <select className="rapport-filtre-btn">
          <option>Tous les emplacements</option>
        </select>
        <select className="rapport-filtre-btn">
          <option>Tous les postes</option>
        </select>
        <select className="rapport-filtre-btn">
          <option>Toutes les &eacute;quipes</option>
        </select>
      </div>

      {/* Zone vide */}
      <div className="rapport-zone-vide" style={{ minHeight: 300 }}>
      </div>

      <div className="rapport-exporter-lien">
        <span>&#128229;</span> Exporter
      </div>
    </div>
  );
}

export default RapportRotation;
