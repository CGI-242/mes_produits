import React, { useState } from 'react';

/* ===== EQUIPES ===== */
function DonneesEquipes() {
  const [equipes] = useState([
    { id: 1, titre: 'Employés sans équipe', employes: 4, managers: 0 },
  ]);

  return (
    <div>
      <h2>Équipes</h2>
      <button className="settings-add-btn">+ Ajouter un nouveau</button>
      <table className="settings-table">
        <thead>
          <tr><th>Titre</th><th>Employés</th><th>Managers</th><th>Actions</th></tr>
        </thead>
        <tbody>
          {equipes.map(e => (
            <tr key={e.id}>
              <td>{e.titre}</td>
              <td><span className="settings-link">{e.employes}</span></td>
              <td>{e.managers}</td>
              <td></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/* ===== FORMATION ===== */
function DonneesFormation() {
  const typesFormation = [
    { id: 1, nom: 'Employee handbook', typePaiement: '', formations: 0 },
    { id: 2, nom: 'Mentoring', typePaiement: '', formations: 0 },
    { id: 3, nom: 'Online course', typePaiement: '', formations: 0 },
    { id: 4, nom: 'On-site training', typePaiement: '', formations: 0 },
    { id: 5, nom: 'Seminar', typePaiement: '', formations: 0 },
  ];
  const typesPaiement = [
    { id: 1, nom: 'Invoice', approbation: 'Approuvé par responsable direct' },
    { id: 2, nom: 'No payment', approbation: 'Approuvé par responsable direct' },
    { id: 3, nom: 'Online payment', approbation: 'Approuvé par responsable direct' },
  ];

  return (
    <div>
      <h2>Types de formation</h2>
      <button className="settings-add-btn">+ Ajouter un type de formation</button>
      <table className="settings-table">
        <thead>
          <tr><th>Nom</th><th>Types de paiement autorisés</th><th>Formations</th><th>Actions</th></tr>
        </thead>
        <tbody>
          {typesFormation.map(t => (
            <tr key={t.id}>
              <td>{t.nom}</td>
              <td>{t.typePaiement}</td>
              <td>{t.formations}</td>
              <td>
                <button className="action-btn"><span className="cicon cicon-pencil"></span></button>
                <button className="action-btn delete"><span className="cicon cicon-trash"></span></button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <h2>Types de paiement</h2>
      <p className="settings-description">Configurer différentes options pour que les employés puissent payer pour la formation</p>
      <button className="settings-add-btn">+ Ajouter un type de paiement</button>
      <table className="settings-table">
        <thead>
          <tr><th>Type de paiement</th><th>Actions</th></tr>
        </thead>
        <tbody>
          {typesPaiement.map(t => (
            <tr key={t.id}>
              <td><strong>{t.nom}</strong><br /><span style={{ fontSize: '12px', color: '#888' }}>{t.approbation}</span></td>
              <td>
                <button className="action-btn"><span className="cicon cicon-pencil"></span></button>
                <button className="action-btn delete"><span className="cicon cicon-trash"></span></button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/* ===== EVENEMENTS DE FORMATION ===== */
function DonneesEvenementsFormation() {
  const [autoriserBillets, setAutoriserBillets] = useState(false);
  const categories = [
    { id: 1, nom: 'Employee handbook', count: 0 },
    { id: 2, nom: 'Mentoring', count: 0 },
    { id: 3, nom: 'Online course', count: 0 },
    { id: 4, nom: 'On-site training', count: 0 },
    { id: 5, nom: 'Seminar', count: 0 },
  ];

  return (
    <div>
      <h2>Paramètres des évènements de formation</h2>
      <div className="settings-checkbox-group">
        <label>
          <input type="checkbox" checked={autoriserBillets} onChange={e => setAutoriserBillets(e.target.checked)} />
          Autoriser les employés à demander des billets même lorsque l'évènement est complet et les placer en liste d'attente
        </label>
      </div>
      <button className="settings-save-btn">Enregistrer</button>

      <h3>Catégories d'évènements de formation</h3>
      <button className="settings-add-btn">+ Ajouter une catégorie</button>
      <table className="settings-table">
        <thead>
          <tr><th>Nom</th><th>Évènements de formation</th><th>Actions</th></tr>
        </thead>
        <tbody>
          {categories.map(c => (
            <tr key={c.id}>
              <td>{c.nom}</td>
              <td>{c.count}</td>
              <td>
                <button className="action-btn"><span className="cicon cicon-pencil"></span></button>
                <button className="action-btn delete"><span className="cicon cicon-trash"></span></button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <h3>Évènements de formation</h3>
      <button className="settings-add-btn">+ Ajouter un évènement</button>
      <div className="settings-filter-row">
        <select className="settings-select"><option>Toutes les catégories</option></select>
        <select className="settings-select"><option>Événements à venir</option><option>Événements passés</option></select>
      </div>
    </div>
  );
}

/* ===== ORGANIGRAMME ===== */
function DonneesOrganigramme({ employes }) {
  const employesList = employes && employes.length > 0 ? employes : [
    { id: 1, prenom: 'Afecom', nom: 'AFECOM', responsable: '' },
    { id: 2, prenom: 'Christelle', nom: 'MABIKA', responsable: '' },
    { id: 3, prenom: 'Elodie', nom: 'POATY', responsable: 'Christelle MABIKA' },
    { id: 4, prenom: 'Sarah', nom: 'Boumediane', responsable: '' },
  ];

  return (
    <div>
      <h2>Organigramme</h2>
      <p className="settings-description">
        L'organigramme est automatiquement construit en fonction de la structure hiérarchique. Voici une liste de tous les employés et de leurs responsables directs
      </p>
      <div className="settings-filter-row">
        <div className="settings-form-group" style={{ marginBottom: 0 }}>
          <label style={{ fontSize: '13px' }}>Équipe</label>
          <select className="settings-select" style={{ maxWidth: '150px' }}><option>Tous</option></select>
        </div>
        <div className="settings-form-group" style={{ marginBottom: 0 }}>
          <label style={{ fontSize: '13px' }}>Emplacement</label>
          <select className="settings-select" style={{ maxWidth: '150px' }}><option>Tous</option></select>
        </div>
      </div>
      <table className="settings-table">
        <thead>
          <tr><th>Employé</th><th>Responsable direct</th><th>Actions</th></tr>
        </thead>
        <tbody>
          {employesList.map(e => {
            const initiales = (e.prenom ? e.prenom[0] : '') + (e.nom ? e.nom[0] : '');
            return (
              <tr key={e.id}>
                <td>
                  <div className="settings-employee-row">
                    <span className="settings-avatar green">{initiales}</span>
                    {e.prenom} {e.nom}
                  </div>
                </td>
                <td>
                  {e.responsable && (
                    <div className="settings-employee-row">
                      <span className="settings-avatar red">{e.responsable.split(' ').map(n => n[0]).join('')}</span>
                      {e.responsable}
                    </div>
                  )}
                </td>
                <td><button className="action-btn"><span className="cicon cicon-pencil"></span></button></td>
              </tr>
            );
          })}
        </tbody>
      </table>
      <button className="settings-export-btn"><span className="cicon cicon-export"></span> Exporter</button>
    </div>
  );
}

/* ===== POSTES ===== */
function DonneesPostes() {
  return (
    <div>
      <h2>Postes</h2>
      <p className="settings-description">Gérez les rôles de votre organisation.</p>
      <div className="settings-btn-row">
        <button className="settings-add-btn">+ Ajouter un poste</button>
        <button className="settings-outline-btn"><span className="cicon cicon-export"></span> Télécharger les postes</button>
      </div>
      <div className="settings-search-bar">
        <input className="settings-input" placeholder="Recherche en cours..." style={{ maxWidth: '300px' }} />
        <button className="settings-search-btn"><span className="cicon cicon-eye"></span> Search</button>
      </div>
      <table className="settings-table">
        <thead>
          <tr><th>Postes</th><th>Employés</th><th>Actions</th></tr>
        </thead>
        <tbody>
          <tr>
            <td>Employés sans poste</td>
            <td><span className="settings-link">4</span></td>
            <td><span className="settings-link">Admissibilité</span></td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}

/* ===== CATEGORIES D'EMPLOI ===== */
function DonneesCategoriesEmploi({ onShowModal }) {
  return (
    <div>
      <h2>Catégories d'emploi</h2>
      <p className="settings-description">Structurez vos rôles et votre organisation avec des catégories de postes.</p>
      <div className="settings-info-banner">
        <span className="settings-link">En savoir plus sur les catégories d'emplois (s'ouvre dans un nouvel onglet).</span>
      </div>
      <button className="settings-add-btn" onClick={onShowModal}>+ Ajouter une catégorie d'emploi</button>
      <p style={{ color: '#888', fontSize: '14px' }}>Aucune catégorie d'emploi attribuée</p>
    </div>
  );
}

/* ===== EMPLACEMENTS ===== */
function DonneesEmplacements({ onShowModal }) {
  return (
    <div>
      <h2>Emplacements</h2>
      <p className="settings-description">Ici vous pouvez configurer les emplacements et leur affecter les employés</p>
      <p className="settings-description">Les emplacements ne sont pas liés aux équipes et n'ont pas d'impact sur eux en aucune façon.</p>
      <button className="settings-add-btn" onClick={onShowModal}>+ Ajouter un nouveau</button>
      <table className="settings-table">
        <thead>
          <tr><th>Titre</th><th>Employés</th><th>Actions</th></tr>
        </thead>
        <tbody>
          <tr>
            <td>Aucun emplacement attribué</td>
            <td><span className="settings-link">3</span></td>
            <td></td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}

/* ===== DOCUMENTS ===== */
function DonneesDocuments() {
  const [categories] = useState([
    { id: 1, titre: 'General', count: 0 },
    { id: 2, titre: 'Offboarding', count: 0 },
    { id: 3, titre: 'Onboarding', count: 0 },
  ]);
  const [autorisationTravail, setAutorisationTravail] = useState(false);

  return (
    <div>
      <h2>Catégories de documents</h2>
      <p className="settings-description">Sur cette page, vous pouvez ajouter des catégories pour le module Documents</p>
      <button className="settings-add-btn">+ Ajouter un nouveau</button>
      <table className="settings-table">
        <thead>
          <tr><th>Titre</th><th>Documents dans la catégorie</th><th>Actions</th></tr>
        </thead>
        <tbody>
          {categories.map(c => (
            <tr key={c.id}>
              <td>{c.titre}</td>
              <td>{c.count}</td>
              <td></td>
            </tr>
          ))}
        </tbody>
      </table>

      <h3>Suivre les données des employés avec des documents</h3>
      <p className="settings-description">Faire le suivi des données des employés telles que l'autorisation de travail</p>
      <div className="settings-card-toggle">
        <div className="card-content">
          <h4>Statut d'autorisation de travail</h4>
          <p>Stocke les documents d'autorisation de travail d'un employé et vous aide, grâce à des rapports et flux de travail, à vous assurer que ces documents sont à jour. <span className="settings-link">En savoir plus sur cette fonctionnalité (s'ouvre dans un nouvel onglet)</span></p>
        </div>
        <label className="settings-toggle">
          <input type="checkbox" checked={autorisationTravail} onChange={e => setAutorisationTravail(e.target.checked)} />
          <span className="toggle-slider"></span>
        </label>
      </div>
      <button className="settings-save-btn">Enregistrer</button>
    </div>
  );
}

/* ===== DOCUMENTS TRACABLES ===== */
function DonneesDocumentsTracables() {
  return (
    <div>
      <h2>Documents traçables</h2>
      <div className="settings-empty-state">
        <div className="empty-icon"><span className="cicon cicon-folder" style={{ fontSize: '60px', color: '#ccc' }}></span></div>
        <h3>Créez votre premier type de document traçable</h3>
        <p>Les documents traçables vous permettent de demander des documents spécifiques à vos employés.</p>
        <p>Par exemple :</p>
        <ul>
          <li>Résultats des tests Covid-19</li>
          <li>Habilitation de sécurité</li>
          <li>Certificats de formation des opérateurs</li>
        </ul>
        <p>Faites le suivi des documents qui ont été fournis et de leur date d'expiration.</p>
        <button className="settings-add-btn">+ Ajouter une catégorie de document traçable</button>
      </div>
    </div>
  );
}

/* ===== MODELES DE DOCUMENT ===== */
function DonneesModelesDocument() {
  return (
    <div>
      <h2>Modèles de document</h2>
      <p className="settings-description">Configurez un modèle standard et générez automatiquement des documents basés sur les données des employés</p>
      <button className="settings-add-btn">+ Nouveau modèle</button>

      <h3>Identifiants de document</h3>
      <p className="settings-description">Cette fonctionnalité vous permet de générer des identifiants de document uniques à l'aide d'un modèle personnalisé et de les allouer à des modèles de document.</p>
      <button className="settings-add-btn">+ Nouvel identifiant de document</button>
    </div>
  );
}

/* ===== CHAMPS PERSONNALISES ===== */
function DonneesChampsPersosnnalises() {
  return (
    <div>
      <h2>Champs personnalisés</h2>
      <p className="settings-description">Sur cette page, vous pouvez définir des champs personnalisés.</p>
      <button className="settings-add-btn">+ Ajouter un nouveau</button>

      <h3>Champs personnalisés enfants</h3>
      <p className="settings-description">Sur cette page, vous pouvez configurer les champs personnalisés des enfants d'employés.</p>
      <button className="settings-add-btn">+ Ajouter un nouveau</button>
    </div>
  );
}

/* ===== INFORMATIONS SUR LA DIVERSITE ===== */
function DonneesDiversite() {
  return (
    <div>
      <h2>Informations sur la diversité</h2>
      <p className="settings-description">Gérer les options de production de rapports sur la diversité dans votre organisation.</p>
      <div className="settings-card-toggle" style={{ flexDirection: 'column' }}>
        <h4 style={{ margin: '0 0 8px 0' }}>Race et ethnie</h4>
        <p style={{ fontSize: '13px', color: '#666', margin: '0 0 10px 0' }}>
          Cette fonctionnalité est réservée à certains pays et n'est pas applicable en France.
          Ces informations apparaîtront sous le profil de l'employé, sous Personnel.
        </p>
        <button className="settings-add-btn">+ Ajoutez la race et l'ethnie</button>
      </div>
    </div>
  );
}

/* ===== MOTIFS DE DEPARTS ===== */
function DonneesMotifsDeparts() {
  return (
    <div>
      <h2>Motifs de départs</h2>
      <p className="settings-description">Configurez les motifs de départ pour les employés quittant l'entreprise.</p>
      <button className="settings-add-btn">+ Ajouter un motif</button>
      <p style={{ color: '#888', fontSize: '14px' }}>Aucun motif de départ configuré</p>
    </div>
  );
}

/* ===== SITUATIONS D'EMPLOI ===== */
function DonneesSituationsEmploi() {
  return (
    <div>
      <h2>Situations d'emploi et régimes de travail</h2>
      <p className="settings-description">Gérez les types de situations d'emploi et les régimes de travail.</p>
      <button className="settings-add-btn">+ Ajouter un nouveau</button>
      <p style={{ color: '#888', fontSize: '14px' }}>Aucune situation configurée</p>
    </div>
  );
}

/* ===== LANGUES ===== */
function DonneesLangues() {
  return (
    <div>
      <h2>Langues</h2>
      <p className="settings-description">Gérez les langues disponibles pour les employés.</p>
      <button className="settings-add-btn">+ Ajouter une langue</button>
      <p style={{ color: '#888', fontSize: '14px' }}>Aucune langue supplémentaire configurée</p>
    </div>
  );
}

/* ===== REMUNERATION ===== */
function DonneesRemuneration() {
  return (
    <div>
      <h2>Rémunération</h2>
      <p className="settings-description">Configurez les paramètres de rémunération pour vos employés.</p>
      <button className="settings-add-btn">+ Ajouter un type de rémunération</button>
      <p style={{ color: '#888', fontSize: '14px' }}>Aucun type de rémunération configuré</p>
    </div>
  );
}

/* ===== EDITION DE MASSE ===== */
function DonneesEditionMasse() {
  return (
    <div>
      <h2>Édition de masse</h2>
      <p className="settings-description">Modifiez les données de plusieurs employés en même temps.</p>
      <button className="settings-add-btn">Commencer l'édition de masse</button>
    </div>
  );
}

/* ===== COMPOSANT PRINCIPAL ===== */
function SettingsDonneesEmployes({ subSection, employes }) {
  const [showModal, setShowModal] = useState(false);
  const [modalTitle, setModalTitle] = useState('');
  const [modalFieldLabel, setModalFieldLabel] = useState('');

  const openModal = (title, fieldLabel) => {
    setModalTitle(title);
    setModalFieldLabel(fieldLabel);
    setShowModal(true);
  };

  const renderContent = () => {
    switch (subSection) {
      case 'equipes': return <DonneesEquipes />;
      case 'formation': return <DonneesFormation />;
      case 'evenements-formation': return <DonneesEvenementsFormation />;
      case 'organigramme': return <DonneesOrganigramme employes={employes} />;
      case 'postes': return <DonneesPostes />;
      case 'categories-emploi': return <DonneesCategoriesEmploi onShowModal={() => openModal("Ajouter une option de catégorie d'emploi", "Nom de la catégorie d'emploi")} />;
      case 'emplacements': return <DonneesEmplacements onShowModal={() => openModal('Ajouter un emplacement', 'Titre')} />;
      case 'documents': return <DonneesDocuments />;
      case 'documents-tracables': return <DonneesDocumentsTracables />;
      case 'modeles-document': return <DonneesModelesDocument />;
      case 'champs-personnalises': return <DonneesChampsPersosnnalises />;
      case 'diversite': return <DonneesDiversite />;
      case 'motifs-departs': return <DonneesMotifsDeparts />;
      case 'situations-emploi': return <DonneesSituationsEmploi />;
      case 'langues': return <DonneesLangues />;
      case 'remuneration': return <DonneesRemuneration />;
      case 'edition-masse': return <DonneesEditionMasse />;
      default: return <DonneesEquipes />;
    }
  };

  return (
    <>
      {renderContent()}
      {showModal && (
        <div className="settings-modal-overlay" onClick={() => setShowModal(false)}>
          <div className="settings-modal" onClick={e => e.stopPropagation()}>
            <h3>{modalTitle}</h3>
            <div className="settings-form-group">
              <label>{modalFieldLabel}</label>
              <input className="settings-input" style={{ maxWidth: '100%' }} />
            </div>
            {modalTitle.includes('emplacement') && (
              <div className="settings-checkbox-group">
                <label><input type="checkbox" /> Utiliser comme emplacement d'employé par défaut</label>
              </div>
            )}
            <div className="modal-actions">
              <button className="modal-cancel" onClick={() => setShowModal(false)}>Annuler</button>
              <button className="modal-confirm" onClick={() => setShowModal(false)}>Ajouter</button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default SettingsDonneesEmployes;
