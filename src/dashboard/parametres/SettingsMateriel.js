import React, { useState } from 'react';

/* ===== INVENTAIRE ===== */
function MaterielInventaire() {
  const [showModal, setShowModal] = useState(false);

  return (
    <div>
      <h2>Inventaire du matériel</h2>
      <p className="settings-description">Ceci est une liste de tous le matériel de votre inventaire</p>
      <div className="settings-btn-row">
        <button className="settings-add-btn" onClick={() => setShowModal(true)}>Ajouter un nouveau</button>
        <button className="settings-outline-btn">Importer</button>
      </div>

      {showModal && (
        <div className="settings-modal-overlay" onClick={() => setShowModal(false)}>
          <div className="settings-modal" onClick={e => e.stopPropagation()}>
            <h3>Ajouter un nouveau matériel</h3>
            <div className="settings-form-group">
              <label>Nom de l'appareil</label>
              <input className="settings-input" style={{ maxWidth: '100%' }} />
            </div>
            <div className="settings-form-group">
              <label>Catégorie</label>
              <select className="settings-select" style={{ maxWidth: '100%' }}>
                <option>Aucune catégorie attribuée</option>
                <option>Ordinateur</option>
                <option>Téléphone portable</option>
              </select>
            </div>
            <div className="settings-form-group">
              <label>Description</label>
              <textarea className="settings-input" style={{ maxWidth: '100%', minHeight: '80px', resize: 'vertical' }}></textarea>
            </div>
            <div className="settings-form-group">
              <label>Numéro d'appareil <span className="help-icon">?</span></label>
              <input className="settings-input" style={{ maxWidth: '100%' }} />
            </div>
            <div className="settings-form-group">
              <label>Numéro de série</label>
              <input className="settings-input" style={{ maxWidth: '100%' }} />
            </div>
            <div className="modal-actions">
              <button className="modal-cancel" onClick={() => setShowModal(false)}>Annuler</button>
              <button className="modal-confirm" onClick={() => setShowModal(false)}>Enregistrer</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

/* ===== CATEGORIES ===== */
function MaterielCategories() {
  const categories = [
    { id: 0, nom: 'Aucune catégorie attribuée', count: 0, actions: false },
    { id: 1, nom: 'Ordinateur', count: 0, actions: true },
    { id: 2, nom: 'Téléphone portable', count: 0, actions: true },
  ];

  return (
    <div>
      <h2>Catégories de matériel</h2>
      <p className="settings-description">Sur cette page, vous pouvez définir les catégories du matériel de votre entreprise</p>
      <button className="settings-add-btn">Ajouter un nouveau</button>
      <table className="settings-table">
        <thead>
          <tr><th>Catégorie de matériel</th><th>Matériel dans la catégorie</th><th>Actions</th></tr>
        </thead>
        <tbody>
          {categories.map(c => (
            <tr key={c.id}>
              <td>{c.nom}</td>
              <td>{c.count}</td>
              <td>
                {c.actions && (
                  <>
                    <button className="action-btn"><span className="cicon cicon-pencil"></span></button>
                    <button className="action-btn delete"><span className="cicon cicon-trash"></span></button>
                  </>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/* ===== CHAMPS PERSONNALISES ===== */
function MaterielChampsPersonnalises() {
  return (
    <div>
      <h2>Champs personnalisés du matériel</h2>
      <p className="settings-description">Définissez des champs supplémentaires pour le matériel de votre entreprise.</p>
      <button className="settings-add-btn">+ Ajouter un nouveau</button>
    </div>
  );
}

/* ===== COMPOSANT PRINCIPAL ===== */
function SettingsMateriel({ subSection }) {
  switch (subSection) {
    case 'categories': return <MaterielCategories />;
    case 'champs-personnalises': return <MaterielChampsPersonnalises />;
    default: return <MaterielInventaire />;
  }
}

export default SettingsMateriel;
