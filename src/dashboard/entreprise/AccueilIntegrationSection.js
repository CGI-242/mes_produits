import React, { useState } from 'react';

function AccueilIntegrationSection({ employe }) {
  const [taches, setTaches] = useState([]);
  const [afficherModalFlux, setAfficherModalFlux] = useState(false);
  const [afficherModalTache, setAfficherModalTache] = useState(false);
  const prenom = employe?.prenom || '';

  const [form, setForm] = useState({
    tache_select: '',
    titre: '',
    description: '',
    nom_lien: '',
    url_lien: '',
    exiger_pj: false,
    assigne_a: 'employe',
    duree: '30',
  });

  const handleChange = (champ, valeur) => {
    setForm(prev => ({ ...prev, [champ]: valeur }));
  };

  const handleAjouter = () => {
    if (!form.titre) return;
    setTaches(prev => [...prev, { id: Date.now(), ...form }]);
    setForm({
      tache_select: '',
      titre: '',
      description: '',
      nom_lien: '',
      url_lien: '',
      exiger_pj: false,
      assigne_a: 'employe',
      duree: '30',
    });
    setAfficherModalTache(false);
  };

  const handleSupprimer = (id) => {
    setTaches(prev => prev.filter(t => t.id !== id));
  };

  const placeholders = '[employee_full_name] [employee_first_name] [employee_last_name] [employee_start_date] [employee_position] [employee_direct_manager]';

  return (
    <div className="profil-formulaire">
      <h3 className="section-titre">Accueil et int&eacute;gration</h3>
      <p className="section-sous-titre">G&eacute;rer les t&acirc;ches d'accueil et d'int&eacute;gration pour {prenom}</p>

      <div className="documents-actions-bar">
        <button className="btn-telecharger-doc" onClick={() => setAfficherModalFlux(true)}>
          + Ajouter un flux de travail
        </button>
        <button className="btn-creer-doc-signer" onClick={() => setAfficherModalTache(true)}>
          + Ajouter une t&acirc;che
        </button>
      </div>

      {taches.length > 0 && (
        <div className="documents-liste">
          {taches.map(t => (
            <div key={t.id} className="document-carte">
              <span className="document-carte-icone">&#9745;</span>
              <div className="document-carte-info">
                <strong>{t.titre}</strong>
                {t.description && <p>{t.description}</p>}
                <span className="document-carte-meta">Dur&eacute;e: {t.duree} jours</span>
              </div>
              <button className="enfant-supprimer" onClick={() => handleSupprimer(t.id)}>&times;</button>
            </div>
          ))}
        </div>
      )}

      {taches.length === 0 && (
        <div className="documents-vide">
          <p>Aucune t&acirc;che d'int&eacute;gration pour le moment.</p>
        </div>
      )}

      {/* Modal Flux de travail */}
      {afficherModalFlux && (
        <div className="modal-overlay" onClick={() => setAfficherModalFlux(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <h2>Ajouter un flux de travail</h2>
            <div className="section-info-message">
              Il n'y a pas encore de flux de travail configur&eacute;. Allez dans Param&egrave;tres &gt; Accueil et int&eacute;gration &gt; Flux de travail pour cr&eacute;er le premier.
            </div>
            <div className="modal-doc-actions">
              <button className="btn-modal-fermer" onClick={() => setAfficherModalFlux(false)}>Fermer</button>
            </div>
          </div>
        </div>
      )}

      {/* Modal Tache accueil */}
      {afficherModalTache && (
        <div className="modal-overlay" onClick={() => setAfficherModalTache(false)}>
          <div className="modal-content modal-document" onClick={(e) => e.stopPropagation()}>
            <h2>Ajouter une t&acirc;che d'accueil et int&eacute;gration</h2>

            <div className="profil-champ">
              <label><strong>T&acirc;che</strong></label>
              <select className="profil-select" value={form.tache_select} onChange={(e) => handleChange('tache_select', e.target.value)}>
                <option value="">S&eacute;lectionner une t&acirc;che ou en cr&eacute;er une nouvelle</option>
              </select>
            </div>

            <div className="profil-champ">
              <label><strong>Titre *</strong></label>
              <input className="profil-input" type="text" value={form.titre} onChange={(e) => handleChange('titre', e.target.value)} />
              <p className="section-vide-texte" style={{ fontSize: 11, marginTop: 4 }}>{placeholders}</p>
            </div>

            <div className="profil-champ">
              <label><strong>Description (facultatif)</strong></label>
              <textarea className="profil-input profil-textarea" value={form.description} onChange={(e) => handleChange('description', e.target.value)} rows={3} />
              <p className="section-vide-texte" style={{ fontSize: 11, marginTop: 4 }}>{placeholders}</p>
            </div>

            <div className="profil-champ">
              <label><strong>Nom du lien</strong></label>
              <input className="profil-input" type="text" value={form.nom_lien} onChange={(e) => handleChange('nom_lien', e.target.value)} />
            </div>

            <div className="profil-champ">
              <label><strong>URL du lien</strong></label>
              <input className="profil-input" type="text" value={form.url_lien} onChange={(e) => handleChange('url_lien', e.target.value)} />
            </div>

            <div className="doc-options">
              <label className="doc-checkbox">
                <input type="checkbox" checked={form.exiger_pj} onChange={(e) => handleChange('exiger_pj', e.target.checked)} />
                Exiger une pi&egrave;ce jointe
              </label>
            </div>

            <div className="profil-champ">
              <label><strong>Assign&eacute; &agrave;</strong></label>
              <select className="profil-select" value={form.assigne_a} onChange={(e) => handleChange('assigne_a', e.target.value)}>
                <option value="employe">Employ&eacute;s eux-m&ecirc;mes</option>
                <option value="manager">Responsable direct</option>
                <option value="mentor">Mentor</option>
              </select>
            </div>

            <div className="profil-champ">
              <label><strong>Dur&eacute;e de la t&acirc;che (en jours)</strong></label>
              <input className="profil-input" type="number" value={form.duree} onChange={(e) => handleChange('duree', e.target.value)} />
              <p className="section-vide-texte">Indiquez le nombre de jours pour r&eacute;aliser les t&acirc;ches d'int&eacute;gration.</p>
            </div>

            <div className="modal-doc-actions">
              <button className="btn-modal-fermer" onClick={() => setAfficherModalTache(false)}>Annuler</button>
              <button className="btn-modal-telecharger" disabled={!form.titre} onClick={handleAjouter}>Attribuer une t&acirc;che</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default AccueilIntegrationSection;
