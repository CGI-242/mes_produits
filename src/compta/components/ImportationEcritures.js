import React, { useState } from 'react';
import Icon from '../../dashboard/Icon';

function ImportationEcritures({ onClose }) {
  const [showPrerequis, setShowPrerequis] = useState(true);
  const [showExercice, setShowExercice] = useState(false);
  const [showJournal, setShowJournal] = useState(false);
  const [journauxOpen, setJournauxOpen] = useState(false);

  // Exercice form
  const [exercice, setExercice] = useState('');
  const [exDesc, setExDesc] = useState('');
  const [exDateDebut, setExDateDebut] = useState('');
  const [exPeriodes, setExPeriodes] = useState('12');
  const [exDateFin, setExDateFin] = useState('');

  // Journal form
  const [jCode, setJCode] = useState('');
  const [jNom, setJNom] = useState('');
  const [jType, setJType] = useState('');
  const [jCompte, setJCompte] = useState('');
  const [jEnSommeil, setJEnSommeil] = useState(false);

  return (
    <div className="compta-overlay">
      <div className="compta-overlay-content import-overlay">
        <div className="import-header">
          <div>
            <h2 className="import-title">Importation des écritures comptables</h2>
            <p className="import-desc">
              Téléchargez le modèle d'importation et complétez-le en tenant compte du Guide d'importation. Déposez le fichier complété afin d'importer vos écritures.
            </p>
          </div>
          <div className="import-header-actions">
            <button className="compta-btn-outline-primary" onClick={() => setShowPrerequis(true)}>
              <Icon name="settings" size="sm" /> Prérequis à l'importation
            </button>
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
          <div className="import-dropzone">
            <div className="import-dropzone-icon">
              <Icon name="upload" size="lg" color="green" />
            </div>
            <div>
              <p className="import-dropzone-title">Déposez ici votre fichier</p>
              <p className="import-dropzone-hint">Ou cliquez ici pour ouvrir l'explorateur</p>
            </div>
          </div>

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

        {/* Modal Prérequis */}
        {showPrerequis && (
          <div className="import-modal-overlay" onClick={() => setShowPrerequis(false)}>
            <div className="import-modal import-modal-ecritures" onClick={(e) => e.stopPropagation()}>
              <div className="import-modal-header">
                <h3>Prérequis à l'importation</h3>
                <button className="compta-overlay-close" onClick={() => setShowPrerequis(false)}>
                  <Icon name="close" />
                </button>
              </div>
              <p className="import-modal-desc">
                Configurez divers éléments comptables dans l'application, avant d'importer vos écritures. Vérifiez ou configurez les éléments nécessaires de la liste ci-dessous pour garantir un processus d'importation sans erreurs.
              </p>

              <div className="import-modal-card">
                <h4>Ajout de vos comptes</h4>
                <p>Les comptes manquants seront automatiquement générés à partir des informations trouvées lors de l'importation. Ajoutez également ces comptes avant l'importation afin d'inclure des informations plus détaillées.</p>
                <button className="compta-btn-outline-primary">
                  Ajouter des comptes <Icon name="external-link" size="sm" />
                </button>
              </div>

              <div className="import-modal-card">
                <h4>Création d'exercice</h4>
                <p>Importez des écritures pour un maximum de 2 exercices ouverts simultanément. Si l'exercice n'existe pas, créez-le avant de procéder à l'importation. Importez les fichiers dans l'ordre chronologique, du plus ancien au plus récent.</p>
                <button className="compta-btn-outline-primary" onClick={() => setShowExercice(true)}>
                  Créer un exercice
                </button>
              </div>

              <div className="import-modal-card">
                <h4>Importation des tiers</h4>
                <p>Les tiers manquants seront automatiquement générés à partir des informations trouvées lors de l'importation des écritures. Importez également ces tiers au préalable afin d'inclure des informations plus détaillées.</p>
                <button className="compta-btn-outline-primary">
                  Importer des tiers <Icon name="external-link" size="sm" />
                </button>
              </div>

              <div className="import-modal-card">
                <h4>Création de journaux</h4>
                <p>Consultez le tableau ci-dessous afin de vérifier que les journaux inclus dans le fichier d'importation existent déjà dans Sage Active.</p>
                <button className="compta-btn-outline-primary" onClick={() => setShowJournal(true)}>
                  Créer des journaux
                </button>
              </div>

              <button
                className="ecriture-accordion-header"
                style={{ marginTop: 12 }}
                onClick={() => setJournauxOpen(!journauxOpen)}
              >
                <span>Journaux</span>
                <Icon name={journauxOpen ? 'chevron-up' : 'chevron-down'} size="sm" />
              </button>
              {journauxOpen && (
                <div style={{ padding: '12px 0' }}>
                  <table className="compta-table">
                    <thead><tr><th>Code</th><th>Intitulé</th><th>Type</th></tr></thead>
                    <tbody>
                      <tr><td>ACH</td><td>Achats</td><td>Achat</td></tr>
                      <tr><td>BQ</td><td>Banque</td><td>Trésorerie</td></tr>
                      <tr><td>OD</td><td>Opérations diverses</td><td>OD</td></tr>
                      <tr><td>VTE</td><td>Ventes</td><td>Vente</td></tr>
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Sous-modal Exercice comptable */}
        {showExercice && (
          <div className="import-modal-overlay" style={{ zIndex: 1300 }} onClick={() => setShowExercice(false)}>
            <div className="import-modal" onClick={(e) => e.stopPropagation()}>
              <div className="import-modal-header">
                <h3>Création de l'exercice comptable</h3>
                <button className="compta-overlay-close" onClick={() => setShowExercice(false)}>
                  <Icon name="close" />
                </button>
              </div>
              <p className="import-modal-desc">
                La date de l'écriture en cours de saisie n'appartient à aucun exercice comptable. Créez l'exercice comptable pour poursuivre la saisie de l'écriture.
              </p>
              <div className="ecriture-modal-fields">
                <div className="ecriture-modal-field">
                  <label className="compta-label">Exercice comptable <span className="required">*</span></label>
                  <input type="text" className="compta-input" value={exercice} onChange={(e) => setExercice(e.target.value)} />
                </div>
                <div className="ecriture-modal-field">
                  <label className="compta-label">Description <span className="required">*</span></label>
                  <input type="text" className="compta-input" value={exDesc} onChange={(e) => setExDesc(e.target.value)} />
                </div>
                <div className="ecriture-modal-field">
                  <label className="compta-label">Date de début <span className="required">*</span></label>
                  <input type="date" className="compta-input" value={exDateDebut} onChange={(e) => setExDateDebut(e.target.value)} />
                </div>
                <div className="ecriture-modal-field">
                  <label className="compta-label">Nombre de périodes <span className="required">*</span></label>
                  <input type="number" className="compta-input" value={exPeriodes} onChange={(e) => setExPeriodes(e.target.value)} />
                </div>
                <div className="ecriture-modal-field">
                  <label className="compta-label">Date de fin <span className="required">*</span></label>
                  <input type="date" className="compta-input" value={exDateFin} onChange={(e) => setExDateFin(e.target.value)} />
                </div>
              </div>
              <div className="ecriture-modal-actions">
                <button className="compta-btn-secondary" onClick={() => setShowExercice(false)}>Annuler</button>
                <button className="compta-btn-primary" onClick={() => setShowExercice(false)}>Enregistrer</button>
              </div>
            </div>
          </div>
        )}

        {/* Sous-modal Journal */}
        {showJournal && (
          <div className="import-modal-overlay" style={{ zIndex: 1300 }} onClick={() => setShowJournal(false)}>
            <div className="import-modal" onClick={(e) => e.stopPropagation()}>
              <div className="import-modal-header">
                <h3>Journal</h3>
                <button className="compta-overlay-close" onClick={() => setShowJournal(false)}>
                  <Icon name="close" />
                </button>
              </div>
              <p className="import-modal-desc">Renseignez les informations du journal.</p>
              <div className="compta-form-group">
                <label className="compta-label">Code <span className="required">*</span></label>
                <input type="text" className="compta-input" value={jCode} onChange={(e) => setJCode(e.target.value)} />
              </div>
              <div className="compta-form-group">
                <label className="compta-label">Nom <span className="required">*</span></label>
                <input type="text" className="compta-input" value={jNom} onChange={(e) => setJNom(e.target.value)} />
              </div>
              <div className="compta-form-group">
                <label className="compta-label">Type <span className="required">*</span></label>
                <select className="compta-input" value={jType} onChange={(e) => setJType(e.target.value)}>
                  <option value="">Sélectionner...</option>
                  <option value="Achat">Achat</option>
                  <option value="Vente">Vente</option>
                  <option value="Trésorerie">Trésorerie</option>
                  <option value="OD">OD</option>
                </select>
              </div>
              <div className="compta-form-group">
                <label className="compta-label">Compte</label>
                <select className="compta-input" value={jCompte} onChange={(e) => setJCompte(e.target.value)}>
                  <option value="">Sélectionner...</option>
                  <option value="512000">512000 - Banque</option>
                  <option value="530000">530000 - Caisse</option>
                </select>
              </div>
              <div className="tiers-toggle-row">
                <label className="compta-label">En sommeil <span className="required">*</span></label>
                <button type="button" className={`tiers-toggle ${jEnSommeil ? 'on' : ''}`}
                  onClick={() => setJEnSommeil(!jEnSommeil)}>
                  {jEnSommeil ? 'ON' : 'OFF'}
                </button>
              </div>
              <div className="ecriture-modal-actions" style={{ marginTop: 20 }}>
                <button className="compta-btn-secondary" onClick={() => setShowJournal(false)}>Annuler</button>
                <button className="compta-btn-primary" onClick={() => setShowJournal(false)}>Enregistrer</button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default ImportationEcritures;
