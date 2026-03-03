import React, { useState } from 'react';
import useSettings from '../../hooks/useSettings';

function SettingsFluxTravail({ cabinetId }) {
  const { data, setData, loading, saving, save } = useSettings('flux-travail', cabinetId, { workflows: [] });
  const [showModal, setShowModal] = useState(false);
  const [nom, setNom] = useState('');
  const [evenement, setEvenement] = useState('');

  const handleSaveWorkflow = async () => {
    if (!nom.trim()) return;
    const newWorkflow = {
      id: Date.now(),
      nom: nom.trim(),
      evenement,
      creeLe: new Date().toISOString(),
    };
    const updated = { ...data, workflows: [...data.workflows, newWorkflow] };
    setData(updated);
    await save(updated);
    setNom('');
    setEvenement('');
    setShowModal(false);
  };

  const handleDelete = async (id) => {
    const updated = { ...data, workflows: data.workflows.filter(w => w.id !== id) };
    setData(updated);
    await save(updated);
  };

  if (loading) return <p>Chargement...</p>;

  return (
    <div>
      <h2>Flux de travail</h2>
      <p className="settings-description">
        Créez des flux de travail pour envoyer des e-mails ou créez des tâches en fonction des événements qui se produisent dans votre entreprise.
      </p>

      {data.workflows.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '40px 0' }}>
          <h3>Préparez votre premier flux de travail</h3>
          <p className="settings-description">
            Automatisez vos tâches avec des flux de travail. Jetez un oeil à quelques idées de flux de travail pour vous aider à démarrer.
          </p>
          <button className="settings-add-btn" onClick={() => setShowModal(true)}>Ajouter un flux de travail</button>
        </div>
      ) : (
        <>
          <button className="settings-add-btn" onClick={() => setShowModal(true)}>+ Ajouter un flux de travail</button>
          <table className="settings-table">
            <thead>
              <tr>
                <th>Nom</th>
                <th>Événement déclencheur</th>
                <th>Date de création</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {data.workflows.map(w => (
                <tr key={w.id}>
                  <td>{w.nom}</td>
                  <td>{w.evenement || '—'}</td>
                  <td>{new Date(w.creeLe).toLocaleDateString('fr-FR')}</td>
                  <td>
                    <button className="action-btn delete" onClick={() => handleDelete(w.id)}>
                      <span className="cicon cicon-trash"></span>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </>
      )}

      {showModal && (
        <div className="settings-modal-overlay" onClick={() => setShowModal(false)}>
          <div className="settings-modal" onClick={e => e.stopPropagation()}>
            <h3>Créer une nouvelle recette</h3>
            <div className="settings-form-group">
              <label>Nom</label>
              <input className="settings-input" style={{ maxWidth: '100%' }} value={nom} onChange={e => setNom(e.target.value)} />
            </div>
            <div style={{ border: '1px solid #e0e0e0', borderRadius: '8px', padding: '16px', marginBottom: '16px' }}>
              <div className="settings-form-group">
                <label>Événement déclencheur</label>
                <select className="settings-select" style={{ maxWidth: '200px' }} value={evenement} onChange={e => setEvenement(e.target.value)}>
                  <option value=""></option>
                </select>
              </div>
            </div>
            <div style={{ textAlign: 'center', color: '#00815d', fontSize: '24px', margin: '16px 0' }}>&#8595;</div>
            <div className="modal-actions">
              <button className="modal-cancel" onClick={() => setShowModal(false)}>Annuler</button>
              <button className="modal-confirm" onClick={handleSaveWorkflow} disabled={saving}>
                {saving ? 'Enregistrement...' : 'Enregistrer un flux de travail'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default SettingsFluxTravail;
