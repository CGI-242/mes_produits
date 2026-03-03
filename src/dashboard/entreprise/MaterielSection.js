import React, { useState } from 'react';

function MaterielSection({ employe }) {
  const [materiels, setMateriels] = useState([]);
  const [afficherModal, setAfficherModal] = useState(false);
  const [form, setForm] = useState({
    nom: '',
    categorie: '',
    description: '',
    numero_appareil: '',
    numero_serie: '',
    date: new Date().toISOString().substring(0, 10),
    commentaires: '',
    notifier: true,
  });

  const handleChange = (champ, valeur) => {
    setForm(prev => ({ ...prev, [champ]: valeur }));
  };

  const handleEnregistrer = () => {
    if (!form.nom) return;
    setMateriels(prev => [...prev, { id: Date.now(), ...form }]);
    setForm({
      nom: '',
      categorie: '',
      description: '',
      numero_appareil: '',
      numero_serie: '',
      date: new Date().toISOString().substring(0, 10),
      commentaires: '',
      notifier: true,
    });
    setAfficherModal(false);
  };

  const handleSupprimer = (id) => {
    setMateriels(prev => prev.filter(m => m.id !== id));
  };

  return (
    <div className="profil-formulaire">
      <h3 className="section-titre">Mat&eacute;riel</h3>

      <div className="documents-actions-bar">
        <button className="btn-telecharger-doc" onClick={() => setAfficherModal(true)}>
          &#127873; Donner du mat&eacute;riel
        </button>
      </div>

      {materiels.length > 0 ? (
        <div className="documents-liste">
          {materiels.map(m => (
            <div key={m.id} className="document-carte">
              <span className="document-carte-icone">&#128187;</span>
              <div className="document-carte-info">
                <strong>{m.nom}</strong>
                {m.categorie && <p>Cat&eacute;gorie: {m.categorie}</p>}
                {m.numero_serie && <p>S/N: {m.numero_serie}</p>}
                <span className="document-carte-meta">{new Date(m.date).toLocaleDateString('fr-FR')}</span>
              </div>
              <button className="enfant-supprimer" onClick={() => handleSupprimer(m.id)}>&times;</button>
            </div>
          ))}
        </div>
      ) : (
        <div className="documents-vide">
          <p>Aucun mat&eacute;riel attribu&eacute; pour le moment.</p>
        </div>
      )}

      {afficherModal && (
        <div className="modal-overlay" onClick={() => setAfficherModal(false)}>
          <div className="modal-content modal-document" onClick={(e) => e.stopPropagation()}>
            <h2>Ajouter un nouveau mat&eacute;riel et l'affecter &agrave; un employ&eacute;</h2>

            <div className="profil-champ">
              <label><strong>Nom de l'appareil</strong></label>
              <input className="profil-input" type="text" value={form.nom} onChange={(e) => handleChange('nom', e.target.value)} />
            </div>

            <div className="profil-champ">
              <label><strong>Cat&eacute;gorie</strong></label>
              <select className="profil-select" value={form.categorie} onChange={(e) => handleChange('categorie', e.target.value)}>
                <option value="">Aucune cat&eacute;gorie attribu&eacute;e</option>
                <option>Ordinateur portable</option>
                <option>T&eacute;l&eacute;phone</option>
                <option>Accessoire</option>
                <option>V&eacute;hicule</option>
                <option>Autre</option>
              </select>
            </div>

            <div className="profil-champ">
              <label><strong>Description</strong></label>
              <textarea className="profil-input profil-textarea" value={form.description} onChange={(e) => handleChange('description', e.target.value)} rows={3} />
            </div>

            <div className="profil-champ">
              <label><strong>Num&eacute;ro d'appareil</strong> <span className="info-icon">&#9432;</span></label>
              <input className="profil-input" type="text" value={form.numero_appareil} onChange={(e) => handleChange('numero_appareil', e.target.value)} />
            </div>

            <div className="profil-champ">
              <label><strong>Num&eacute;ro de s&eacute;rie</strong></label>
              <input className="profil-input" type="text" value={form.numero_serie} onChange={(e) => handleChange('numero_serie', e.target.value)} />
            </div>

            <div className="profil-champ">
              <label><strong>Date</strong></label>
              <input className="profil-input profil-input-date" type="date" value={form.date} onChange={(e) => handleChange('date', e.target.value)} />
            </div>

            <div className="profil-champ">
              <label><strong>Commentaires</strong></label>
              <textarea className="profil-input profil-textarea" value={form.commentaires} onChange={(e) => handleChange('commentaires', e.target.value)} rows={3} />
            </div>

            <div className="doc-options">
              <label className="doc-checkbox">
                <input type="checkbox" checked={form.notifier} onChange={(e) => handleChange('notifier', e.target.checked)} />
                Aviser l'employ&eacute; par e-mail
              </label>
            </div>

            <div className="modal-doc-actions">
              <button className="btn-modal-fermer" onClick={() => setAfficherModal(false)}>Annuler</button>
              <button className="btn-modal-telecharger" disabled={!form.nom} onClick={handleEnregistrer}>
                Enregistrer et donner
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default MaterielSection;
