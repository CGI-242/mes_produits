import React, { useState } from 'react';
import useSettings from '../../../hooks/useSettings';

const defaultData = {
  affecterNumero: false,
  numeroDepart: '1',
  suivreAutorisation: false,
  situations: [
    { id: 0, nom: "Aucune situation d'emploi assignée", employes: 0, etp: '', actions: false },
    { id: 1, nom: 'Temps plein', employes: 0, etp: '1.0', actions: true },
    { id: 2, nom: 'À temps partiel', employes: 0, etp: '0.5', actions: true },
    { id: 3, nom: 'Contrat', employes: 0, etp: '1.0', actions: true },
    { id: 4, nom: 'Interne', employes: 0, etp: '1.0', actions: true },
  ],
  regimes: [
    { id: 1, nom: 'Temps plein', employes: 0, heures: '40h 0m', duree: '1 semaine' },
  ],
};

function DonneesSituationsEmploi({ cabinetId }) {
  const { data, setData, loading, saving, save } = useSettings('situations-emploi', cabinetId, defaultData);
  const [showSituationModal, setShowSituationModal] = useState(false);
  const [newNom, setNewNom] = useState('');
  const [newEtp, setNewEtp] = useState('1.0');
  const [editingId, setEditingId] = useState(null);
  const [editingValue, setEditingValue] = useState('');
  const [editingEtp, setEditingEtp] = useState('');

  const situations = data.situations || [];
  const regimes = data.regimes || [];

  const handleChange = (champ, valeur) => {
    setData({ ...data, [champ]: valeur });
  };

  // --- Édition inline ---
  const startEdit = (s) => {
    setEditingId(s.id);
    setEditingValue(s.nom);
    setEditingEtp(s.etp);
  };

  const confirmEdit = () => {
    if (!editingValue.trim()) return;
    const updated = { ...data, situations: situations.map(s => s.id === editingId ? { ...s, nom: editingValue.trim(), etp: editingEtp } : s) };
    setData(updated);
    save(updated);
    setEditingId(null);
  };

  const cancelEdit = () => {
    setEditingId(null);
  };

  // --- Suppression ---
  const handleDelete = (id) => {
    const updated = { ...data, situations: situations.filter(s => s.id !== id) };
    setData(updated);
    save(updated);
  };

  // --- Ajout via modale ---
  const handleAddSituation = () => {
    if (!newNom.trim()) return;
    const maxId = situations.reduce((max, s) => Math.max(max, s.id), 0);
    const newSituation = { id: maxId + 1, nom: newNom.trim(), employes: 0, etp: newEtp, actions: true };
    const updated = { ...data, situations: [...situations, newSituation] };
    setData(updated);
    save(updated);
    setNewNom('');
    setNewEtp('1.0');
    setShowSituationModal(false);
  };

  if (loading) return <p>Chargement...</p>;

  return (
    <div>
      <h2>Statuts d'emploi et modes de travail</h2>

      <h3>Affectation de numéro d'employé</h3>
      <p className="settings-description">Cette fonctionnalité vous permet de générer et d'attribuer un numéro d'employé. Lire la suite dans notre <span className="settings-link">base de connaissances</span></p>
      <div className="settings-checkbox-group">
        <label>
          <input type="checkbox" checked={data.affecterNumero} onChange={e => handleChange('affecterNumero', e.target.checked)} />
          Affecter le numéro d'employé automatiquement. Commencez la numérotation à partir de
          <input className="settings-input" value={data.numeroDepart} onChange={e => handleChange('numeroDepart', e.target.value)} style={{ width: '60px', maxWidth: '60px', marginLeft: '8px', display: 'inline-block' }} />
          <span className="help-icon" style={{ marginLeft: '4px' }}>?</span>
        </label>
      </div>
      <button className="settings-save-btn" onClick={() => save()} disabled={saving}>
        {saving ? 'Enregistrement...' : 'Enregistrer'}
      </button>

      <h3>Situations d'emploi</h3>
      <p className="settings-description">Vous pouvez définir des situations d'emploi à cet endroit.</p>
      <button className="settings-add-btn" onClick={() => setShowSituationModal(true)}>+ Ajouter un nouveau</button>
      <table className="settings-table">
        <thead>
          <tr><th>Situation d'emploi</th><th>Employés</th><th>ETP</th><th>Actions</th></tr>
        </thead>
        <tbody>
          {situations.map(s => (
            <tr key={s.id}>
              <td>
                {editingId === s.id ? (
                  <input className="settings-input" value={editingValue} onChange={e => setEditingValue(e.target.value)} onKeyDown={e => { if (e.key === 'Enter') confirmEdit(); if (e.key === 'Escape') cancelEdit(); }} autoFocus style={{ maxWidth: '200px' }} />
                ) : s.nom}
              </td>
              <td>{s.employes > 0 ? <span className="settings-link">{s.employes}</span> : s.employes}</td>
              <td>
                {editingId === s.id ? (
                  <input className="settings-input" value={editingEtp} onChange={e => setEditingEtp(e.target.value)} style={{ maxWidth: '60px' }} />
                ) : s.etp}
              </td>
              <td>
                {s.actions && (
                  editingId === s.id ? (
                    <>
                      <button className="action-btn" onClick={confirmEdit} title="Confirmer">&#10003;</button>
                      <button className="action-btn" onClick={cancelEdit} title="Annuler">&#10005;</button>
                    </>
                  ) : (
                    <>
                      <span className="settings-link" style={{ marginRight: '10px' }}>Admissibilité</span>
                      <button className="action-btn" onClick={() => startEdit(s)}><span className="cicon cicon-pencil"></span></button>
                      <button className="action-btn delete" onClick={() => handleDelete(s.id)}><span className="cicon cicon-trash"></span></button>
                    </>
                  )
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <h3>Statut d'autorisation de travail</h3>
      <p className="settings-description">Cette fonctionnalité vous permet de faire le suivi de l'autorisation de travail d'un employé et de vous assurer qu'elle soit toujours à jour. <span className="settings-link">En savoir plus sur cette fonctionnalité</span></p>
      <div className="settings-checkbox-group">
        <label>
          <input type="checkbox" checked={data.suivreAutorisation} onChange={e => handleChange('suivreAutorisation', e.target.checked)} />
          Suivre le statut d'autorisation de travail des employés
        </label>
      </div>
      <button className="settings-save-btn" onClick={() => save()} disabled={saving}>
        {saving ? 'Enregistrement...' : 'Enregistrer'}
      </button>

      <h3>Régimes de travail</h3>
      <p className="settings-description">Vous pouvez configurer ici les modes de travail. Par défaut, tous les employés sont automatiquement affectés au mode « Temps plein ».</p>
      <button className="settings-add-btn">+ Ajouter un régime de travail</button>
      <table className="settings-table">
        <thead>
          <tr><th>Régime de travail</th><th>Employés</th><th>Heures totales</th><th>Durée</th></tr>
        </thead>
        <tbody>
          {regimes.map(r => (
            <tr key={r.id}>
              <td><span className="settings-link">{r.nom}</span></td>
              <td>{r.employes}</td>
              <td>{r.heures}</td>
              <td>{r.duree}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <h3>Régimes de travail historiques</h3>
      <p className="settings-description">Sur cette page, vous pouvez configurer des changements de régimes de travail historiques au fil du temps. Par exemple, passer de régimes "à temps partiel" à des modèles "à temps plein".</p>
      <button className="settings-add-btn">Ajouter un nouveau</button>

      {showSituationModal && (
        <div className="settings-modal-overlay" onClick={() => setShowSituationModal(false)}>
          <div className="settings-modal" onClick={e => e.stopPropagation()}>
            <h3>Ajouter une situation d'emploi</h3>
            <div className="settings-form-group">
              <label>Nom</label>
              <input className="settings-input" style={{ maxWidth: '100%' }} value={newNom} onChange={e => setNewNom(e.target.value)} />
            </div>
            <div className="settings-form-group">
              <label>Équivalent temps plein <span className="help-icon">?</span></label>
              <input className="settings-input" value={newEtp} onChange={e => setNewEtp(e.target.value)} style={{ maxWidth: '100px' }} />
            </div>
            <div className="settings-checkbox-group">
              <label><input type="checkbox" /> Ignorer les jours de week-end par défaut pour ce type d'emploi</label>
            </div>
            <div className="modal-actions">
              <button className="modal-cancel" onClick={() => setShowSituationModal(false)}>Annuler</button>
              <button className="modal-confirm" onClick={handleAddSituation} disabled={!newNom.trim()}>Enregistrer</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default DonneesSituationsEmploi;
