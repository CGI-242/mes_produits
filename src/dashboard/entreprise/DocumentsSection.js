import React, { useState } from 'react';

// Section Documents du profil employe
function DocumentsSection({ employe, userName, onCreerDocumentSigner, documentsSignes, onSupprimerDocSigne }) {
  const [documents, setDocuments] = useState([]);
  const [afficherModal, setAfficherModal] = useState(false);
  const [categorieActive, setCategorieActive] = useState(null);
  const [actionsOuvert, setActionsOuvert] = useState(null);
  const [formDoc, setFormDoc] = useState({
    fichier: null,
    description: '',
    categorie: 'General',
    partage: 'employe',
    partageEquipe: false,
    partageResponsable: false,
    exigerAcceptation: false,
    envoiNotification: true,
  });

  const nomComplet = employe ? `${employe.prenom || ''} ${(employe.nom || '').toUpperCase()}` : '';
  const docsSignes = documentsSignes || [];

  const handleFichier = (e) => {
    const f = e.target.files[0];
    if (f) {
      setFormDoc(prev => ({ ...prev, fichier: f }));
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    const f = e.dataTransfer.files[0];
    if (f) {
      setFormDoc(prev => ({ ...prev, fichier: f }));
    }
  };

  const handleTelecharger = () => {
    if (!formDoc.fichier) return;
    setDocuments(prev => [...prev, {
      id: Date.now(),
      nom: formDoc.fichier.name,
      description: formDoc.description,
      categorie: formDoc.categorie,
      date: new Date().toLocaleDateString('fr-FR'),
    }]);
    setFormDoc({
      fichier: null,
      description: '',
      categorie: 'General',
      partage: 'employe',
      partageEquipe: false,
      partageResponsable: false,
      exigerAcceptation: false,
      envoiNotification: true,
    });
    setAfficherModal(false);
  };

  const categories = [
    { id: 'signer', nom: 'Documents \u00e0 signer', count: docsSignes.length },
  ];

  return (
    <div className="profil-formulaire">
      <h3 className="section-titre">Documents</h3>

      <div className="documents-actions-bar">
        <button className="btn-telecharger-doc" onClick={() => setAfficherModal(true)}>
          + T&eacute;l&eacute;charger un document
        </button>
        <button className="btn-creer-doc-signer" onClick={() => {}}>
          + G&eacute;n&eacute;rer &agrave; partir d'un mod&egrave;le
        </button>
        {onCreerDocumentSigner && (
          <button className="btn-creer-doc-signer" onClick={onCreerDocumentSigner}>
            + Cr&eacute;er un document &agrave; signer
          </button>
        )}
      </div>

      {/* Breadcrumb */}
      {categorieActive ? (
        <h3 className="docs-breadcrumb">
          <span className="docs-breadcrumb-lien" onClick={() => setCategorieActive(null)}>Toutes les cat&eacute;gories</span>
          <span className="docs-breadcrumb-sep">&gt;</span>
          <span>{categories.find(c => c.id === categorieActive)?.nom}</span>
        </h3>
      ) : (
        <h4 className="docs-sous-titre">Toutes les cat&eacute;gories</h4>
      )}

      {/* Vue categories */}
      {!categorieActive && (
        <div className="docs-categories-liste">
          {categories.map(cat => (
            <div key={cat.id} className="docs-categorie-item" onClick={() => setCategorieActive(cat.id)}>
              <div className="docs-categorie-gauche">
                <span className="docs-categorie-icone">&#128193;</span>
                <span>{cat.nom}</span>
              </div>
              <span className="docs-categorie-fleche">&rsaquo;</span>
            </div>
          ))}
        </div>
      )}

      {/* Vue detail : Documents a signer */}
      {categorieActive === 'signer' && (
        <div className="docs-detail">
          <div className="docs-filtre-bar">
            <span className="docs-filtre-badge">
              Filtre: Documents partag&eacute;s avec cet employ&eacute; <span className="docs-filtre-chevron">&#9662;</span>
            </span>
          </div>

          {docsSignes.length > 0 ? (
            <>
              <table className="docs-tableau">
                <thead>
                  <tr>
                    <th>Nom du fichier</th>
                    <th>Date de t&eacute;l&eacute;chargement</th>
                    <th>T&eacute;l&eacute;charg&eacute; par</th>
                    <th>Partag&eacute; avec</th>
                    <th>Statut</th>
                    <th>Date d'expiration du document</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {docsSignes.map(doc => (
                    <tr key={doc.id}>
                      <td>
                        <div className="docs-fichier-cell">
                          <span className="docs-fichier-icone">&#128196;</span>
                          <a href="#apercu" className="docs-fichier-lien">{doc.nom}</a>
                        </div>
                      </td>
                      <td>{doc.date}</td>
                      <td><a href="#user" className="docs-lien-vert">{doc.telecharge_par || userName || 'Administrateur'}</a></td>
                      <td><a href="#partage" className="docs-lien-vert">{doc.partage_avec || '1 employ\u00e9'}</a></td>
                      <td><span className="docs-statut">{doc.statut || 'En attente de signatures'}</span></td>
                      <td>
                        <span className="docs-expiration-badge">Valide: {doc.date_expiration}</span>
                      </td>
                      <td className="docs-actions-cell">
                        <button className="docs-btn-voir" title="Voir">&#128065;</button>
                        <a href="#statut" className="docs-lien-vert">Afficher le statut</a>
                        <div className="docs-actions-dropdown-wrap">
                          <button
                            className="docs-btn-actions"
                            onClick={() => setActionsOuvert(actionsOuvert === doc.id ? null : doc.id)}
                          >
                            Actions <span className="docs-filtre-chevron">&#9662;</span>
                          </button>
                          {actionsOuvert === doc.id && (
                            <div className="docs-actions-menu">
                              <button
                                className="docs-action-item"
                                onClick={() => {
                                  if (onSupprimerDocSigne) onSupprimerDocSigne(doc.id);
                                  setActionsOuvert(null);
                                }}
                              >
                                &#128465; Supprimer
                              </button>
                            </div>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>

              <div className="docs-pagination">
                <span className="docs-page-lien">Premier</span>
                <span className="docs-page-lien">Pr&eacute;c&eacute;dent</span>
                <span className="docs-page-actif">Page 1</span>
                <span className="docs-page-lien">Suivant</span>
              </div>
            </>
          ) : (
            <div className="documents-vide">
              <p>Aucun document &agrave; signer pour le moment.</p>
            </div>
          )}
        </div>
      )}

      {/* Documents uploades (hors categorie) */}
      {!categorieActive && documents.length > 0 && (
        <div className="documents-liste" style={{ marginTop: 20 }}>
          <h4 className="docs-sous-titre">Documents t&eacute;l&eacute;charg&eacute;s</h4>
          {documents.map(doc => (
            <div key={doc.id} className="document-carte">
              <span className="document-carte-icone"></span>
              <div className="document-carte-info">
                <strong>{doc.nom}</strong>
                {doc.description && <p>{doc.description}</p>}
                <span className="document-carte-meta">{doc.categorie} &middot; {doc.date}</span>
              </div>
            </div>
          ))}
        </div>
      )}

      {!categorieActive && documents.length === 0 && docsSignes.length === 0 && (
        <div className="documents-vide">
          <p>Aucun document pour le moment.</p>
        </div>
      )}

      {/* Modal Ajouter un document */}
      {afficherModal && (
        <div className="modal-overlay" onClick={() => setAfficherModal(false)}>
          <div className="modal-content modal-document" onClick={(e) => e.stopPropagation()}>
            <h2>Ajouter un document</h2>

            <label
              className={`upload-zone-doc ${formDoc.fichier ? 'upload-zone-ok' : ''}`}
              onDragOver={(e) => { e.preventDefault(); e.stopPropagation(); }}
              onDrop={handleDrop}
            >
              <input
                type="file"
                className="sr-only-input"
                onChange={handleFichier}
              />
              {formDoc.fichier ? (
                <>
                  <span className="upload-zone-check">&#10003;</span>
                  <p className="upload-fichier-nom">{formDoc.fichier.name}</p>
                  <p className="upload-zone-info">Cliquer pour changer de fichier</p>
                </>
              ) : (
                <>
                  <span className="upload-zone-icone">&#128206;</span>
                  <span className="upload-zone-lien">D&eacute;poser les fichiers ici ou cliquer pour t&eacute;l&eacute;charger</span>
                  <p className="upload-zone-info">Taille maximale du fichier : 25 MB</p>
                </>
              )}
            </label>

            <div className="profil-champ">
              <label><strong>Description (facultatif)</strong></label>
              <textarea
                className="profil-input profil-textarea"
                value={formDoc.description}
                onChange={(e) => setFormDoc(prev => ({ ...prev, description: e.target.value }))}
                rows={3}
              />
            </div>

            <div className="profil-champ">
              <label><strong>Cat&eacute;gorie *</strong></label>
              <select
                className="profil-select"
                value={formDoc.categorie}
                onChange={(e) => setFormDoc(prev => ({ ...prev, categorie: e.target.value }))}
              >
                <option>General</option>
                <option>Contrat</option>
                <option>Formation</option>
                <option>Administratif</option>
              </select>
            </div>

            <div className="profil-champ">
              <label><strong>Avec qui aimeriez-vous partager ce document ?</strong></label>
              <div className="profil-radio-groupe doc-partage-radios">
                <label className="profil-radio">
                  <input
                    type="radio"
                    name="partage_doc"
                    checked={formDoc.partage === 'tous'}
                    onChange={() => setFormDoc(prev => ({ ...prev, partage: 'tous' }))}
                  />
                  Tout le monde
                </label>
                <label className="profil-radio">
                  <input
                    type="radio"
                    name="partage_doc"
                    checked={formDoc.partage === 'employe'}
                    onChange={() => setFormDoc(prev => ({ ...prev, partage: 'employe' }))}
                  />
                  {nomComplet || "L'employ\u00e9"}
                </label>
                <label className="profil-radio">
                  <input
                    type="radio"
                    name="partage_doc"
                    checked={formDoc.partage === 'selection'}
                    onChange={() => setFormDoc(prev => ({ ...prev, partage: 'selection' }))}
                  />
                  Employ&eacute;s s&eacute;lectionn&eacute;s uniquement
                </label>
              </div>
            </div>

            <div className="profil-champ">
              <label><strong>De plus, partagez ce document avec :</strong></label>
              <div className="doc-checkboxes">
                <label className="doc-checkbox">
                  <input
                    type="checkbox"
                    checked={formDoc.partageEquipe}
                    onChange={(e) => setFormDoc(prev => ({ ...prev, partageEquipe: e.target.checked }))}
                  />
                  Responsable d'&eacute;quipe
                </label>
                <label className="doc-checkbox">
                  <input
                    type="checkbox"
                    checked={formDoc.partageResponsable}
                    onChange={(e) => setFormDoc(prev => ({ ...prev, partageResponsable: e.target.checked }))}
                  />
                  Responsable direct
                </label>
              </div>
            </div>

            <div className="doc-options">
              <label className="doc-checkbox">
                <input
                  type="checkbox"
                  checked={formDoc.exigerAcceptation}
                  onChange={(e) => setFormDoc(prev => ({ ...prev, exigerAcceptation: e.target.checked }))}
                />
                Exiger que l'employ&eacute; accepte les documents <span className="info-icon" title="L'employ&#233; devra confirmer la r&#233;ception">&#9432;</span>
              </label>
              <label className="doc-checkbox">
                <input
                  type="checkbox"
                  checked={formDoc.envoiNotification}
                  onChange={(e) => setFormDoc(prev => ({ ...prev, envoiNotification: e.target.checked }))}
                />
                Envoyer une notification par e-mail
              </label>
            </div>

            <div className="modal-doc-actions">
              <button className="btn-modal-fermer" onClick={() => setAfficherModal(false)}>Fermer</button>
              <button
                className="btn-modal-telecharger"
                disabled={!formDoc.fichier}
                onClick={handleTelecharger}
              >
                T&eacute;l&eacute;charger
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default DocumentsSection;
