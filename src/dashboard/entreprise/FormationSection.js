import React, { useState } from 'react';

function FormationSection({ employe }) {
  const [formations, setFormations] = useState([]);
  const [afficherModal, setAfficherModal] = useState(false);
  const nomComplet = employe ? `${employe.prenom || ''} ${(employe.nom || '').toUpperCase()}` : '';

  const [form, setForm] = useState({
    assignation: 'un',
    assigne_a: nomComplet,
    nom: '',
    details: '',
    format: '',
    type_paiement: '',
    cout: '',
    type_date: 'unique',
    date_echeance: new Date().toISOString().substring(0, 10),
    expiration: false,
    date_expiration: '',
    fichier: null,
    exiger_preuve: false,
    notifier: true,
  });

  const handleChange = (champ, valeur) => {
    setForm(prev => ({ ...prev, [champ]: valeur }));
  };

  const handleEnregistrer = () => {
    if (!form.nom) return;
    setFormations(prev => [...prev, { id: Date.now(), ...form }]);
    setForm({
      assignation: 'un',
      assigne_a: nomComplet,
      nom: '',
      details: '',
      format: '',
      type_paiement: '',
      cout: '',
      type_date: 'unique',
      date_echeance: new Date().toISOString().substring(0, 10),
      expiration: false,
      date_expiration: '',
      fichier: null,
      exiger_preuve: false,
      notifier: true,
    });
    setAfficherModal(false);
  };

  const handleSupprimer = (id) => {
    setFormations(prev => prev.filter(f => f.id !== id));
  };

  return (
    <div className="profil-formulaire">
      <h3 className="section-titre">Formation</h3>
      <p className="section-sous-titre">Suivre une formation pour acqu&eacute;rir des connaissances et de nouvelles comp&eacute;tences.</p>

      {/* Sous-section : Votre formation */}
      <div className="section-carte">
        <div className="section-carte-header">
          <div className="section-carte-icone-rond">
            <svg width="24" height="24" viewBox="0 0 24 24"><path d="M12 4a4 4 0 100 8 4 4 0 000-8zm0 10c-4.42 0-8 1.79-8 4v2h16v-2c0-2.21-3.58-4-8-4z" fill="white"/></svg>
          </div>
          <div>
            <h4>Votre formation appara&icirc;tra ici</h4>
            <p>Vous n'avez pas de formation r&eacute;serv&eacute;e.</p>
          </div>
        </div>
        <button className="btn-telecharger-doc" onClick={() => setAfficherModal(true)}>
          + Ajouter une formation
        </button>
      </div>

      {formations.length > 0 && (
        <div className="documents-liste" style={{ marginTop: 16 }}>
          {formations.map(f => (
            <div key={f.id} className="document-carte">
              <span className="document-carte-icone">&#127891;</span>
              <div className="document-carte-info">
                <strong>{f.nom}</strong>
                {f.format && <p>Format: {f.format}</p>}
                <span className="document-carte-meta">&Eacute;ch&eacute;ance: {new Date(f.date_echeance).toLocaleDateString('fr-FR')}</span>
              </div>
              <button className="enfant-supprimer" onClick={() => handleSupprimer(f.id)}>&times;</button>
            </div>
          ))}
        </div>
      )}

      {/* Sous-section : Evenements */}
      <div className="section-carte" style={{ marginTop: 20 }}>
        <div className="section-carte-header">
          <div className="section-carte-icone-rond">
            <svg width="24" height="24" viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="18" rx="2" fill="none" stroke="white" strokeWidth="2"/><line x1="3" y1="10" x2="21" y2="10" stroke="white" strokeWidth="2"/><line x1="8" y1="2" x2="8" y2="6" stroke="white" strokeWidth="2"/><line x1="16" y1="2" x2="16" y2="6" stroke="white" strokeWidth="2"/></svg>
          </div>
          <div>
            <h4>&Eacute;v&eacute;nements de formation</h4>
            <p>Vos &eacute;v&eacute;nements de formation appara&icirc;tront ici.</p>
            <p className="section-vide-texte">Vous n'avez pas d'&eacute;v&eacute;nements de formation r&eacute;serv&eacute;s.</p>
          </div>
        </div>
      </div>

      {/* Modal Nouvelle formation */}
      {afficherModal && (
        <div className="modal-overlay" onClick={() => setAfficherModal(false)}>
          <div className="modal-content modal-document" onClick={(e) => e.stopPropagation()}>
            <h2>Nouvelle formation</h2>

            <div className="profil-champ">
              <label><strong>Attribuer cette formation &agrave; :</strong></label>
              <div className="profil-radio-groupe">
                <label className="profil-radio">
                  <input type="radio" name="assign_formation" checked={form.assignation === 'un'} onChange={() => handleChange('assignation', 'un')} />
                  Un employ&eacute; sp&eacute;cifique
                </label>
                <label className="profil-radio">
                  <input type="radio" name="assign_formation" checked={form.assignation === 'plusieurs'} onChange={() => handleChange('assignation', 'plusieurs')} />
                  Plusieurs employ&eacute;s
                </label>
              </div>
            </div>

            <div className="profil-champ">
              <label><strong>Assign&eacute;e &agrave; :</strong></label>
              <input className="profil-input" type="text" value={form.assigne_a} readOnly />
            </div>

            <div className="profil-champ">
              <label><strong>Nom de la formation *</strong></label>
              <input className="profil-input" type="text" value={form.nom} onChange={(e) => handleChange('nom', e.target.value)} />
            </div>

            <div className="profil-champ">
              <label><strong>D&eacute;tails de la formation (facultatif)</strong></label>
              <textarea className="profil-input profil-textarea" value={form.details} onChange={(e) => handleChange('details', e.target.value)} rows={4} />
            </div>

            <div className="profil-champ">
              <label><strong>Format de la formation</strong></label>
              <select className="profil-select" value={form.format} onChange={(e) => handleChange('format', e.target.value)}>
                <option value="">S&eacute;lectionner...</option>
                <option>En ligne</option>
                <option>Pr&eacute;sentiel</option>
                <option>Mixte</option>
              </select>
            </div>

            <div className="profil-champ">
              <label><strong>Type de paiement</strong></label>
              <select className="profil-select" value={form.type_paiement} onChange={(e) => handleChange('type_paiement', e.target.value)}>
                <option value="">S&eacute;lectionner...</option>
                <option>Gratuit</option>
                <option>Payant</option>
                <option>Rembours&eacute;</option>
              </select>
            </div>

            <div className="profil-champ">
              <label><strong>Co&ucirc;t</strong></label>
              <input className="profil-input" type="number" value={form.cout} onChange={(e) => handleChange('cout', e.target.value)} />
            </div>

            <div className="profil-champ">
              <label><strong>Date de formation :</strong></label>
              <p className="section-vide-texte">Fixez une date &agrave; laquelle cette formation doit &ecirc;tre termin&eacute;e.</p>
              <div className="profil-radio-groupe">
                <label className="profil-radio">
                  <input type="radio" name="type_date_formation" checked={form.type_date === 'unique'} onChange={() => handleChange('type_date', 'unique')} />
                  Date unique
                </label>
                <label className="profil-radio">
                  <input type="radio" name="type_date_formation" checked={form.type_date === 'multiples'} onChange={() => handleChange('type_date', 'multiples')} />
                  Dates multiples
                </label>
              </div>
            </div>

            <div className="profil-champ">
              <label><strong>Date d'&eacute;ch&eacute;ance de la formation</strong></label>
              <input className="profil-input profil-input-date" type="date" value={form.date_echeance} onChange={(e) => handleChange('date_echeance', e.target.value)} />
            </div>

            <div className="doc-options">
              <label className="doc-checkbox">
                <input type="checkbox" checked={form.exiger_preuve} onChange={(e) => handleChange('exiger_preuve', e.target.checked)} />
                Exiger une preuve de r&eacute;ussite une fois la formation termin&eacute;e
              </label>
              <label className="doc-checkbox">
                <input type="checkbox" checked={form.notifier} onChange={(e) => handleChange('notifier', e.target.checked)} />
                Envoyer un e-mail de notification &agrave; l'employ&eacute; concernant cette formation.
              </label>
            </div>

            <div className="modal-doc-actions">
              <button className="btn-modal-fermer" onClick={() => setAfficherModal(false)}>Annuler</button>
              <button className="btn-modal-telecharger" disabled={!form.nom} onClick={handleEnregistrer}>Enregistrer</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default FormationSection;
