import React, { useState, useEffect } from 'react';
import API_BASE from '../utils/api';
import SignDocumentWizard from './entreprise/SignDocumentWizard';
import './DocumentsPage.css';

// Page Documents principale (accessible depuis la sidebar)
function DocumentsPage({ employes, userName, cabinetId, documentsSignes, onAjouterDocSigne, onSupprimerDocSigne }) {
  const [afficherUpload, setAfficherUpload] = useState(false);
  const [afficherWizard, setAfficherWizard] = useState(false);
  const [categorieActive, setCategorieActive] = useState(null);
  const [actionsOuvert, setActionsOuvert] = useState(null);
  const [documents, setDocuments] = useState([]);
  const [formDoc, setFormDoc] = useState({
    fichier: null,
    description: '',
    categorie: 'Général',
    partage: 'tous',
    partageEquipe: false,
    partageResponsable: false,
    exigerAcceptation: false,
    envoiNotification: true,
  });

  const docsSignes = documentsSignes || [];

  useEffect(() => {
    if (!cabinetId) return;
    fetch(`${API_BASE}/api/documents?cabinet_id=${cabinetId}`)
      .then(r => r.json())
      .then(data => { if (data.documents) setDocuments(data.documents); })
      .catch(() => {});
  }, [cabinetId]);

  const handleFichier = (e) => {
    const f = e.target.files[0];
    if (f) setFormDoc(prev => ({ ...prev, fichier: f }));
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    const f = e.dataTransfer.files[0];
    if (f) setFormDoc(prev => ({ ...prev, fichier: f }));
  };

  const handleTelecharger = async () => {
    if (!formDoc.fichier) return;
    try {
      const res = await fetch(`${API_BASE}/api/documents`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          cabinet_id: cabinetId,
          nom: formDoc.fichier.name,
          description: formDoc.description,
          categorie: formDoc.categorie,
          fichier_nom: formDoc.fichier.name,
          fichier_taille: formDoc.fichier.size,
          partage: formDoc.partage,
          exiger_acceptation: formDoc.exigerAcceptation,
          envoi_notification: formDoc.envoiNotification,
        }),
      });
      const data = await res.json();
      if (data.document) setDocuments(prev => [...prev, data.document]);
    } catch {}
    // reset form
    setFormDoc({ fichier: null, description: '', categorie: 'Général', partage: 'tous', partageEquipe: false, partageResponsable: false, exigerAcceptation: false, envoiNotification: true });
    setAfficherUpload(false);
  };

  const handleSupprimerDoc = async (id) => {
    try {
      await fetch(`${API_BASE}/api/documents/${id}`, { method: 'DELETE' });
      setDocuments(prev => prev.filter(d => d.id !== id));
    } catch {}
  };

  const handleWizardTermine = (docData) => {
    if (onAjouterDocSigne) onAjouterDocSigne(docData);
    setAfficherWizard(false);
  };

  const categories = [
    ...(docsSignes.length > 0 ? [{ id: 'signer', nom: 'Documents à signer', count: docsSignes.length }] : []),
  ];

  return (
    <div className="documents-page">
      <h2 className="documents-page-titre">Documents</h2>

      <div className="documents-page-actions">
        <button className="btn-telecharger-doc" onClick={() => setAfficherUpload(true)}>
          + T&eacute;l&eacute;charger un document
        </button>
        <button className="btn-creer-doc-signer" onClick={() => {}}>
          + G&eacute;n&eacute;rer &agrave; partir d'un mod&egrave;le
        </button>
        <button className="btn-creer-doc-signer" onClick={() => setAfficherWizard(true)}>
          + Cr&eacute;er un document &agrave; signer
        </button>
      </div>

      {/* Breadcrumb / Titre */}
      {categorieActive ? (
        <h3 className="docs-breadcrumb">
          <span className="docs-breadcrumb-lien" onClick={() => setCategorieActive(null)}>Toutes les cat&eacute;gories</span>
          <span className="docs-breadcrumb-sep">&gt;</span>
          <span>{categories.find(c => c.id === categorieActive)?.nom}</span>
        </h3>
      ) : (
        <h3 className="documents-page-sous-titre">Toutes les cat&eacute;gories</h3>
      )}

      {/* Vue categories */}
      {!categorieActive && (
        <>
          {categories.length > 0 && (
            <div className="docs-categories-liste">
              {categories.map(cat => (
                <div key={cat.id} className="docs-categorie-item" onClick={() => setCategorieActive(cat.id)}>
                  <div className="docs-categorie-gauche">
                    <span className="docs-categorie-icone"><span className="cicon cicon-folder"></span></span>
                    <span>{cat.nom}</span>
                  </div>
                  <span className="docs-categorie-fleche">&rsaquo;</span>
                </div>
              ))}
            </div>
          )}

          {documents.length > 0 && (
            <div className="documents-liste-page">
              <h3>Documents t&eacute;l&eacute;charg&eacute;s</h3>
              {documents.map(doc => (
                <div key={doc.id} className="document-carte">
                  <span className="document-carte-icone"></span>
                  <div className="document-carte-info">
                    <strong>{doc.nom}</strong>
                    {doc.description && <p>{doc.description}</p>}
                    <span className="document-carte-meta">{doc.categorie} &middot; {doc.date || new Date(doc.created_at).toLocaleDateString('fr-FR')}</span>
                  </div>
                  <button className="btn-supprimer-doc" onClick={() => handleSupprimerDoc(doc.id)} title="Supprimer">
                    <span className="cicon cicon-trash"></span>
                  </button>
                </div>
              ))}
            </div>
          )}
        </>
      )}

      {/* Vue detail : Documents a signer */}
      {categorieActive === 'signer' && (
        <div className="docs-detail">
          <div className="docs-filtre-bar">
            <span className="docs-filtre-badge">
              Filtre: Documents partag&eacute;s avec cet employ&eacute; <span className="docs-filtre-chevron"><span className="cicon cicon-chevron-down cicon-sm"></span></span>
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
                          <span className="docs-fichier-icone"><span className="cicon cicon-document"></span></span>
                          <a href="#apercu" className="docs-fichier-lien">{doc.nom}</a>
                        </div>
                      </td>
                      <td>{doc.date}</td>
                      <td><a href="#user" className="docs-lien-vert">{doc.telecharge_par || userName || 'Administrateur'}</a></td>
                      <td><a href="#partage" className="docs-lien-vert">{doc.partage_avec || '1 employé'}</a></td>
                      <td><span className="docs-statut">{doc.statut || 'En attente de signatures'}</span></td>
                      <td>
                        <span className="docs-expiration-badge">Valide: {doc.date_expiration}</span>
                      </td>
                      <td className="docs-actions-cell">
                        <button className="docs-btn-voir" title="Voir"><span className="cicon cicon-eye"></span></button>
                        <a href="#statut" className="docs-lien-vert">Afficher le statut</a>
                        <div className="docs-actions-dropdown-wrap">
                          <button
                            className="docs-btn-actions"
                            onClick={() => setActionsOuvert(actionsOuvert === doc.id ? null : doc.id)}
                          >
                            Actions <span className="docs-filtre-chevron"><span className="cicon cicon-chevron-down cicon-sm"></span></span>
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
                                <span className="cicon cicon-trash"></span> Supprimer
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

      {/* Modal telecharger document */}
      {afficherUpload && (
        <div className="modal-overlay" onClick={() => setAfficherUpload(false)}>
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
                  <span className="upload-zone-check"><span className="cicon cicon-check cicon-green"></span></span>
                  <p className="upload-fichier-nom">{formDoc.fichier.name}</p>
                  <p className="upload-zone-info">Cliquer pour changer de fichier</p>
                </>
              ) : (
                <>
                  <span className="upload-zone-icone"><span className="cicon cicon-clip"></span></span>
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
                <option>G&eacute;n&eacute;ral</option>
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
                    name="partage_doc_page"
                    checked={formDoc.partage === 'tous'}
                    onChange={() => setFormDoc(prev => ({ ...prev, partage: 'tous' }))}
                  />
                  Tout le monde
                </label>
                <label className="profil-radio">
                  <input
                    type="radio"
                    name="partage_doc_page"
                    checked={formDoc.partage === 'selection'}
                    onChange={() => setFormDoc(prev => ({ ...prev, partage: 'selection' }))}
                  />
                  Employ&eacute;s s&eacute;lectionn&eacute;s uniquement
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
                Exiger que l'employ&eacute; accepte les documents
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
              <button className="btn-modal-fermer" onClick={() => setAfficherUpload(false)}>Fermer</button>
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

      {/* Wizard creer document a signer */}
      {afficherWizard && (
        <SignDocumentWizard
          employes={employes || []}
          userName={userName}
          onClose={() => setAfficherWizard(false)}
          onTermine={handleWizardTermine}
        />
      )}
    </div>
  );
}

export default DocumentsPage;
