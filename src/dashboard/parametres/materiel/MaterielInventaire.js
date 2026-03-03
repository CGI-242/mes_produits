import React, { useState } from 'react';
import useSettings from '../../../hooks/useSettings';

function MaterielInventaire({ cabinetId }) {
  const { data, setData, loading, save } = useSettings('materiel-inventaire', cabinetId, { materiels: [] });
  const [showModal, setShowModal] = useState(false);
  const [nom, setNom] = useState('');
  const [categorie, setCategorie] = useState('Aucune catégorie attribuée');
  const [description, setDescription] = useState('');
  const [numeroAppareil, setNumeroAppareil] = useState('');
  const [numeroSerie, setNumeroSerie] = useState('');

  const resetForm = () => {
    setNom('');
    setCategorie('Aucune catégorie attribuée');
    setDescription('');
    setNumeroAppareil('');
    setNumeroSerie('');
  };

  const handleSave = () => {
    if (!nom.trim()) return;
    const newMateriel = {
      id: Date.now(),
      nom: nom.trim(),
      categorie,
      description: description.trim(),
      numeroAppareil: numeroAppareil.trim(),
      numeroSerie: numeroSerie.trim(),
    };
    const updated = { ...data, materiels: [...data.materiels, newMateriel] };
    setData(updated);
    save(updated);
    resetForm();
    setShowModal(false);
  };

  if (loading) {
    return <div>Chargement...</div>;
  }

  return (
    <div>
      <h2>Inventaire du matériel</h2>
      <p className="settings-description">Ceci est une liste de tous le matériel de votre inventaire</p>
      <div className="settings-btn-row">
        <button className="settings-add-btn" onClick={() => setShowModal(true)}>Ajouter un nouveau</button>
        <button className="settings-outline-btn">Importer</button>
      </div>

      <table className="settings-table">
        <thead>
          <tr>
            <th>Nom</th>
            <th>Catégorie</th>
            <th>Description</th>
            <th>N° appareil</th>
            <th>N° série</th>
          </tr>
        </thead>
        <tbody>
          {data.materiels.length === 0 ? (
            <tr>
              <td colSpan="5" style={{ textAlign: 'center', color: '#999' }}>Aucun matériel enregistré</td>
            </tr>
          ) : (
            data.materiels.map((m) => (
              <tr key={m.id}>
                <td>{m.nom}</td>
                <td>{m.categorie}</td>
                <td>{m.description}</td>
                <td>{m.numeroAppareil}</td>
                <td>{m.numeroSerie}</td>
              </tr>
            ))
          )}
        </tbody>
      </table>

      {showModal && (
        <div className="settings-modal-overlay" onClick={() => setShowModal(false)}>
          <div className="settings-modal" onClick={e => e.stopPropagation()}>
            <h3>Ajouter un nouveau matériel</h3>
            <div className="settings-form-group">
              <label>Nom de l'appareil</label>
              <input className="settings-input" style={{ maxWidth: '100%' }} value={nom} onChange={e => setNom(e.target.value)} />
            </div>
            <div className="settings-form-group">
              <label>Catégorie</label>
              <select className="settings-select" style={{ maxWidth: '100%' }} value={categorie} onChange={e => setCategorie(e.target.value)}>
                <option>Aucune catégorie attribuée</option>
                <option>Ordinateur</option>
                <option>Téléphone portable</option>
              </select>
            </div>
            <div className="settings-form-group">
              <label>Description</label>
              <textarea className="settings-input" style={{ maxWidth: '100%', minHeight: '80px', resize: 'vertical' }} value={description} onChange={e => setDescription(e.target.value)}></textarea>
            </div>
            <div className="settings-form-group">
              <label>Numéro d'appareil <span className="help-icon">?</span></label>
              <input className="settings-input" style={{ maxWidth: '100%' }} value={numeroAppareil} onChange={e => setNumeroAppareil(e.target.value)} />
            </div>
            <div className="settings-form-group">
              <label>Numéro de série</label>
              <input className="settings-input" style={{ maxWidth: '100%' }} value={numeroSerie} onChange={e => setNumeroSerie(e.target.value)} />
            </div>
            <div className="modal-actions">
              <button className="modal-cancel" onClick={() => setShowModal(false)}>Annuler</button>
              <button className="modal-confirm" onClick={handleSave}>Enregistrer</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default MaterielInventaire;
