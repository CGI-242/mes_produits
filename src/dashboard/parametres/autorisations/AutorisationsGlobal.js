import React, { useState } from 'react';

const MODULES = ['Matériel', 'Accueil et intégration', 'Processus de départ', 'Tâches', 'Formation', 'Documents', 'Contacts d\'urgence', 'Notes', 'Rémunération'];
const ONGLETS_PROFIL = ['Personnel', 'Documents', 'Urgence'];
const CHAMPS_PROFIL = ['Titre (M./Mme/Melle.)', 'Nationalité', 'Situation d\'emploi', 'Téléphone professionnel', 'Permis de conduire', 'État', 'LinkedIn', 'État civil', 'N° employé', 'Rue 2', 'Téléphone personnel', 'Téléphone portable', 'Numéro d\'identification personnel', 'Numéro de référence fiscale'];

function AutorisationsGlobal() {
  const [modules, setModules] = useState(MODULES.reduce((acc, m) => ({ ...acc, [m]: true }), {}));
  const [onglets, setOnglets] = useState(ONGLETS_PROFIL.reduce((acc, o) => ({ ...acc, [o]: true }), {}));
  const [champs, setChamps] = useState(CHAMPS_PROFIL.reduce((acc, c) => ({ ...acc, [c]: true }), {}));
  const [widgetAnniv, setWidgetAnniv] = useState(true);
  const [widgetAnnivTravail, setWidgetAnnivTravail] = useState(true);

  const toggleItem = (setter, key) => {
    setter(prev => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <div>
      <h2>Autorisations globales</h2>
      <p className="settings-description">Ces paramètres s'appliquent à tout le monde, y compris les utilisateurs de niveau "Admin"</p>

      <p className="settings-section-label">Activé pour tout le monde :</p>
      <div className="settings-checkbox-group">
        {MODULES.map(m => (
          <label key={m}><input type="checkbox" checked={modules[m]} onChange={() => toggleItem(setModules, m)} /> {m}</label>
        ))}
      </div>

      <hr className="settings-separator" />
      <p className="settings-section-label">Afficher les onglets dans le profil de l'employé</p>
      <div className="settings-checkbox-group">
        {ONGLETS_PROFIL.map(o => (
          <label key={o}><input type="checkbox" checked={onglets[o]} onChange={() => toggleItem(setOnglets, o)} /> {o}</label>
        ))}
      </div>

      <hr className="settings-separator" />
      <p className="settings-section-label">Afficher les champs suivants dans les profils des employés</p>
      <div className="settings-checkbox-group">
        {CHAMPS_PROFIL.map(c => (
          <label key={c}><input type="checkbox" checked={champs[c]} onChange={() => toggleItem(setChamps, c)} /> {c}</label>
        ))}
      </div>

      <hr className="settings-separator" />
      <p className="settings-section-label">Widgets du tableau de bord</p>
      <div className="settings-checkbox-group">
        <label><input type="checkbox" checked={widgetAnniv} onChange={e => setWidgetAnniv(e.target.checked)} /> Afficher les anniversaires dans le widget "Anniversaires"</label>
        <label><input type="checkbox" checked={widgetAnnivTravail} onChange={e => setWidgetAnnivTravail(e.target.checked)} /> Afficher les anniversaires de travail dans le widget "Anniversaires de travail"</label>
      </div>

      <button className="settings-save-btn">Enregistrer</button>
    </div>
  );
}

export default AutorisationsGlobal;
