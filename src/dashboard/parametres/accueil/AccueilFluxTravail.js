import React, { useState } from 'react';

function AccueilFluxTravail() {
  const [showForm, setShowForm] = useState(false);
  const [titre, setTitre] = useState('');
  const [description, setDescription] = useState('');
  const [toutesEquipes, setToutesEquipes] = useState(true);

  return (
    <div>
      <h2>Flux de travail d'accueil et intégration</h2>
      {!showForm ? (
        <button className="settings-add-btn" onClick={() => setShowForm(true)}>Ajouter un nouveau</button>
      ) : (
        <div>
          <h3>Flux de travail</h3>
          <div className="settings-form-group">
            <label>Titre</label>
            <input className="settings-input" value={titre} onChange={e => setTitre(e.target.value)} />
          </div>
          <div className="settings-form-group">
            <label>Description (facultatif)</label>
            <textarea className="settings-input" style={{ minHeight: '80px', resize: 'vertical' }} value={description} onChange={e => setDescription(e.target.value)}></textarea>
          </div>
          <div style={{ marginBottom: '16px' }}>
            <strong>Disponible pour les employés de</strong>
            <div className="settings-checkbox-group">
              <label>
                <input type="checkbox" checked={toutesEquipes} onChange={e => setToutesEquipes(e.target.checked)} />
                {' '}Toutes les équipes
              </label>
            </div>
          </div>
          <h3>Tâches</h3>
          <p className="settings-description">
            Vous n'avez aucune tâche d'accueil et intégration dans ce flux de travail. Cliquez sur '+' pour commencer à ajouter
          </p>
          <button className="settings-add-btn" style={{ borderRadius: '50%', width: '36px', height: '36px', padding: 0, fontSize: '20px' }}>+</button>
          <div className="modal-actions" style={{ marginTop: '24px' }}>
            <button className="modal-cancel" onClick={() => setShowForm(false)}>Annuler</button>
            <button className="modal-confirm" onClick={() => setShowForm(false)}>Enregistrer</button>
          </div>
        </div>
      )}
    </div>
  );
}

export default AccueilFluxTravail;
