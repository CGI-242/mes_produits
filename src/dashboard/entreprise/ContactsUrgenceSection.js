import React, { useState } from 'react';

function ContactsUrgenceSection() {
  const [contacts, setContacts] = useState([]);
  const [afficherModal, setAfficherModal] = useState(false);
  const [form, setForm] = useState({
    nom_complet: '',
    relation: '',
    tel_personnel: '',
    tel_portable: '',
    tel_pro: '',
    email: '',
    pays: '',
    adresse1: '',
    adresse2: '',
    ville: '',
    region: '',
    code_postal: '',
  });

  const handleChange = (champ, valeur) => {
    setForm(prev => ({ ...prev, [champ]: valeur }));
  };

  const resetForm = () => {
    setForm({
      nom_complet: '',
      relation: '',
      tel_personnel: '',
      tel_portable: '',
      tel_pro: '',
      email: '',
      pays: '',
      adresse1: '',
      adresse2: '',
      ville: '',
      region: '',
      code_postal: '',
    });
  };

  const handleAjouter = () => {
    if (!form.nom_complet) return;
    setContacts(prev => [...prev, { id: Date.now(), ...form }]);
    resetForm();
    setAfficherModal(false);
  };

  const handleSupprimer = (id) => {
    setContacts(prev => prev.filter(c => c.id !== id));
  };

  return (
    <div className="profil-formulaire">
      <h3 className="section-titre">Contacts d'urgence</h3>

      <div className="documents-actions-bar">
        <button className="btn-telecharger-doc" onClick={() => setAfficherModal(true)}>
          &#128100; Ajouter un contact d'urgence
        </button>
      </div>

      {contacts.length > 0 ? (
        <div className="documents-liste">
          {contacts.map(c => (
            <div key={c.id} className="document-carte">
              <span className="document-carte-icone">&#128100;</span>
              <div className="document-carte-info">
                <strong>{c.nom_complet}</strong>
                {c.relation && <p>{c.relation}</p>}
                {c.tel_portable && <p>&#128222; {c.tel_portable}</p>}
                {c.email && <span className="document-carte-meta">{c.email}</span>}
              </div>
              <button className="enfant-supprimer" onClick={() => handleSupprimer(c.id)}>&times;</button>
            </div>
          ))}
        </div>
      ) : (
        <div className="documents-vide">
          <p>Aucun contact d'urgence ajout&eacute; pour le moment.</p>
        </div>
      )}

      {afficherModal && (
        <div className="modal-overlay" onClick={() => setAfficherModal(false)}>
          <div className="modal-content modal-document" onClick={(e) => e.stopPropagation()}>
            <h2>Ajouter un contact d'urgence</h2>

            <div className="profil-champ">
              <label><strong>Nom complet *</strong></label>
              <input className="profil-input" type="text" value={form.nom_complet} onChange={(e) => handleChange('nom_complet', e.target.value)} />
            </div>

            <div className="profil-champ">
              <label><strong>Relation</strong></label>
              <select className="profil-select" value={form.relation} onChange={(e) => handleChange('relation', e.target.value)}>
                <option value="">S&eacute;lectionner...</option>
                <option>Conjoint(e)</option>
                <option>Parent</option>
                <option>Fr&egrave;re/S&oelig;ur</option>
                <option>Enfant</option>
                <option>Ami(e)</option>
                <option>Autre</option>
              </select>
            </div>

            <div className="profil-champ">
              <label><strong>T&eacute;l&eacute;phone personnel</strong></label>
              <input className="profil-input" type="text" value={form.tel_personnel} onChange={(e) => handleChange('tel_personnel', e.target.value)} />
            </div>

            <div className="profil-champ">
              <label><strong>T&eacute;l&eacute;phone portable</strong></label>
              <input className="profil-input" type="text" value={form.tel_portable} onChange={(e) => handleChange('tel_portable', e.target.value)} />
            </div>

            <div className="profil-champ">
              <label><strong>T&eacute;l&eacute;phone professionnel</strong></label>
              <input className="profil-input" type="text" value={form.tel_pro} onChange={(e) => handleChange('tel_pro', e.target.value)} />
            </div>

            <div className="profil-champ">
              <label><strong>E-mail</strong></label>
              <input className="profil-input" type="email" value={form.email} onChange={(e) => handleChange('email', e.target.value)} />
            </div>

            <div className="profil-champ">
              <label><strong>Pays</strong></label>
              <select className="profil-select" value={form.pays} onChange={(e) => handleChange('pays', e.target.value)}>
                <option value="">S&eacute;lectionner...</option>
                <option>France</option>
                <option>Congo</option>
                <option>Gabon</option>
                <option>Cameroun</option>
                <option>Belgique</option>
                <option>Suisse</option>
                <option>Canada</option>
                <option>Autre</option>
              </select>
            </div>

            <div className="profil-champ">
              <label><strong>Adresse 1</strong></label>
              <input className="profil-input" type="text" value={form.adresse1} onChange={(e) => handleChange('adresse1', e.target.value)} />
            </div>

            <div className="profil-champ">
              <label><strong>Adresse 2</strong></label>
              <input className="profil-input" type="text" value={form.adresse2} onChange={(e) => handleChange('adresse2', e.target.value)} />
            </div>

            <div className="profil-champ">
              <label><strong>Ville</strong></label>
              <input className="profil-input" type="text" value={form.ville} onChange={(e) => handleChange('ville', e.target.value)} />
            </div>

            <div className="profil-champ">
              <label><strong>R&eacute;gion</strong></label>
              <input className="profil-input" type="text" value={form.region} onChange={(e) => handleChange('region', e.target.value)} />
            </div>

            <div className="profil-champ">
              <label><strong>Code postal</strong></label>
              <input className="profil-input" type="text" value={form.code_postal} onChange={(e) => handleChange('code_postal', e.target.value)} />
            </div>

            <div className="modal-doc-actions">
              <button className="btn-modal-fermer" onClick={() => setAfficherModal(false)}>Annuler</button>
              <button className="btn-modal-telecharger" disabled={!form.nom_complet} onClick={handleAjouter}>Ajouter</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default ContactsUrgenceSection;
