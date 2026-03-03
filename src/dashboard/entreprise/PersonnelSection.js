import React, { useState } from 'react';

// Section Personnel du profil employe
function PersonnelSection() {
  const [form, setForm] = useState({
    date_naissance: '',
    rue1: '',
    rue2: '',
    ville: '',
    etat: '',
    code_postal: '',
    pays: '',
    nationalite: '',
    tel_personnel: '',
    tel_portable: '',
    email_personnel: '',
    genre: '',
    etat_civil: '',
    num_identification: '',
    num_fiscal: '',
  });

  const [enfants, setEnfants] = useState([]);

  const handleChange = (champ, valeur) => {
    setForm(prev => ({ ...prev, [champ]: valeur }));
  };

  const ajouterEnfant = () => {
    setEnfants(prev => [...prev, { id: Date.now(), nom: '', date_naissance: '' }]);
  };

  const modifierEnfant = (id, champ, valeur) => {
    setEnfants(prev => prev.map(e => e.id === id ? { ...e, [champ]: valeur } : e));
  };

  const supprimerEnfant = (id) => {
    setEnfants(prev => prev.filter(e => e.id !== id));
  };

  return (
    <div className="profil-formulaire">
      {/* Date de naissance */}
      <div className="profil-champ">
        <label>Date de naissance</label>
        <input
          type="date"
          className="profil-input profil-input-date"
          value={form.date_naissance}
          onChange={(e) => handleChange('date_naissance', e.target.value)}
        />
      </div>

      {/* Rue 1 */}
      <div className="profil-champ">
        <label>Rue 1</label>
        <input
          type="text"
          className="profil-input"
          value={form.rue1}
          onChange={(e) => handleChange('rue1', e.target.value)}
        />
      </div>

      {/* Rue 2 */}
      <div className="profil-champ">
        <label>Rue 2</label>
        <input
          type="text"
          className="profil-input"
          value={form.rue2}
          onChange={(e) => handleChange('rue2', e.target.value)}
        />
      </div>

      {/* Ville */}
      <div className="profil-champ">
        <label>Ville</label>
        <input
          type="text"
          className="profil-input"
          value={form.ville}
          onChange={(e) => handleChange('ville', e.target.value)}
        />
      </div>

      {/* Etat */}
      <div className="profil-champ">
        <label>&Eacute;tat</label>
        <input
          type="text"
          className="profil-input"
          value={form.etat}
          onChange={(e) => handleChange('etat', e.target.value)}
        />
      </div>

      {/* Code postal */}
      <div className="profil-champ">
        <label>Code postal</label>
        <input
          type="text"
          className="profil-input"
          value={form.code_postal}
          onChange={(e) => handleChange('code_postal', e.target.value)}
        />
      </div>

      {/* Pays */}
      <div className="profil-champ">
        <label>Pays</label>
        <select
          className="profil-select"
          value={form.pays}
          onChange={(e) => handleChange('pays', e.target.value)}
        >
          <option value=""></option>
          <option>France</option>
          <option>Gabon</option>
          <option>Congo</option>
          <option>Cameroun</option>
          <option>C&ocirc;te d'Ivoire</option>
          <option>S&eacute;n&eacute;gal</option>
          <option>Belgique</option>
          <option>Suisse</option>
          <option>Canada</option>
        </select>
      </div>

      {/* Nationalite */}
      <div className="profil-champ">
        <label>Nationalit&eacute;</label>
        <select
          className="profil-select"
          value={form.nationalite}
          onChange={(e) => handleChange('nationalite', e.target.value)}
        >
          <option value=""></option>
          <option>Fran&ccedil;aise</option>
          <option>Gabonaise</option>
          <option>Congolaise</option>
          <option>Camerounaise</option>
          <option>Ivoirienne</option>
          <option>S&eacute;n&eacute;galaise</option>
          <option>Belge</option>
          <option>Suisse</option>
          <option>Canadienne</option>
        </select>
      </div>

      {/* Telephone personnel */}
      <div className="profil-champ">
        <label>T&eacute;l&eacute;phone personnel</label>
        <input
          type="text"
          className="profil-input"
          value={form.tel_personnel}
          onChange={(e) => handleChange('tel_personnel', e.target.value)}
        />
      </div>

      {/* Telephone portable */}
      <div className="profil-champ">
        <label>T&eacute;l&eacute;phone portable</label>
        <input
          type="text"
          className="profil-input"
          value={form.tel_portable}
          onChange={(e) => handleChange('tel_portable', e.target.value)}
        />
      </div>

      {/* E-mail personnel */}
      <div className="profil-champ">
        <label>E-mail personnel</label>
        <input
          type="text"
          className="profil-input"
          value={form.email_personnel}
          onChange={(e) => handleChange('email_personnel', e.target.value)}
        />
      </div>

      {/* Genre */}
      <div className="profil-champ">
        <label>Genre</label>
        <select
          className="profil-select"
          value={form.genre}
          onChange={(e) => handleChange('genre', e.target.value)}
        >
          <option value=""></option>
          <option>Homme</option>
          <option>Femme</option>
          <option>Autre</option>
        </select>
      </div>

      {/* Etat civil */}
      <div className="profil-champ">
        <label>&Eacute;tat civil</label>
        <select
          className="profil-select"
          value={form.etat_civil}
          onChange={(e) => handleChange('etat_civil', e.target.value)}
        >
          <option value=""></option>
          <option>C&eacute;libataire</option>
          <option>Mari&eacute;(e)</option>
          <option>Divorc&eacute;(e)</option>
          <option>Veuf/Veuve</option>
          <option>Pacs&eacute;(e)</option>
        </select>
      </div>

      {/* Numero d'identification personnel */}
      <div className="profil-champ">
        <label>Num&eacute;ro d'identification personnel</label>
        <input
          type="text"
          className="profil-input"
          value={form.num_identification}
          onChange={(e) => handleChange('num_identification', e.target.value)}
        />
      </div>

      {/* Numero de reference fiscale */}
      <div className="profil-champ">
        <label>Num&eacute;ro de r&eacute;f&eacute;rence fiscale</label>
        <input
          type="text"
          className="profil-input"
          value={form.num_fiscal}
          onChange={(e) => handleChange('num_fiscal', e.target.value)}
        />
      </div>

      {/* Enfants */}
      <div className="profil-champ">
        <label>Enfants</label>
        {enfants.map(enfant => (
          <div key={enfant.id} className="enfant-ligne">
            <input
              type="text"
              className="profil-input"
              placeholder="Nom de l'enfant"
              value={enfant.nom}
              onChange={(e) => modifierEnfant(enfant.id, 'nom', e.target.value)}
            />
            <input
              type="date"
              className="profil-input profil-input-date"
              value={enfant.date_naissance}
              onChange={(e) => modifierEnfant(enfant.id, 'date_naissance', e.target.value)}
            />
            <button className="enfant-supprimer" onClick={() => supprimerEnfant(enfant.id)}>&times;</button>
          </div>
        ))}
        <button className="profil-btn-nouveau-poste" onClick={ajouterEnfant}>Ajouter un enfant</button>
      </div>

      {/* Enregistrer */}
      <div className="profil-enregistrer">
        <button className="profil-btn-enregistrer">Enregistrer</button>
      </div>
    </div>
  );
}

export default PersonnelSection;
