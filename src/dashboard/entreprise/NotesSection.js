import React, { useState } from 'react';

// Section Notes du profil employe
function NotesSection() {
  const [notes, setNotes] = useState([]);
  const [afficherForm, setAfficherForm] = useState(false);
  const [nouvelleNote, setNouvelleNote] = useState({ titre: '', contenu: '', fichier: null });

  const ajouterNote = () => {
    if (!nouvelleNote.titre && !nouvelleNote.contenu) return;
    setNotes(prev => [...prev, {
      id: Date.now(),
      titre: nouvelleNote.titre,
      contenu: nouvelleNote.contenu,
      fichier: nouvelleNote.fichier ? nouvelleNote.fichier.name : null,
      date: new Date().toLocaleDateString('fr-FR'),
    }]);
    setNouvelleNote({ titre: '', contenu: '', fichier: null });
    setAfficherForm(false);
  };

  const supprimerNote = (id) => {
    setNotes(prev => prev.filter(n => n.id !== id));
  };

  return (
    <div className="profil-formulaire">
      <h3 className="section-titre">Notes</h3>
      <p className="section-description">
        Cette section permet de conserver des notes et des pi&egrave;ces jointes li&eacute;es aux employ&eacute;s.
        Les employ&eacute;s par d&eacute;faut n'ont pas acc&egrave;s &agrave; cette section, sauf autorisation explicite.
      </p>

      {!afficherForm && (
        <button className="btn-ajouter-note" onClick={() => setAfficherForm(true)}>
          <span className="btn-ajouter-note-icone"></span>
          Ajouter un nouveau
        </button>
      )}

      {afficherForm && (
        <div className="note-formulaire">
          <div className="profil-champ">
            <label>Titre</label>
            <input
              type="text"
              className="profil-input"
              value={nouvelleNote.titre}
              onChange={(e) => setNouvelleNote(prev => ({ ...prev, titre: e.target.value }))}
              placeholder="Titre de la note"
            />
          </div>
          <div className="profil-champ">
            <label>Contenu</label>
            <textarea
              className="profil-input profil-textarea"
              value={nouvelleNote.contenu}
              onChange={(e) => setNouvelleNote(prev => ({ ...prev, contenu: e.target.value }))}
              placeholder="Contenu de la note..."
              rows={4}
            />
          </div>
          <div className="profil-champ">
            <label>Pi&egrave;ce jointe (facultatif)</label>
            <input
              type="file"
              className="profil-input-file"
              onChange={(e) => setNouvelleNote(prev => ({ ...prev, fichier: e.target.files[0] || null }))}
            />
          </div>
          <div className="note-formulaire-actions">
            <button className="profil-btn-enregistrer" onClick={ajouterNote}>Enregistrer</button>
            <button className="profil-btn-outline" onClick={() => { setAfficherForm(false); setNouvelleNote({ titre: '', contenu: '', fichier: null }); }}>Annuler</button>
          </div>
        </div>
      )}

      {notes.length > 0 && (
        <div className="notes-liste">
          {notes.map(note => (
            <div key={note.id} className="note-carte">
              <div className="note-carte-header">
                <strong>{note.titre || 'Sans titre'}</strong>
                <span className="note-carte-date">{note.date}</span>
              </div>
              {note.contenu && <p className="note-carte-contenu">{note.contenu}</p>}
              {note.fichier && <span className="note-carte-fichier">{note.fichier}</span>}
              <button className="note-carte-supprimer" onClick={() => supprimerNote(note.id)}>&times;</button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default NotesSection;
