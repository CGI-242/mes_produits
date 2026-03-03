import React, { useState, useRef } from 'react';

// Assistant 4 etapes pour creer un document a signer
function SignDocumentWizard({ employe, employes, onClose, onTermine }) {
  const [etape, setEtape] = useState(1);
  const [fichier, setFichier] = useState(null);
  const [modeSignature, setModeSignature] = useState('meme'); // 'meme' ou 'copie'
  const [destinataires, setDestinataires] = useState(
    employe ? [{ id: Date.now(), employe_id: employe.id, nom: `${employe.prenom || ''} ${(employe.nom || '').toUpperCase()}` }] : []
  );
  const [ordreSignature, setOrdreSignature] = useState(false);
  const [champsPlaces, setChampsPlaces] = useState([]);
  const [messageEmail, setMessageEmail] = useState('');
  const [dateExpiration, setDateExpiration] = useState(() => {
    const d = new Date();
    d.setMonth(d.getMonth() + 1);
    return d.toISOString().substring(0, 10);
  });
  const [envoye, setEnvoye] = useState(false);
  const fileInputRef = useRef(null);
  const documentRef = useRef(null);

  const nomEmploye = employe ? `${employe.prenom || ''} ${(employe.nom || '').toUpperCase()}` : '';

  // Etiquettes des etapes
  const etapes = [
    { num: 1, label: 'Choisissez un document' },
    { num: 2, label: 'Choisissez les destinataires' },
    { num: 3, label: 'Pr\u00e9parer le document' },
    { num: 4, label: 'Envoyer' },
  ];

  const handleFichier = (e) => {
    const f = e.target.files[0];
    if (f) setFichier(f);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    const f = e.dataTransfer.files[0];
    if (f) setFichier(f);
  };

  const ajouterDestinataire = () => {
    setDestinataires(prev => [...prev, { id: Date.now(), employe_id: '', nom: '' }]);
  };

  const modifierDestinataire = (id, valeur) => {
    setDestinataires(prev => prev.map(d => {
      if (d.id === id) {
        const emp = (employes || []).find(e => String(e.id) === String(valeur));
        return {
          ...d,
          employe_id: valeur,
          nom: emp ? `${emp.prenom || ''} ${(emp.nom || '').toUpperCase()}` : '',
        };
      }
      return d;
    }));
  };

  const supprimerDestinataire = (id) => {
    setDestinataires(prev => prev.filter(d => d.id !== id));
  };

  // Ajouter un champ sur le document (etape 3)
  const ajouterChamp = (type) => {
    setChampsPlaces(prev => [...prev, {
      id: Date.now(),
      type,
      x: 200,
      y: 300 + prev.length * 80,
      destinataire: destinataires[0]?.nom || '',
      requis: true,
      taille: 'Moyenne',
    }]);
  };

  const supprimerChamp = (id) => {
    setChampsPlaces(prev => prev.filter(c => c.id !== id));
  };

  const handleEnvoyer = () => {
    setEnvoye(true);
  };

  const handleRetourDocuments = () => {
    if (onTermine) onTermine();
    if (onClose) onClose();
  };

  // Page de succes
  if (envoye) {
    return (
      <div className="wizard-overlay">
        <div className="wizard-succes">
          <div className="wizard-succes-illustration">
            <svg width="180" height="140" viewBox="0 0 180 140">
              <rect x="60" y="80" width="60" height="50" rx="4" fill="#e0e0e0" />
              <polyline points="50,90 90,60 130,90" fill="none" stroke="#00815d" strokeWidth="6" />
              <circle cx="100" cy="30" r="8" fill="#cc3333" />
              <line x1="130" y1="50" x2="150" y2="70" stroke="#cc3333" strokeWidth="4" />
            </svg>
          </div>
          <h2>Votre document a &eacute;t&eacute; envoy&eacute; !</h2>
          <p>Vous pouvez v&eacute;rifier l'&eacute;tat de vos signatures dans la section Documents.</p>
          <div className="wizard-succes-actions">
            <button className="btn-creer-autre" onClick={() => { setEnvoye(false); setEtape(1); setFichier(null); setChampsPlaces([]); setMessageEmail(''); }}>
              Cr&eacute;er un autre
            </button>
            <button className="btn-retour-documents" onClick={handleRetourDocuments}>
              Retour aux documents
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="wizard-overlay">
      <div className="wizard-container">
        {/* Header avec stepper */}
        <div className="wizard-header">
          <h2 className="wizard-titre">Cr&eacute;er un document &agrave; signer</h2>
          <div className="wizard-stepper">
            {etapes.map((e, i) => (
              <div key={e.num} className="wizard-step-item">
                <span className={`wizard-step-num ${etape > e.num ? 'wizard-step-done' : ''} ${etape === e.num ? 'wizard-step-active' : ''}`}>
                  {etape > e.num ? '\u2713' : e.num}
                </span>
                <span className={`wizard-step-label ${etape === e.num ? 'wizard-step-label-active' : ''}`}>{e.label}</span>
                {i < etapes.length - 1 && <span className="wizard-step-line"></span>}
              </div>
            ))}
          </div>
          <button className="wizard-close" onClick={onClose}>&times;</button>
        </div>

        {/* Contenu */}
        <div className="wizard-body">

          {/* Etape 1 : Choisir un document */}
          {etape === 1 && (
            <div className="wizard-etape">
              <h3>T&eacute;l&eacute;chargez un document pour commencer</h3>
              <div
                className="wizard-upload-zone"
                onDragOver={(e) => e.preventDefault()}
                onDrop={handleDrop}
                onClick={() => fileInputRef.current?.click()}
              >
                <input ref={fileInputRef} type="file" accept=".docx,.pdf" style={{ display: 'none' }} onChange={handleFichier} />
                <div className="wizard-upload-icone">
                  <svg width="60" height="60" viewBox="0 0 60 60">
                    <rect x="15" y="8" width="25" height="32" rx="3" fill="#ccc" />
                    <rect x="22" y="5" width="20" height="6" rx="2" fill="#aaa" />
                    <rect x="28" y="28" width="16" height="16" rx="2" fill="#999" />
                    <line x1="36" y1="32" x2="36" y2="40" stroke="white" strokeWidth="2" />
                    <line x1="32" y1="36" x2="40" y2="36" stroke="white" strokeWidth="2" />
                  </svg>
                </div>
                <span className="wizard-upload-lien">
                  <span className="upload-icone-clip">&#128206;</span> D&eacute;poser les fichiers ici ou cliquer pour t&eacute;l&eacute;charger
                </span>
                {fichier && <p className="wizard-upload-nom">{fichier.name}</p>}
                <p className="wizard-upload-info">Taille maximale du fichier : 25 MB</p>
                <p className="wizard-upload-info">Types de fichiers accept&eacute;s : docx, pdf</p>
              </div>
            </div>
          )}

          {/* Etape 2 : Choisir les destinataires */}
          {etape === 2 && (
            <div className="wizard-etape">
              <div className="wizard-section">
                <h3><span className="wizard-section-icone">&#128196;</span> Comment ce document doit-il &ecirc;tre sign&eacute; ?</h3>
                <div className="profil-radio-groupe">
                  <label className="profil-radio">
                    <input
                      type="radio"
                      name="mode_signature"
                      checked={modeSignature === 'meme'}
                      onChange={() => setModeSignature('meme')}
                    />
                    Les destinataires signent tous le m&ecirc;me document <span className="info-icon">&#9432;</span>
                  </label>
                  <label className="profil-radio">
                    <input
                      type="radio"
                      name="mode_signature"
                      checked={modeSignature === 'copie'}
                      onChange={() => setModeSignature('copie')}
                    />
                    Les destinataires signent leur propre copie du document <span className="info-icon">&#9432;</span>
                  </label>
                </div>
              </div>

              <div className="wizard-section">
                <div className="wizard-section-header">
                  <h3><span className="wizard-section-icone">&#128101;</span> Qui doit signer ce document ?</h3>
                  <label className="doc-checkbox">
                    <input
                      type="checkbox"
                      checked={ordreSignature}
                      onChange={(e) => setOrdreSignature(e.target.checked)}
                    />
                    D&eacute;finir un ordre de signature
                  </label>
                </div>

                {destinataires.map(dest => (
                  <div key={dest.id} className="wizard-destinataire-carte">
                    <label className="wizard-dest-label">S&eacute;lectionner un employ&eacute;</label>
                    <div className="wizard-dest-row">
                      <select
                        className="profil-select"
                        value={dest.employe_id}
                        onChange={(e) => modifierDestinataire(dest.id, e.target.value)}
                      >
                        <option value="">{dest.nom || 'Choisir...'}</option>
                        {(employes || []).map(emp => (
                          <option key={emp.id} value={emp.id}>
                            {emp.prenom} {(emp.nom || '').toUpperCase()}
                          </option>
                        ))}
                      </select>
                      {destinataires.length > 1 && (
                        <button className="enfant-supprimer" onClick={() => supprimerDestinataire(dest.id)}>&times;</button>
                      )}
                    </div>
                  </div>
                ))}

                <button className="btn-ajouter-destinataire" onClick={ajouterDestinataire}>
                  Ajouter un destinataire
                </button>
              </div>
            </div>
          )}

          {/* Etape 3 : Preparer le document */}
          {etape === 3 && (
            <div className="wizard-etape wizard-etape-preparer">
              <div className="wizard-preparer-toolbar">
                <button className="wizard-undo" title="Annuler">&#8630;</button>
                <button className="wizard-redo" title="R&eacute;tablir">&#8631;</button>
                <span className="wizard-page-info">Page 1 of 1</span>
              </div>
              <div className="wizard-preparer-layout">
                <div className="wizard-document-preview" ref={documentRef}>
                  <div className="wizard-document-page">
                    {champsPlaces.map(champ => (
                      <div
                        key={champ.id}
                        className="wizard-champ-place"
                        style={{ top: champ.y, left: champ.x }}
                      >
                        <span className="wizard-champ-contenu">
                          {champ.type === 'signature' && `Signature: ${champ.destinataire}`}
                          {champ.type === 'initiales' && `${champ.destinataire.split(' ').map(n => n[0]).join('').substring(0, 2)}`}
                          {champ.type === 'date' && 'Date'}
                          {champ.type === 'texte' && 'Texte libre'}
                        </span>
                        <button className="wizard-champ-supprimer" onClick={() => supprimerChamp(champ.id)}>&times;</button>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="wizard-champs-panel">
                  <p className="wizard-champs-titre">Faites glisser et d&eacute;posez les champs &agrave; ins&eacute;rer</p>
                  <button className="wizard-champ-btn" onClick={() => ajouterChamp('signature')}>
                    <span className="wizard-champ-icone">&#10083;</span> Signature
                  </button>
                  <button className="wizard-champ-btn" onClick={() => ajouterChamp('initiales')}>
                    <span className="wizard-champ-icone">&#9998;</span> Initials
                  </button>
                  <button className="wizard-champ-btn" onClick={() => ajouterChamp('date')}>
                    <span className="wizard-champ-icone">&#128197;</span> Date
                  </button>
                  <button className="wizard-champ-btn" onClick={() => ajouterChamp('texte')}>
                    <span className="wizard-champ-icone">T</span> Free text
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Etape 4 : Envoyer */}
          {etape === 4 && (
            <div className="wizard-etape">
              <h3><span className="wizard-section-icone">&#9993;</span> Que doit dire l'e-mail ?</h3>
              <div className="wizard-envoi-carte">
                <div className="wizard-envoi-dest">
                  <span className="wizard-envoi-label">Envoi d'un e-mail &agrave;</span>
                  <div className="wizard-envoi-dest-info">
                    <span className="wizard-envoi-avatar">
                      {destinataires[0]?.nom?.split(' ').map(n => n[0]).join('').substring(0, 2) || 'XX'}
                    </span>
                    <span>{destinataires[0]?.nom || nomEmploye}</span>
                  </div>
                </div>

                <div className="profil-champ">
                  <label>Message &eacute;lectronique</label>
                  <div className="wizard-editeur-toolbar">
                    <button title="Gras"><strong>B</strong></button>
                    <button title="Italique"><em>I</em></button>
                    <button title="Souligner"><u>U</u></button>
                    <button title="Barrer"><s>S</s></button>
                    <button title="H1">H1</button>
                    <button title="H2">H2</button>
                    <button title="Liste ordonn&eacute;e">&#9776;</button>
                    <button title="Liste">&#8226;</button>
                    <button title="Effacer formatage">Tx</button>
                    <button title="Lien">&#128279;</button>
                    <button title="Couleur texte">A</button>
                    <button title="Surligner">A&#772;</button>
                  </div>
                  <textarea
                    className="profil-input profil-textarea wizard-message-input"
                    value={messageEmail}
                    onChange={(e) => setMessageEmail(e.target.value)}
                    rows={6}
                    placeholder="Saisissez votre message ici..."
                  />
                </div>

                <div className="profil-champ">
                  <label>Le document expire le <span className="info-icon">&#9432;</span></label>
                  <input
                    type="date"
                    className="profil-input profil-input-date"
                    value={dateExpiration}
                    onChange={(e) => setDateExpiration(e.target.value)}
                  />
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="wizard-footer">
          {etape > 1 && (
            <button className="btn-wizard-retour" onClick={() => setEtape(etape - 1)}>Retour</button>
          )}
          <div className="wizard-footer-right">
            <button className="btn-wizard-aide">&#9432; Besoin d'aide ?</button>
            {etape < 4 && (
              <button
                className="btn-wizard-continuer"
                disabled={etape === 1 && !fichier}
                onClick={() => setEtape(etape + 1)}
              >
                Continuer
              </button>
            )}
            {etape === 4 && (
              <button className="btn-wizard-envoyer" onClick={handleEnvoyer}>
                Envoyer le document
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default SignDocumentWizard;
