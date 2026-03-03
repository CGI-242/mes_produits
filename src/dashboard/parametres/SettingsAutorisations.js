import React, { useState } from 'react';

function AutorisationsGlobal() {
  const modulesActifs = ['Matériel', 'Accueil et intégration', 'Processus de départ', 'Tâches', 'Formation', 'Documents', 'Contacts d\'urgence', 'Notes', 'Rémunération'];
  const ongletsProfil = ['Personnel', 'Documents', 'Urgence'];
  const champsProfil = ['Titre (M./Mme/Melle.)', 'Nationalité', 'Situation d\'emploi', 'Téléphone professionnel', 'Permis de conduire', 'État', 'LinkedIn', 'État civil', 'N° employé', 'Rue 2', 'Téléphone personnel', 'Téléphone portable', 'Numéro d\'identification personnel', 'Numéro de référence fiscale'];

  const [modules, setModules] = useState(modulesActifs.reduce((acc, m) => ({ ...acc, [m]: true }), {}));
  const [onglets, setOnglets] = useState(ongletsProfil.reduce((acc, o) => ({ ...acc, [o]: true }), {}));
  const [champs, setChamps] = useState(champsProfil.reduce((acc, c) => ({ ...acc, [c]: true }), {}));
  const [widgetAnniv, setWidgetAnniv] = useState(true);
  const [widgetAnnivTravail, setWidgetAnnivTravail] = useState(true);

  const toggleItem = (setter, key) => {
    setter(prev => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <div>
      <h2>Autorisations globales</h2>
      <p className="settings-description">
        Ces paramètres s'appliquent à tout le monde, y compris les utilisateurs de niveau "Admin"
      </p>

      <p className="settings-section-label">Activé pour tout le monde :</p>
      <div className="settings-checkbox-group">
        {modulesActifs.map(m => (
          <label key={m}>
            <input type="checkbox" checked={modules[m]} onChange={() => toggleItem(setModules, m)} />
            {m}
          </label>
        ))}
      </div>

      <hr className="settings-separator" />

      <p className="settings-section-label">Afficher les onglets dans le profil de l'employé</p>
      <div className="settings-checkbox-group">
        {ongletsProfil.map(o => (
          <label key={o}>
            <input type="checkbox" checked={onglets[o]} onChange={() => toggleItem(setOnglets, o)} />
            {o}
          </label>
        ))}
      </div>

      <hr className="settings-separator" />

      <p className="settings-section-label">Afficher les champs suivants dans les profils des employés</p>
      <div className="settings-checkbox-group">
        {champsProfil.map(c => (
          <label key={c}>
            <input type="checkbox" checked={champs[c]} onChange={() => toggleItem(setChamps, c)} />
            {c}
          </label>
        ))}
      </div>

      <hr className="settings-separator" />

      <p className="settings-section-label">Widgets du tableau de bord</p>
      <div className="settings-checkbox-group">
        <label>
          <input type="checkbox" checked={widgetAnniv} onChange={e => setWidgetAnniv(e.target.checked)} />
          Afficher les anniversaires de travail dans le widget "Anniversaires de travail"
        </label>
        <label>
          <input type="checkbox" checked={widgetAnnivTravail} onChange={e => setWidgetAnnivTravail(e.target.checked)} />
          Afficher les anniversaires de travail dans le widget "Anniversaires de travail"
        </label>
      </div>

      <button className="settings-save-btn">Enregistrer</button>
    </div>
  );
}

function AutorisationsRoles() {
  const roles = [
    { id: 1, nom: 'Administrateur des annonces', description: 'Ce rôle fournit toutes les autorisations de fonctionnalité et de configuration liées aux annonces.', employes: 'Aucun employé n\'est affecté à ce rôle', canDelete: true },
    { id: 2, nom: 'Administrateur du matériel', description: 'Ce rôle donne accès à la configuration, à la gestion et aux rapports du matériel.', employes: 'Aucun employé n\'est affecté à ce rôle', canDelete: true },
    { id: 3, nom: 'Responsable direct', description: 'Ce rôle fournit un accès supplémentaire pour les utilisateurs qui ont des subordonnés directs.', employes: 'Christelle MABIKA', canDelete: false },
    { id: 4, nom: 'Employé', description: 'Ce rôle fournit un accès limité à la fonctionnalité Product. Il est créé par défaut et ne peut pas être supprimé.', employes: 'Elodie POATY, Christelle MABIKA, Sarah Boumediane, Afecom AFECOM', canDelete: false },
    { id: 5, nom: 'Administrateur des employés', description: 'Ce rôle fournit un accès complet à la fonctionnalité Product. Il est créé par défaut et ne peut être ni modifié ni supprimé.', employes: 'Christelle MABIKA, Sarah Boumediane, Afecom AFECOM', canDelete: false },
    { id: 6, nom: 'Administrateur de signature électronique', description: 'Ce rôle donne accès à toutes les fonctionnalités liées aux documents à signer.', employes: 'Aucun employé n\'est affecté à ce rôle', canDelete: true },
    { id: 7, nom: 'Administrateur des paramètres', description: 'Ce rôle donne accès à la fonctionnalité de gestion des paramètres de l\'entreprise dans Product.', employes: 'Christelle MABIKA, Sarah Boumediane, Afecom AFECOM', canDelete: false },
    { id: 8, nom: 'Administrateur des abonnements', description: 'Ce rôle donne accès à la fonctionnalité de gestion des comptes et des abonnements.', employes: 'Christelle MABIKA, Sarah Boumediane, Afecom AFECOM', canDelete: false },
    { id: 9, nom: "Responsable d'équipe", description: 'Ce rôle fournit un accès supplémentaire concernant les employés d\'une équipe.', employes: 'Aucun employé n\'est affecté à ce rôle', canDelete: false },
    { id: 10, nom: 'Administrateur des formations', description: 'Ce rôle donne accès aux rapports de formation.', employes: 'Aucun employé n\'est affecté à ce rôle', canDelete: true },
  ];

  return (
    <div>
      <h2>Rôles</h2>
      <p className="settings-description">
        Créez des rôles et attribuez-les à vos employés. Pour modifier les autorisations de ces rôles, accédez à la section « Autorisations ».
      </p>
      <button className="settings-add-btn">+ Ajouter un rôle</button>
      <table className="settings-table">
        <thead>
          <tr>
            <th>Rôle</th>
            <th>Description</th>
            <th>Employés affectés</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {roles.map(r => (
            <tr key={r.id}>
              <td style={{ fontWeight: 600 }}>{r.nom}</td>
              <td style={{ fontSize: '13px', color: '#666' }}>{r.description}</td>
              <td style={{ fontSize: '13px' }}>{r.employes}</td>
              <td>
                <button className="action-btn"><span className="cicon cicon-pencil"></span></button>
                <button className="action-btn"><span className="cicon cicon-document"></span></button>
                {r.canDelete && <button className="action-btn delete"><span className="cicon cicon-trash"></span></button>}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function AutorisationsAutorisations() {
  return (
    <div>
      <h2>Autorisations</h2>
      <p className="settings-description">Configurer les autorisations de chaque rôle dans Product</p>
      <div className="settings-form-group">
        <label>Sélectionner un rôle</label>
        <select className="settings-select">
          <option value="">-- Choisir un rôle --</option>
          <option>Administrateur des annonces</option>
          <option>Administrateur du matériel</option>
          <option>Responsable direct</option>
          <option>Employé</option>
          <option>Administrateur des employés</option>
        </select>
      </div>
      <div style={{ textAlign: 'center', padding: '40px 0', color: '#888' }}>
        <h3 style={{ color: '#333' }}>Sélectionnez un rôle pour configurer les autorisations</h3>
        <p>Besoin d'aide ? <span className="settings-link">Cliquez ici</span> pour en savoir plus sur les autorisations dans Product</p>
      </div>
    </div>
  );
}

function AutorisationsAdmin() {
  const admins = [
    { initiales: 'AA', nom: 'Afecom AFECOM', color: '#3498db', acces: true, ownership: 'Not account owner', bulletins: false, consulter: true },
    { initiales: 'CM', nom: 'Christelle MABIKA', color: '#c0392b', acces: true, ownership: 'Not account owner', bulletins: false, consulter: true },
    { initiales: 'SB', nom: 'Sarah Boumediane', color: '#27ae60', acces: true, ownership: 'Account owner', bulletins: false, consulter: true },
  ];

  return (
    <div>
      <h2>Autorisations d'administrateur</h2>
      <p className="settings-description">
        Les employés de ce groupe peuvent voir tous les champs, modifier tous les champs, et faire tout ce que le système offre. Soyez prudent lors de l'octroi de ce niveau d'accès !
      </p>
      <div className="settings-info-banner blue">
        <span className="info-icon"><span className="cicon cicon-info"></span></span>
        <span>Seuls les administrateurs autorisés à gérer l'accès aux bulletins de paie et aux documents fiscaux peuvent permettre à d'autres administrateurs de consulter les bulletins de paie et les documents fiscaux des employés.</span>
        <button className="close-banner-btn">&times;</button>
      </div>
      <table className="settings-table">
        <thead>
          <tr>
            <th>Employés ayant actuellement les droits d'administrateur</th>
            <th>Accès aux paramètres</th>
            <th>Ownership role</th>
            <th>Gérer l'accès au bulletins de paie et aux documents fiscaux</th>
            <th>Consulter les bulletins de paie et les documents fiscaux des employés</th>
          </tr>
        </thead>
        <tbody>
          {admins.map((a, i) => (
            <tr key={i}>
              <td>
                <div className="settings-employee-row">
                  <span className="settings-avatar" style={{ backgroundColor: a.color }}>{a.initiales}</span>
                  {a.nom}
                </div>
              </td>
              <td><input type="checkbox" checked={a.acces} readOnly style={{ accentColor: '#00815d' }} /></td>
              <td style={{ fontSize: '13px', color: '#666' }}>{a.ownership}</td>
              <td><input type="checkbox" checked={a.bulletins} readOnly style={{ accentColor: '#00815d' }} /></td>
              <td><input type="checkbox" checked={a.consulter} readOnly style={{ accentColor: '#00815d' }} /></td>
            </tr>
          ))}
        </tbody>
      </table>
      <button className="settings-save-btn">Enregistrer</button>
    </div>
  );
}

function AutorisationsEmployes() {
  const [chefEquipe, setChefEquipe] = useState(false);
  const [voirEmails, setVoirEmails] = useState(false);
  const [afficherResponsable, setAfficherResponsable] = useState(true);
  const [afficherDateDebut, setAfficherDateDebut] = useState(false);
  const [nationalite, setNationalite] = useState(true);
  const [photoProfil, setPhotoProfil] = useState(true);
  const [accesPaie, setAccesPaie] = useState(false);
  const [limitePaie, setLimitePaie] = useState('7 jours');

  return (
    <div>
      <h2>Autorisations d'un employé</h2>

      <h3>Accès à l'aperçu</h3>
      <div className="settings-checkbox-group">
        <label><input type="checkbox" checked={chefEquipe} onChange={e => setChefEquipe(e.target.checked)} /> Afficher les chefs d'équipe à tous les employés</label>
        <label><input type="checkbox" checked={voirEmails} onChange={e => setVoirEmails(e.target.checked)} /> Permettre aux employés de voir les e-mails d'autres employés</label>
      </div>
      <p className="settings-description">Les responsables ont accès uniquement aux adresses e-mail de leurs collaborateurs directs et des membres de leur équipe.</p>

      <h3>Cartes d'information</h3>
      <p className="settings-description">Les cartes d'information apparaissent sur la page de l'annuaire des entreprises.</p>
      <div className="settings-checkbox-group">
        <label><input type="checkbox" checked={afficherResponsable} onChange={e => setAfficherResponsable(e.target.checked)} /> Afficher le nom du responsable direct dans la carte d'informations</label>
        <label><input type="checkbox" checked={afficherDateDebut} onChange={e => setAfficherDateDebut(e.target.checked)} /> Afficher la date de début d'emploi dans la carte d'information</label>
      </div>

      <h3>Modifier l'accès</h3>
      <p className="settings-section-label">Permettre aux employés de modifier :</p>
      <div className="settings-checkbox-group">
        <label><input type="checkbox" /> E-mail professionnel</label>
        <label><input type="checkbox" /> Situation d'emploi</label>
        <label><input type="checkbox" checked={nationalite} onChange={e => setNationalite(e.target.checked)} /> Nationalité</label>
        <label><input type="checkbox" checked={photoProfil} onChange={e => setPhotoProfil(e.target.checked)} /> Photo de profil</label>
        <label><input type="checkbox" /> Date de naissance</label>
        <label><input type="checkbox" /> Option visibilité de la date de naissance</label>
      </div>

      <h3>Accès aux bulletins de paie</h3>
      <div className="settings-checkbox-group">
        <label><input type="checkbox" checked={accesPaie} onChange={e => setAccesPaie(e.target.checked)} /> Permettre aux employés d'accéder à leurs fiches de paie après la cessation d'activité</label>
      </div>
      <div className="settings-form-group">
        <label>Définir une limite de temps d'accès au bulletin de paie</label>
        <select className="settings-select" value={limitePaie} onChange={e => setLimitePaie(e.target.value)}>
          <option>7 jours</option>
          <option>30 jours</option>
          <option>90 jours</option>
          <option>Illimité</option>
        </select>
      </div>

      <button className="settings-save-btn">Enregistrer</button>
    </div>
  );
}

function SettingsAutorisations({ subSection }) {
  switch (subSection) {
    case 'roles': return <AutorisationsRoles />;
    case 'autorisations': return <AutorisationsAutorisations />;
    case 'admin': return <AutorisationsAdmin />;
    case 'employes': return <AutorisationsEmployes />;
    default: return <AutorisationsGlobal />;
  }
}

export default SettingsAutorisations;
