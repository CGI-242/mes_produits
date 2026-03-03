import React, { useState } from 'react';

// Couleurs pour les avatars
const COULEURS_AVATAR = ['#d4b8e0', '#f0c4c8', '#a8c5da', '#b8d8d0', '#f0d8a8', '#a8d8b8'];

function getCouleurAvatar(nom) {
  let somme = 0;
  for (let i = 0; i < (nom || '').length; i++) somme += nom.charCodeAt(i);
  return COULEURS_AVATAR[somme % COULEURS_AVATAR.length];
}

function getInitiales(prenom, nom) {
  return `${(prenom || '').charAt(0)}${(nom || '').charAt(0)}`.toUpperCase();
}

// Calculer la duree depuis une date
function calculerDuree(dateStr) {
  if (!dateStr) return '';
  const debut = new Date(dateStr);
  const maintenant = new Date();
  const diffMs = maintenant - debut;
  const jours = Math.floor(diffMs / (1000 * 60 * 60 * 24));
  const mois = Math.floor(jours / 30);
  const joursRestants = jours % 30;
  if (mois > 0) return `${mois} mois ${joursRestants} jours`;
  return `${jours} jours`;
}

// Formater une date en JJ/MM/AAAA
function formaterDate(dateStr) {
  if (!dateStr) return '';
  const d = new Date(dateStr);
  const jj = String(d.getDate()).padStart(2, '0');
  const mm = String(d.getMonth() + 1).padStart(2, '0');
  const aaaa = d.getFullYear();
  return `${jj}/${mm}/${aaaa}`;
}

// Page profil d'un employe
function EmployeeProfile({ employe, userName, onRetour }) {
  const [sectionActive, setSectionActive] = useState('employe');

  const [form, setForm] = useState({
    titre: '',
    prenom: employe.prenom || '',
    nom: employe.nom || '',
    email: employe.email || '',
    telephone: '',
    date_entree: employe.date_entree || '',
    situation: employe.regime || 'Temps plein',
    mentor: employe.mentor || userName || '',
    responsable: employe.responsable || userName || '',
    equipe: employe.equipe || '',
    emplacement: employe.emplacement || '',
    permis_conduire: '',
    numero_employe: '',
    linkedin: '',
    inclure_paie: employe.inclure_paie !== false,
  });

  const handleChange = (champ, valeur) => {
    setForm(prev => ({ ...prev, [champ]: valeur }));
  };

  const initiales = getInitiales(form.prenom, form.nom);
  const couleur = getCouleurAvatar(form.prenom + form.nom);
  const nomComplet = `${form.prenom} ${form.nom.toUpperCase()}`;
  const dateFormatee = formaterDate(form.date_entree);
  const duree = calculerDuree(form.date_entree);

  // Menu lateral de l'employe
  const sections = [
    { id: 'employe', label: 'Employ\u00e9', icone: '\u{1F4BC}' },
    { id: 'personnel', label: 'Personnel', icone: '\u{1F441}' },
    { id: 'notes', label: 'Notes', icone: '\u{1F4DD}' },
    { id: 'documents', label: 'Documents', icone: '\u{1F4C1}' },
    { id: 'bulletins', label: 'Bulletins de paie', icone: '\u{1F4C4}' },
    { id: 'materiel', label: 'Mat\u00e9riel', icone: '\u{1F3F7}' },
    { id: 'formation', label: 'Formation', icone: '\u{1F3EB}' },
    { id: 'urgence', label: "Contacts d'urgence", icone: '\u{1F4DE}' },
    { id: 'taches', label: 'T\u00e2ches', icone: '\u{2630}' },
    { id: 'integration', label: 'Accueil et int\u00e9gration', icone: '\u{2795}' },
    { id: 'remuneration', label: 'R\u00e9mun\u00e9ration', icone: '\u{1F4B0}' },
  ];

  return (
    <div className="profil-page">
      {/* Sidebar secondaire employe */}
      <aside className="profil-sidebar">
        <button className="profil-retour" onClick={onRetour}>
          &larr; Retour
        </button>
        <div className="profil-sidebar-header">
          <div className="profil-sidebar-avatar" style={{ backgroundColor: couleur }}>
            {initiales}
          </div>
          <span className="profil-sidebar-nom">{nomComplet}</span>
        </div>
        <nav className="profil-sidebar-nav">
          {sections.map(s => (
            <button
              key={s.id}
              className={`profil-nav-item ${sectionActive === s.id ? 'profil-nav-active' : ''}`}
              onClick={() => setSectionActive(s.id)}
            >
              <span className="profil-nav-icone">{s.icone}</span>
              <span>{s.label}</span>
              {sectionActive === s.id && <span className="profil-nav-fleche">&rsaquo;</span>}
            </button>
          ))}
        </nav>
      </aside>

      {/* Contenu principal */}
      <div className="profil-contenu">
        {sectionActive === 'employe' && (
          <div className="profil-formulaire">
            {/* Avatar */}
            <div className="profil-avatar-section">
              <div className="profil-grand-avatar" style={{ backgroundColor: couleur }}>
                {initiales}
              </div>
              <div className="profil-avatar-camera">
                <span>&#128247;</span>
              </div>
            </div>

            {/* Titre */}
            <div className="profil-champ">
              <label>Titre</label>
              <select
                className="profil-select"
                value={form.titre}
                onChange={(e) => handleChange('titre', e.target.value)}
              >
                <option value=""></option>
                <option value="M.">M.</option>
                <option value="Mme">Mme</option>
                <option value="Mx">Mx</option>
              </select>
            </div>

            {/* Prenom */}
            <div className="profil-champ">
              <label>Pr&eacute;nom</label>
              <input
                type="text"
                className="profil-input"
                value={form.prenom}
                onChange={(e) => handleChange('prenom', e.target.value)}
              />
            </div>

            {/* Nom de famille */}
            <div className="profil-champ">
              <label>Nom de famille</label>
              <input
                type="text"
                className="profil-input"
                value={form.nom}
                onChange={(e) => handleChange('nom', e.target.value)}
              />
            </div>

            {/* Postes */}
            <div className="profil-champ">
              <label>Postes</label>
              <button className="profil-btn-nouveau-poste">+ Nouveau poste</button>
            </div>

            {/* E-mail professionnel */}
            <div className="profil-champ">
              <label>E-mail professionnel</label>
              <p className="profil-valeur-fixe">{form.email || 'Non renseign\u00e9'}</p>
            </div>

            {/* Telephone professionnel */}
            <div className="profil-champ">
              <label>T&eacute;l&eacute;phone professionnel</label>
              <input
                type="text"
                className="profil-input"
                value={form.telephone}
                onChange={(e) => handleChange('telephone', e.target.value)}
              />
            </div>

            {/* Date de debut d'emploi */}
            <div className="profil-champ">
              <label>Date de d&eacute;but d'emploi</label>
              <div className="profil-date-ligne">
                <input
                  type="date"
                  className="profil-input profil-input-date"
                  value={form.date_entree}
                  onChange={(e) => handleChange('date_entree', e.target.value)}
                />
                {duree && <span className="profil-duree">{duree}</span>}
              </div>
            </div>

            {/* Situation d'emploi */}
            <div className="profil-champ">
              <label>Situation d'emploi</label>
              <select
                className="profil-select"
                value={form.situation}
                onChange={(e) => handleChange('situation', e.target.value)}
              >
                <option>Temps plein</option>
                <option>Temps partiel</option>
              </select>
              {form.date_entree && (
                <div className="profil-info-date">
                  <span>{formaterDate(form.date_entree)} - actuel</span>
                  <span>{duree}</span>
                </div>
              )}
              <div className="profil-liens">
                <a href="#changements">Tous les changements de situation d'emploi</a>
                <a href="#planifier">Planifier un changement de situation d'emploi</a>
              </div>
            </div>

            {/* Mentor pour l'accueil et l'integration */}
            <div className="profil-champ">
              <label>Mentor pour l'accueil et l'int&eacute;gration <span className="info-icon" title="Le mentor aide le nouvel employé">&#9432;</span></label>
              <select
                className="profil-select"
                value={form.mentor}
                onChange={(e) => handleChange('mentor', e.target.value)}
              >
                <option>{userName || 'Administrateur'}</option>
              </select>
            </div>

            {/* Responsable direct */}
            <div className="profil-champ">
              <label>Responsable direct</label>
              <select
                className="profil-select"
                value={form.responsable}
                onChange={(e) => handleChange('responsable', e.target.value)}
              >
                <option>{userName || 'Administrateur'}</option>
              </select>
            </div>

            {/* Equipe */}
            <div className="profil-champ">
              <label>&Eacute;quipe</label>
              <select
                className="profil-select"
                value={form.equipe}
                onChange={(e) => handleChange('equipe', e.target.value)}
              >
                <option value=""></option>
              </select>
              {form.date_entree && (
                <div className="profil-info-date">
                  <span>{formaterDate(form.date_entree)} - actuel</span>
                  <span>{duree}</span>
                </div>
              )}
              <div className="profil-liens">
                <a href="#equipes">Tous les changements d'&eacute;quipes</a>
                <a href="#planifier-equipe">Planifier un changement d'&eacute;quipe</a>
              </div>
            </div>

            {/* Emplacement */}
            <div className="profil-champ">
              <label>Emplacement</label>
              <select
                className="profil-select"
                value={form.emplacement}
                onChange={(e) => handleChange('emplacement', e.target.value)}
              >
                <option value=""></option>
              </select>
            </div>

            {/* Niveau d'acces */}
            <div className="profil-champ">
              <label>Niveau d'acc&egrave;s</label>
              <p className="profil-hint">Vous ne pouvez pas modifier les niveaux d'acc&egrave;s, contactez le propri&eacute;taire de votre compte RH.</p>
              <div className="profil-input profil-input-readonly">Employ&eacute;</div>
            </div>

            {/* Permis de conduire */}
            <div className="profil-champ">
              <label>Permis de conduire</label>
              <input
                type="text"
                className="profil-input"
                value={form.permis_conduire}
                onChange={(e) => handleChange('permis_conduire', e.target.value)}
              />
            </div>

            {/* N° employe */}
            <div className="profil-champ">
              <label>N&deg; employ&eacute;</label>
              <input
                type="text"
                className="profil-input"
                value={form.numero_employe}
                onChange={(e) => handleChange('numero_employe', e.target.value)}
              />
            </div>

            {/* LinkedIn */}
            <div className="profil-champ">
              <label>LinkedIn</label>
              <input
                type="text"
                className="profil-input"
                value={form.linkedin}
                onChange={(e) => handleChange('linkedin', e.target.value)}
              />
            </div>

            {/* Inclure dans Product Paie */}
            <div className="profil-champ">
              <label>
                <strong>Voulez-vous inclure {form.prenom} {form.nom.toUpperCase()} dans Product Paie ?</strong>
              </label>
              <p className="profil-hint">Si vous voulez payer {form.prenom} {form.nom.toUpperCase()}, vous devrez l'inclure</p>
              <div className="profil-radio-groupe">
                <label className="profil-radio">
                  <input
                    type="radio"
                    name="inclure_paie_profil"
                    checked={form.inclure_paie}
                    onChange={() => handleChange('inclure_paie', true)}
                  />
                  Oui
                </label>
                <label className="profil-radio">
                  <input
                    type="radio"
                    name="inclure_paie_profil"
                    checked={!form.inclure_paie}
                    onChange={() => handleChange('inclure_paie', false)}
                  />
                  Non
                </label>
              </div>
            </div>

            {/* Boutons d'action */}
            <div className="profil-boutons-action">
              <button className="profil-btn-outline">Param&egrave;tres personnels</button>
              <button className="profil-btn-outline">Journal d'acc&egrave;s</button>
              <button className="profil-btn-outline">Autorisations</button>
            </div>

            {/* Enregistrer */}
            <div className="profil-enregistrer">
              <button className="profil-btn-enregistrer">Enregistrer</button>
              <a href="#voir" className="profil-lien-voir">Voir comme cet employ&eacute;</a>
            </div>
          </div>
        )}

        {sectionActive !== 'employe' && (
          <div className="profil-section-vide">
            <h3>{sections.find(s => s.id === sectionActive)?.label}</h3>
            <p>Cette section sera disponible prochainement.</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default EmployeeProfile;
