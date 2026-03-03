import React, { useState } from 'react';
import Icon from '../../../../dashboard/Icon';

function DossierRacine() {
  const [dossiers] = useState([]);
  const [fichiers] = useState([]);

  return (
    <div className="ae-dossier-racine">
      <div className="ae-flux-toolbar">
        <div className="ae-flux-search">
          <Icon name="search" size="sm" />
          <input type="text" placeholder="Rechercher un fichier..." className="ae-input ae-input-search" />
        </div>
        <div className="ae-flux-actions">
          <button className="ae-btn-secondary ae-btn-sm">
            <Icon name="folder" size="sm" /> Nouveau dossier
          </button>
        </div>
      </div>

      {dossiers.length === 0 && fichiers.length === 0 ? (
        <div className="ae-empty-state">
          <Icon name="folder" size="lg" color="gray" />
          <h3>Dossier vide</h3>
          <p>Ce dossier ne contient aucun fichier. Téléchargez des documents pour commencer.</p>
        </div>
      ) : (
        <div className="ae-files-grid">
          {dossiers.map(d => (
            <div key={d.id} className="ae-file-item ae-file-folder">
              <Icon name="folder" size="lg" />
              <span>{d.nom}</span>
            </div>
          ))}
          {fichiers.map(f => (
            <div key={f.id} className="ae-file-item">
              <Icon name="document" size="lg" />
              <span>{f.nom}</span>
              <span className="ae-file-size">{f.taille}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default DossierRacine;
