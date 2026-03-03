import React, { useState } from 'react';
import Icon from '../../dashboard/Icon';

function ImportationPage({ type, onClose }) {
  const isTiers = type === 'tiers';
  const title = isTiers ? 'Importation des tiers' : 'Importation des comptes généraux';
  const desc = isTiers
    ? 'Téléchargez le modèle d\'importation et complétez-le en tenant compte du Guide d\'importation. Déposez le fichier complété afin d\'importer des tiers.'
    : 'Téléchargez le modèle d\'importation et complétez-le en tenant compte du Guide d\'importation. Déposez le fichier complété afin d\'importer vos comptes généraux.';

  const [showPrerequis, setShowPrerequis] = useState(isTiers);
  const [nePlusAfficher, setNePlusAfficher] = useState(false);

  return (
    <div className="compta-overlay">
      <div className="compta-overlay-content import-overlay">
        <div className="import-header">
          <div>
            <h2 className="import-title">{title}</h2>
            <p className="import-desc">{desc}</p>
          </div>
          <div className="import-header-actions">
            {isTiers && (
              <button className="compta-btn-outline-primary" onClick={() => setShowPrerequis(true)}>
                <Icon name="settings" size="sm" /> Prérequis à l'importation
              </button>
            )}
            <button className="compta-btn-outline-primary">
              <Icon name="file-text" size="sm" /> Consulter l'aide à l'importation
            </button>
            <button className="compta-btn-outline-primary">
              <Icon name="download" size="sm" /> Télécharger le modèle
            </button>
            <button className="compta-overlay-close" onClick={onClose}>
              <Icon name="close" />
            </button>
          </div>
        </div>

        <div className="import-body">
          {/* Dropzone */}
          <div className="import-dropzone">
            <div className="import-dropzone-icon">
              <Icon name="upload" size="lg" color="green" />
            </div>
            <div>
              <p className="import-dropzone-title">Déposez ici votre fichier</p>
              <p className="import-dropzone-hint">Ou cliquez ici pour ouvrir l'explorateur</p>
            </div>
          </div>

          {/* Table historique */}
          <table className="compta-table" style={{ marginTop: 20 }}>
            <thead>
              <tr>
                <th>Date ↓</th>
                <th>Nom du fichier</th>
                <th>Statut</th>
                <th>Progression / Résultat</th>
                <th>Nb de lignes importées</th>
                <th>Nb de lignes en attente d'importation</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td colSpan={7} style={{ textAlign: 'center', padding: 40, color: 'var(--couleur-texte-secondaire)' }}>
                  Aucun élément à afficher.
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* Modal prérequis */}
        {showPrerequis && isTiers && (
          <div className="import-modal-overlay" onClick={() => setShowPrerequis(false)}>
            <div className="import-modal" onClick={(e) => e.stopPropagation()}>
              <div className="import-modal-header">
                <h3>Prérequis à l'importation</h3>
                <button className="compta-overlay-close" onClick={() => setShowPrerequis(false)}>
                  <Icon name="close" />
                </button>
              </div>
              <p className="import-modal-desc">
                Vérifiez ou paramétrez les données comptables nécessaires à l'importation de tiers.
              </p>

              <div className="import-modal-card">
                <h4>Ajout de vos comptes</h4>
                <p>Les comptes manquants seront automatiquement générés à partir des informations trouvées lors de l'importation. Ajoutez également ces comptes avant l'importation afin d'inclure des informations plus détaillées.</p>
                <button className="compta-btn-outline-primary">
                  Ajouter des comptes <Icon name="external-link" size="sm" />
                </button>
              </div>

              <a href="#!" className="import-modal-link">
                En savoir plus <Icon name="external-link" size="sm" />
              </a>

              <label className="compta-checkbox-row" style={{ marginTop: 16 }}>
                <input type="checkbox" checked={nePlusAfficher}
                  onChange={(e) => setNePlusAfficher(e.target.checked)} />
                Ne plus afficher cet écran
              </label>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default ImportationPage;
