import React, { useState } from 'react';

function RemunerationSection() {
  const [remunerations, setRemunerations] = useState([]);
  const [afficherModal, setAfficherModal] = useState(false);
  const [form, setForm] = useState({
    date_debut: '2026-01-01',
    type: 'Salary',
    montant: '0',
    devise: 'EUR - Euro',
    periode: 'Mensuel',
    raison: 'Annual salary increase',
    commentaires: '',
  });

  const handleChange = (champ, valeur) => {
    setForm(prev => ({ ...prev, [champ]: valeur }));
  };

  const handleEnregistrer = () => {
    setRemunerations(prev => [...prev, { id: Date.now(), ...form }]);
    setForm({
      date_debut: '2026-01-01',
      type: 'Salary',
      montant: '0',
      devise: 'EUR - Euro',
      periode: 'Mensuel',
      raison: 'Annual salary increase',
      commentaires: '',
    });
    setAfficherModal(false);
  };

  const handleSupprimer = (id) => {
    setRemunerations(prev => prev.filter(r => r.id !== id));
  };

  return (
    <div className="profil-formulaire">
      <h3 className="section-titre">R&eacute;mun&eacute;ration</h3>

      <div className="documents-actions-bar">
        <button className="btn-telecharger-doc" onClick={() => setAfficherModal(true)}>
          + Ajouter une r&eacute;mun&eacute;ration
        </button>
      </div>

      {remunerations.length > 0 ? (
        <div className="documents-liste">
          {remunerations.map(r => (
            <div key={r.id} className="document-carte">
              <span className="document-carte-icone">&#128176;</span>
              <div className="document-carte-info">
                <strong>{r.type} &mdash; {r.montant} {r.devise.split(' ')[0]}</strong>
                <p>{r.periode}</p>
                <span className="document-carte-meta">Depuis le {new Date(r.date_debut).toLocaleDateString('fr-FR')}</span>
              </div>
              <button className="enfant-supprimer" onClick={() => handleSupprimer(r.id)}>&times;</button>
            </div>
          ))}
        </div>
      ) : (
        <div className="documents-vide">
          <p>Aucune r&eacute;mun&eacute;ration enregistr&eacute;e pour le moment.</p>
        </div>
      )}

      {afficherModal && (
        <div className="modal-overlay" onClick={() => setAfficherModal(false)}>
          <div className="modal-content modal-document" onClick={(e) => e.stopPropagation()}>
            <h2>Ajouter une r&eacute;mun&eacute;ration</h2>

            <div className="profil-champ">
              <label><strong>Date de d&eacute;but</strong></label>
              <input className="profil-input profil-input-date" type="date" value={form.date_debut} onChange={(e) => handleChange('date_debut', e.target.value)} />
            </div>

            <div className="profil-champ">
              <label><strong>Type</strong></label>
              <select className="profil-select" value={form.type} onChange={(e) => handleChange('type', e.target.value)}>
                <option>Salary</option>
                <option>Bonus</option>
                <option>Commission</option>
                <option>Autre</option>
              </select>
            </div>

            <div className="profil-champ">
              <label><strong>Montant</strong></label>
              <input className="profil-input" type="number" value={form.montant} onChange={(e) => handleChange('montant', e.target.value)} />
            </div>

            <div className="profil-champ">
              <label><strong>Devise</strong></label>
              <select className="profil-select" value={form.devise} onChange={(e) => handleChange('devise', e.target.value)}>
                <option>EUR - Euro</option>
                <option>USD - Dollar US</option>
                <option>XAF - Franc CFA</option>
                <option>GBP - Livre Sterling</option>
                <option>CHF - Franc Suisse</option>
              </select>
            </div>

            <div className="profil-champ">
              <label><strong>P&eacute;riode de paie</strong></label>
              <select className="profil-select" value={form.periode} onChange={(e) => handleChange('periode', e.target.value)}>
                <option>Mensuel</option>
                <option>Bimensuel</option>
                <option>Hebdomadaire</option>
                <option>Annuel</option>
              </select>
            </div>

            <div className="profil-champ">
              <label><strong>Changer la raison</strong></label>
              <select className="profil-select" value={form.raison} onChange={(e) => handleChange('raison', e.target.value)}>
                <option>Annual salary increase</option>
                <option>Promotion</option>
                <option>Ajustement</option>
                <option>Nouveau contrat</option>
                <option>Autre</option>
              </select>
            </div>

            <div className="profil-champ">
              <label><strong>Commentaires</strong></label>
              <textarea className="profil-input profil-textarea" value={form.commentaires} onChange={(e) => handleChange('commentaires', e.target.value)} rows={3} />
            </div>

            <div className="modal-doc-actions">
              <button className="btn-modal-fermer" onClick={() => setAfficherModal(false)}>Annuler</button>
              <button className="btn-modal-telecharger" onClick={handleEnregistrer}>Enregistrer</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default RemunerationSection;
