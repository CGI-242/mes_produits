import React, { useState } from 'react';
import useSettings from '../../../hooks/useSettings';

const defaultEquipes = [
  { id: 1, titre: 'Employes sans equipe', employes: 4, managers: 0 },
];

function DonneesEquipes({ cabinetId }) {
  const { data, setData, loading, saving, save } = useSettings('equipes', cabinetId, { equipes: defaultEquipes });
  const [showModal, setShowModal] = useState(false);
  const [titre, setTitre] = useState('');

  const equipes = data.equipes || [];

  const handleAdd = async () => {
    if (!titre.trim()) return;
    const newEquipe = {
      id: Date.now(),
      titre: titre.trim(),
      employes: 0,
      managers: 0,
    };
    const updated = { ...data, equipes: [...equipes, newEquipe] };
    setData(updated);
    await save(updated);
    setTitre('');
    setShowModal(false);
  };

  const handleDelete = async (id) => {
    const updated = { ...data, equipes: equipes.filter(e => e.id !== id) };
    setData(updated);
    await save(updated);
  };

  if (loading) return <p>Chargement...</p>;

  return (
    <div>
      <h2>Equipes</h2>
      <button className="settings-add-btn" onClick={() => setShowModal(true)}>+ Ajouter un nouveau</button>
      <table className="settings-table">
        <thead>
          <tr><th>Titre</th><th>Employes</th><th>Managers</th><th>Actions</th></tr>
        </thead>
        <tbody>
          {equipes.map(e => (
            <tr key={e.id}>
              <td>{e.titre}</td>
              <td><span className="settings-link">{e.employes}</span></td>
              <td>{e.managers}</td>
              <td>
                {e.id !== 1 && (
                  <button className="action-btn delete" onClick={() => handleDelete(e.id)}>
                    <span className="cicon cicon-trash"></span>
                  </button>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {showModal && (
        <div className="settings-modal-overlay" onClick={() => setShowModal(false)}>
          <div className="settings-modal" onClick={e => e.stopPropagation()}>
            <h3>Ajouter une equipe</h3>
            <div className="settings-form-group">
              <label>Titre</label>
              <input
                className="settings-input"
                value={titre}
                onChange={e => setTitre(e.target.value)}
                placeholder="Nom de l'equipe"
                style={{ maxWidth: '100%' }}
              />
            </div>
            <div className="modal-actions">
              <button className="modal-cancel" onClick={() => { setShowModal(false); setTitre(''); }}>Annuler</button>
              <button className="modal-confirm" onClick={handleAdd} disabled={saving}>
                {saving ? 'Enregistrement...' : 'Enregistrer'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default DonneesEquipes;
