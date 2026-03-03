import React, { useState } from 'react';

function TachesSection({ employe }) {
  const [taches, setTaches] = useState([]);
  const [afficherModal, setAfficherModal] = useState(false);
  const nomComplet = employe ? `${employe.prenom || ''} ${(employe.nom || '').toUpperCase()}` : '';

  const [form, setForm] = useState({
    assignation: 'un',
    assigne_a: nomComplet,
    titre: '',
    description: '',
    date_limite: '',
    exiger_pj: false,
    notifier_termine: true,
    notifier_employe: true,
  });

  const handleChange = (champ, valeur) => {
    setForm(prev => ({ ...prev, [champ]: valeur }));
  };

  const handleAjouter = () => {
    if (!form.titre) return;
    setTaches(prev => [...prev, { id: Date.now(), ...form, statut: 'En cours' }]);
    setForm({
      assignation: 'un',
      assigne_a: nomComplet,
      titre: '',
      description: '',
      date_limite: '',
      exiger_pj: false,
      notifier_termine: true,
      notifier_employe: true,
    });
    setAfficherModal(false);
  };

  const handleSupprimer = (id) => {
    setTaches(prev => prev.filter(t => t.id !== id));
  };

  return (
    <div className="profil-formulaire">
      <h3 className="section-titre">T&acirc;ches</h3>

      <div className="documents-actions-bar">
        <button className="btn-telecharger-doc" onClick={() => setAfficherModal(true)}>
          + Ajouter une t&acirc;che
        </button>
      </div>

      {taches.length > 0 ? (
        <div className="documents-liste">
          {taches.map(t => (
            <div key={t.id} className="document-carte">
              <span className="document-carte-icone">&#9745;</span>
              <div className="document-carte-info">
                <strong>{t.titre}</strong>
                {t.description && <p>{t.description}</p>}
                {t.date_limite && <span className="document-carte-meta">&Eacute;ch&eacute;ance: {new Date(t.date_limite).toLocaleDateString('fr-FR')}</span>}
              </div>
              <button className="enfant-supprimer" onClick={() => handleSupprimer(t.id)}>&times;</button>
            </div>
          ))}
        </div>
      ) : (
        <div className="documents-vide">
          <p>Aucune t&acirc;che pour le moment.</p>
        </div>
      )}

      {afficherModal && (
        <div className="modal-overlay" onClick={() => setAfficherModal(false)}>
          <div className="modal-content modal-document" onClick={(e) => e.stopPropagation()}>
            <h2>Ajouter une t&acirc;che</h2>

            <div className="profil-champ">
              <label><strong>Attribuer une t&acirc;che &agrave; :</strong></label>
              <div className="profil-radio-groupe">
                <label className="profil-radio">
                  <input type="radio" name="assign_tache" checked={form.assignation === 'un'} onChange={() => handleChange('assignation', 'un')} />
                  Un employ&eacute; sp&eacute;cifique
                </label>
                <label className="profil-radio">
                  <input type="radio" name="assign_tache" checked={form.assignation === 'plusieurs'} onChange={() => handleChange('assignation', 'plusieurs')} />
                  Plusieurs employ&eacute;s
                </label>
              </div>
            </div>

            <div className="profil-champ">
              <label><strong>Assign&eacute; &agrave;</strong></label>
              <input className="profil-input" type="text" value={form.assigne_a} readOnly />
            </div>

            <div className="profil-champ">
              <label><strong>Titre *</strong></label>
              <input className="profil-input" type="text" value={form.titre} onChange={(e) => handleChange('titre', e.target.value)} />
            </div>

            <div className="profil-champ">
              <label><strong>Description (facultatif)</strong></label>
              <textarea className="profil-input profil-textarea" value={form.description} onChange={(e) => handleChange('description', e.target.value)} rows={3} />
            </div>

            <div className="profil-champ">
              <label><strong>Date limite (facultatif)</strong></label>
              <input className="profil-input profil-input-date" type="date" value={form.date_limite} onChange={(e) => handleChange('date_limite', e.target.value)} />
            </div>

            <div className="doc-options">
              <label className="doc-checkbox">
                <input type="checkbox" checked={form.exiger_pj} onChange={(e) => handleChange('exiger_pj', e.target.checked)} />
                Exiger une pi&egrave;ce jointe
              </label>
              <label className="doc-checkbox">
                <input type="checkbox" checked={form.notifier_termine} onChange={(e) => handleChange('notifier_termine', e.target.checked)} />
                M'avertir par e-mail lorsque cette t&acirc;che est termin&eacute;e
              </label>
              <label className="doc-checkbox">
                <input type="checkbox" checked={form.notifier_employe} onChange={(e) => handleChange('notifier_employe', e.target.checked)} />
                Aviser l'employ&eacute; par e-mail
              </label>
            </div>

            <div className="modal-doc-actions">
              <button className="btn-modal-fermer" onClick={() => setAfficherModal(false)}>Annuler</button>
              <button className="btn-modal-telecharger" disabled={!form.titre} onClick={handleAjouter}>Ajouter</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default TachesSection;
