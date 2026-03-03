import React, { useState, useEffect } from 'react';
import { getCouleurAvatar, getInitiales } from '../utils/avatarUtils';
import API_BASE from '../utils/api';
import './AnnoncesPage.css';

function AnnoncesPage({ userName, employes, cabinetId }) {
  const [annonces, setAnnonces] = useState([]);
  const [afficherModal, setAfficherModal] = useState(false);
  const [afficherConfirmation, setAfficherConfirmation] = useState(false);
  const [etape, setEtape] = useState(1);
  const [form, setForm] = useState({
    titre: '',
    corps: '',
    auteur: userName || '',
    sujet: '',
    pieceJointe: null,
  });
  const [formatage, setFormatage] = useState({
    gras: false,
    italique: false,
    souligne: false,
    barre: false,
  });
  const [employesSelectionnes, setEmployesSelectionnes] = useState([]);
  const [tousSelectionnes, setTousSelectionnes] = useState(true);

  useEffect(() => {
    if (!cabinetId) return;
    fetch(`${API_BASE}/api/annonces?cabinet_id=${cabinetId}`)
      .then(r => r.json())
      .then(data => { if (data.annonces) setAnnonces(data.annonces); })
      .catch(() => {});
  }, [cabinetId]);

  const formEstModifie = form.titre || form.corps || form.sujet || form.pieceJointe;

  const handleFermerModal = () => {
    if (formEstModifie) {
      setAfficherConfirmation(true);
    } else {
      fermerTout();
    }
  };

  const fermerTout = () => {
    setAfficherModal(false);
    setAfficherConfirmation(false);
    setEtape(1);
    setForm({ titre: '', corps: '', auteur: userName || '', sujet: '', pieceJointe: null });
    setEmployesSelectionnes([]);
    setTousSelectionnes(true);
  };

  const handleIgnorer = () => {
    fermerTout();
  };

  const handleEnregistrerBrouillon = async () => {
    if (!form.titre) return;
    try {
      const res = await fetch(`${API_BASE}/api/annonces`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          cabinet_id: cabinetId,
          titre: form.titre,
          corps: form.corps,
          auteur: form.auteur,
          sujet: form.sujet,
          audience: [],
          statut: 'brouillon',
        }),
      });
      const data = await res.json();
      if (data.annonce) setAnnonces(prev => [...prev, data.annonce]);
    } catch {}
    fermerTout();
  };

  const handlePublier = async () => {
    if (!form.titre) return;
    const audience = tousSelectionnes
      ? (employes || []).map(e => e.id)
      : employesSelectionnes;
    try {
      const res = await fetch(`${API_BASE}/api/annonces`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          cabinet_id: cabinetId,
          titre: form.titre,
          corps: form.corps,
          auteur: form.auteur,
          sujet: form.sujet,
          audience,
          statut: 'publiee',
        }),
      });
      const data = await res.json();
      if (data.annonce) setAnnonces(prev => [...prev, data.annonce]);
    } catch {}
    fermerTout();
  };

  const handleSupprimer = async (id) => {
    try {
      await fetch(`${API_BASE}/api/annonces/${id}`, { method: 'DELETE' });
      setAnnonces(prev => prev.filter(a => a.id !== id));
    } catch {}
  };

  const handleFormatage = (type) => {
    setFormatage(prev => ({ ...prev, [type]: !prev[type] }));
  };

  const handleFichier = (e) => {
    const f = e.target.files[0];
    if (f) setForm(prev => ({ ...prev, pieceJointe: f }));
  };

  const handleDrop = (e) => {
    e.preventDefault();
    const f = e.dataTransfer.files[0];
    if (f) setForm(prev => ({ ...prev, pieceJointe: f }));
  };

  const toggleEmploye = (id) => {
    setEmployesSelectionnes(prev =>
      prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]
    );
    setTousSelectionnes(false);
  };

  const toggleTous = () => {
    if (tousSelectionnes) {
      setTousSelectionnes(false);
      setEmployesSelectionnes([]);
    } else {
      setTousSelectionnes(true);
      setEmployesSelectionnes((employes || []).map(e => e.id));
    }
  };

  const listeEmployes = employes || [];

  return (
    <div className="annonces-page">
      {annonces.length === 0 ? (
        <div className="annonces-vide">
          <div className="annonces-vide-icone">
            <span className="cicon cicon-megaphone"></span>
          </div>
          <h2>Cr&eacute;ez votre premi&egrave;re annonce</h2>
          <p>Partagez des mises &agrave; jour, des actualit&eacute;s et des &eacute;v&egrave;nements importants avec vos coll&egrave;gues</p>
          <button className="annonces-btn-ajouter" onClick={() => setAfficherModal(true)}>
            + Ajouter une annonce
          </button>
        </div>
      ) : (
        <div className="annonces-liste">
          <div className="annonces-liste-header">
            <h2>Annonces</h2>
            <button className="annonces-btn-ajouter" onClick={() => setAfficherModal(true)}>
              + Ajouter une annonce
            </button>
          </div>
          {annonces.map(a => (
            <div key={a.id} className="annonce-carte">
              <div className="annonce-carte-header">
                <span className="annonce-carte-avatar" style={{ backgroundColor: getCouleurAvatar(a.auteur) }}>
                  {getInitiales(a.auteur.split(' ')[0], a.auteur.split(' ').slice(1).join(' '))}
                </span>
                <div>
                  <strong>{a.titre}</strong>
                  <span className="annonce-carte-meta">
                    {a.auteur} &middot; {a.date}
                    {a.statut === 'brouillon' && <span className="annonce-badge-brouillon">Brouillon</span>}
                  </span>
                </div>
                <button
                  className="annonce-btn-supprimer"
                  title="Supprimer"
                  onClick={() => handleSupprimer(a.id)}
                >
                  <span className="cicon cicon-trash"></span>
                </button>
              </div>
              {a.corps && <p className="annonce-carte-corps">{a.corps}</p>}
            </div>
          ))}
        </div>
      )}

      {/* Modal Créer une annonce */}
      {afficherModal && (
        <div className="modal-overlay" onClick={handleFermerModal}>
          <div className="annonce-modal" onClick={(e) => e.stopPropagation()}>
            <div className="annonce-modal-header">
              <h2>Cr&eacute;er une annonce</h2>
              <button className="annonce-modal-fermer" onClick={handleFermerModal}>&times;</button>
            </div>

            {/* Stepper */}
            <div className="annonce-stepper">
              <div className={`annonce-step ${etape >= 1 ? 'annonce-step-active' : ''}`}>
                <span className="annonce-step-num">1</span>
                <span>Cr&eacute;er une annonce</span>
              </div>
              <div className="annonce-step-line"></div>
              <div className={`annonce-step ${etape >= 2 ? 'annonce-step-active' : ''}`}>
                <span className="annonce-step-num">2</span>
                <span>Attribuer aux employ&eacute;s</span>
              </div>
            </div>

            <div className="annonce-modal-body">
              {etape === 1 && (
                <>
                  {/* Titre */}
                  <div className="annonce-champ">
                    <label>Titre</label>
                    <input
                      type="text"
                      className="annonce-input"
                      value={form.titre}
                      onChange={(e) => setForm(prev => ({ ...prev, titre: e.target.value }))}
                      autoFocus
                    />
                  </div>

                  {/* Corps avec barre d'outils */}
                  <div className="annonce-champ">
                    <label>Corps</label>
                    <div className="annonce-editeur">
                      <div className="annonce-editeur-toolbar">
                        <button className={`annonce-tb-btn ${formatage.gras ? 'annonce-tb-active' : ''}`} onClick={() => handleFormatage('gras')} title="Gras"><strong>B</strong></button>
                        <button className={`annonce-tb-btn ${formatage.italique ? 'annonce-tb-active' : ''}`} onClick={() => handleFormatage('italique')} title="Italique"><em>I</em></button>
                        <button className={`annonce-tb-btn ${formatage.souligne ? 'annonce-tb-active' : ''}`} onClick={() => handleFormatage('souligne')} title="Soulign&eacute;"><u>U</u></button>
                        <button className={`annonce-tb-btn ${formatage.barre ? 'annonce-tb-active' : ''}`} onClick={() => handleFormatage('barre')} title="Barr&eacute;"><s>S</s></button>
                        <span className="annonce-tb-sep"></span>
                        <button className="annonce-tb-btn" title="Titre 1">H<sub>1</sub></button>
                        <button className="annonce-tb-btn" title="Titre 2">H<sub>2</sub></button>
                        <span className="annonce-tb-sep"></span>
                        <button className="annonce-tb-btn" title="Liste &agrave; puces"><span className="cicon cicon-list"></span></button>
                        <button className="annonce-tb-btn" title="Liste num&eacute;rot&eacute;e"><span className="cicon cicon-list-ordered"></span></button>
                        <span className="annonce-tb-sep"></span>
                        <button className="annonce-tb-btn" title="Lien"><span className="cicon cicon-link"></span></button>
                        <button className="annonce-tb-btn" title="Couleur du texte">A</button>
                      </div>
                      <textarea
                        className="annonce-textarea"
                        value={form.corps}
                        onChange={(e) => setForm(prev => ({ ...prev, corps: e.target.value }))}
                        rows={6}
                      />
                    </div>
                  </div>

                  {/* Auteur */}
                  <div className="annonce-champ">
                    <label>Auteur</label>
                    <div className="annonce-auteur-select">
                      <span className="annonce-auteur-avatar" style={{ backgroundColor: getCouleurAvatar(form.auteur) }}>
                        {getInitiales(form.auteur.split(' ')[0], form.auteur.split(' ').slice(1).join(' '))}
                      </span>
                      <select
                        className="annonce-select"
                        value={form.auteur}
                        onChange={(e) => setForm(prev => ({ ...prev, auteur: e.target.value }))}
                      >
                        <option value={userName}>{userName}</option>
                        {listeEmployes.filter(e => `${e.prenom} ${e.nom}` !== userName).map(e => (
                          <option key={e.id} value={`${e.prenom} ${e.nom}`}>{e.prenom} {e.nom}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Sujet */}
                  <div className="annonce-champ">
                    <label>Sujet</label>
                    <select
                      className="annonce-select annonce-select-full"
                      value={form.sujet}
                      onChange={(e) => setForm(prev => ({ ...prev, sujet: e.target.value }))}
                    >
                      <option value=""></option>
                      <option value="general">G&eacute;n&eacute;ral</option>
                      <option value="rh">Ressources Humaines</option>
                      <option value="evenement">&Eacute;v&eacute;nement</option>
                      <option value="mise-a-jour">Mise &agrave; jour</option>
                      <option value="urgent">Urgent</option>
                    </select>
                  </div>

                  {/* Pièces jointes */}
                  <div className="annonce-champ">
                    <label>Pi&egrave;ces jointes</label>
                    <label
                      className={`annonce-upload-zone ${form.pieceJointe ? 'annonce-upload-ok' : ''}`}
                      onDragOver={(e) => { e.preventDefault(); }}
                      onDrop={handleDrop}
                    >
                      <input type="file" className="sr-only-input" accept="image/jpeg,image/png,image/gif" onChange={handleFichier} />
                      {form.pieceJointe ? (
                        <div className="annonce-upload-fichier">
                          <span className="cicon cicon-check" style={{ color: 'var(--couleur-primaire)' }}></span>
                          <span>{form.pieceJointe.name}</span>
                        </div>
                      ) : (
                        <>
                          <span className="cicon cicon-clip" style={{ color: 'var(--couleur-primaire)' }}></span>
                          <span className="annonce-upload-lien">D&eacute;poser les fichiers ici ou cliquer pour t&eacute;l&eacute;charger</span>
                          <p className="annonce-upload-info">Taille maximale du fichier : 25MB</p>
                          <p className="annonce-upload-info">Types de fichiers accept&eacute;s : jpg, png, gif</p>
                        </>
                      )}
                    </label>
                  </div>
                </>
              )}

              {etape === 2 && (
                <div className="annonce-audience">
                  <p className="annonce-audience-desc">S&eacute;lectionnez les employ&eacute;s qui recevront cette annonce :</p>
                  <label className="annonce-audience-item annonce-audience-tous">
                    <input type="checkbox" checked={tousSelectionnes} onChange={toggleTous} />
                    <strong>Tous les employ&eacute;s ({listeEmployes.length})</strong>
                  </label>
                  <div className="annonce-audience-liste">
                    {listeEmployes.map(e => (
                      <label key={e.id} className="annonce-audience-item">
                        <input
                          type="checkbox"
                          checked={tousSelectionnes || employesSelectionnes.includes(e.id)}
                          onChange={() => toggleEmploye(e.id)}
                        />
                        <span className="annonce-audience-avatar" style={{ backgroundColor: getCouleurAvatar((e.prenom || '') + (e.nom || '')) }}>
                          {getInitiales(e.prenom, e.nom)}
                        </span>
                        <span>{e.prenom} {(e.nom || '').toUpperCase()}</span>
                      </label>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Actions */}
            <div className="annonce-modal-footer">
              <button className="annonce-btn-annuler" onClick={handleFermerModal}>Annuler</button>
              <button className="annonce-btn-brouillon" onClick={handleEnregistrerBrouillon}>
                Enregistrer en tant que brouillon
              </button>
              {etape === 1 ? (
                <>
                  <button className="annonce-btn-brouillon">Aper&ccedil;u</button>
                  <button className="annonce-btn-audience" onClick={() => setEtape(2)}>
                    S&eacute;lectionner l'audience
                  </button>
                </>
              ) : (
                <>
                  <button className="annonce-btn-brouillon" onClick={() => setEtape(1)}>Retour</button>
                  <button className="annonce-btn-audience" onClick={handlePublier}>
                    Publier l'annonce
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Dialogue de confirmation */}
      {afficherConfirmation && (
        <div className="modal-overlay annonce-confirm-overlay" onClick={() => setAfficherConfirmation(false)}>
          <div className="annonce-confirm" onClick={(e) => e.stopPropagation()}>
            <h3>Voulez-vous enregistrer vos modifications ?</h3>
            <p>
              Cliquez sur &quot;Enregistrer comme brouillon&quot; pour conserver vos modifications
              ou sur &quot;Ignorer les modifications&quot; pour continuer sans enregistrer. Vous ne
              pourrez pas r&eacute;cup&eacute;rer les modifications ignor&eacute;es.
            </p>
            <div className="annonce-confirm-actions">
              <button className="annonce-btn-ignorer" onClick={handleIgnorer}>
                Ignorer les modifications
              </button>
              <button className="annonce-btn-audience" onClick={handleEnregistrerBrouillon}>
                Enregistrer en tant que brouillon
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default AnnoncesPage;
