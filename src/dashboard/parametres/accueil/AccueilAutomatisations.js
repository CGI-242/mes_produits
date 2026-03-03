import React, { useState } from 'react';
import useSettings from '../../../hooks/useSettings';

function AccueilAutomatisations({ cabinetId }) {
  const { data, setData, loading, saving, save } = useSettings('accueil-automatisations', cabinetId, { automatisations: [] });
  const [showModal, setShowModal] = useState(false);
  const [titre, setTitre] = useState('');
  const [fluxTravail, setFluxTravail] = useState('');
  const [actif, setActif] = useState(true);

  const handleSave = async () => {
    const newAutomatisation = {
      id: Date.now(),
      titre,
      fluxTravail,
      actif,
    };
    const updated = { ...data, automatisations: [...data.automatisations, newAutomatisation] };
    setData(updated);
    await save(updated);
    setTitre('');
    setFluxTravail('');
    setActif(true);
    setShowModal(false);
  };

  const handleDelete = async (id) => {
    const updated = { ...data, automatisations: data.automatisations.filter(a => a.id !== id) };
    setData(updated);
    await save(updated);
  };

  if (loading) {
    return <div className="settings-loading">Chargement...</div>;
  }

  return (
    <div>
      <h2>Automatisations</h2>
      <p className="settings-description">
        Configurez les déclencheurs lorsque certains flux de travail sont automatiquement affectés aux nouveaux employés en fonction de leurs équipes.
      </p>
      <button className="settings-add-btn" onClick={() => setShowModal(true)}>Ajouter un nouveau</button>

      <table className="settings-table">
        <thead>
          <tr><th>Titre</th><th>Flux de travail</th><th>Actif</th><th>Actions</th></tr>
        </thead>
        <tbody>
          {data.automatisations.map(a => (
            <tr key={a.id}>
              <td style={{ fontWeight: 600 }}>{a.titre}</td>
              <td>{a.fluxTravail}</td>
              <td>{a.actif ? 'Oui' : 'Non'}</td>
              <td>
                <button className="action-btn delete" onClick={() => handleDelete(a.id)}>
                  <span className="cicon cicon-trash"></span>
                </button>
              </td>
            </tr>
          ))}
          {data.automatisations.length === 0 && (
            <tr><td colSpan="4" style={{ textAlign: 'center', color: '#999' }}>Aucune automatisation configurée</td></tr>
          )}
        </tbody>
      </table>

      {showModal && (
        <div className="settings-modal-overlay" onClick={() => setShowModal(false)}>
          <div className="settings-modal" onClick={e => e.stopPropagation()}>
            <h3>Nouvelle automatisation de l'accueil et l'intégration</h3>
            <p className="settings-description">
              Une fois activée, l'automatisation de l'intégration attribuera un flux de travail d'accueil et intégration sélectionné aux nouveaux employés appartenant à l'emplacement, à l'équipe ou au poste sélectionné.
            </p>
            <div className="settings-form-group">
              <label>Titre</label>
              <input className="settings-input" style={{ maxWidth: '100%' }} value={titre} onChange={e => setTitre(e.target.value)} />
            </div>
            <div className="settings-form-group">
              <label>Flux de travail</label>
              <select className="settings-select" style={{ maxWidth: '100%' }} value={fluxTravail} onChange={e => setFluxTravail(e.target.value)}>
                <option value=""></option>
              </select>
            </div>
            <div className="settings-checkbox-group">
              <label>
                <input type="checkbox" checked={actif} onChange={e => setActif(e.target.checked)} />
                {' '}Actif
              </label>
            </div>
            <div className="settings-expand-list">
              <div className="settings-expand-item">
                <span>Équipes</span>
                <span className="cicon cicon-chevron-left"></span>
              </div>
              <div className="settings-expand-item">
                <span>Emplacements</span>
                <span className="cicon cicon-chevron-left"></span>
              </div>
              <div className="settings-expand-item">
                <span>Postes</span>
                <span className="cicon cicon-chevron-left"></span>
              </div>
            </div>
            <div className="modal-actions">
              <button className="modal-cancel" onClick={() => setShowModal(false)}>Annuler</button>
              <button className="modal-confirm" onClick={handleSave} disabled={saving}>
                {saving ? 'Enregistrement...' : 'Enregistrer'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default AccueilAutomatisations;
