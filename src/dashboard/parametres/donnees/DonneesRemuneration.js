import React, { useState } from 'react';
import useSettings from '../../../hooks/useSettings';

const defaultData = {
  typesRemuneration: [
    { id: 1, nom: 'Salaire', periode: 'Paiement continu' },
    { id: 2, nom: 'Prime', periode: 'Paiement unique' },
    { id: 3, nom: 'Ponctuel', periode: 'Paiement unique' },
  ],
  motifsRemuneration: [
    { id: 1, nom: 'Augmentation annuelle' },
    { id: 2, nom: 'Promotion' },
    { id: 3, nom: "Salaire après période d'essai" },
    { id: 4, nom: 'Diminution de salaire' },
    { id: 5, nom: 'Salaire de départ' },
  ],
};

function DonneesRemuneration({ cabinetId }) {
  const { data, setData, loading, saving, save } = useSettings('remuneration', cabinetId, defaultData);

  const [showModal, setShowModal] = useState(false);
  const [modalType, setModalType] = useState('type'); // 'type' ou 'motif'
  const [nom, setNom] = useState('');
  const [periode, setPeriode] = useState('Paiement continu');

  const openModal = (type) => {
    setModalType(type);
    setNom('');
    setPeriode('Paiement continu');
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setNom('');
    setPeriode('Paiement continu');
  };

  const handleAdd = () => {
    if (!nom.trim()) return;

    let updatedData;

    if (modalType === 'type') {
      const maxId = data.typesRemuneration.length > 0
        ? Math.max(...data.typesRemuneration.map(t => t.id))
        : 0;
      const newItem = { id: maxId + 1, nom: nom.trim(), periode };
      updatedData = {
        ...data,
        typesRemuneration: [...data.typesRemuneration, newItem],
      };
    } else {
      const maxId = data.motifsRemuneration.length > 0
        ? Math.max(...data.motifsRemuneration.map(m => m.id))
        : 0;
      const newItem = { id: maxId + 1, nom: nom.trim() };
      updatedData = {
        ...data,
        motifsRemuneration: [...data.motifsRemuneration, newItem],
      };
    }

    setData(updatedData);
    save(updatedData);
    closeModal();
  };

  const handleDeleteType = (id) => {
    const updatedData = {
      ...data,
      typesRemuneration: data.typesRemuneration.filter(t => t.id !== id),
    };
    setData(updatedData);
    save(updatedData);
  };

  const handleDeleteMotif = (id) => {
    const updatedData = {
      ...data,
      motifsRemuneration: data.motifsRemuneration.filter(m => m.id !== id),
    };
    setData(updatedData);
    save(updatedData);
  };

  if (loading) {
    return <div>Chargement...</div>;
  }

  return (
    <div>
      <h2>Remuneration</h2>
      <button className="settings-outline-btn">Importer des donnees</button>
      <button
        className="settings-save-btn"
        style={{ marginTop: 0, marginLeft: '10px' }}
        onClick={() => save()}
        disabled={saving}
      >
        {saving ? 'Enregistrement...' : 'Enregistrer'}
      </button>

      <h3>Types de remuneration</h3>
      <button className="settings-add-btn" onClick={() => openModal('type')}>
        Ajouter un type de remuneration
      </button>
      <table className="settings-table">
        <thead>
          <tr><th>Nom</th><th>Periode de remuneration</th><th>Actions</th></tr>
        </thead>
        <tbody>
          {data.typesRemuneration.map(t => (
            <tr key={t.id}>
              <td>{t.nom}</td>
              <td>{t.periode}</td>
              <td>
                <button className="action-btn"><span className="cicon cicon-pencil"></span></button>
                <button className="action-btn delete" onClick={() => handleDeleteType(t.id)}>
                  <span className="cicon cicon-trash"></span>
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <h3>Motifs de remuneration</h3>
      <p className="settings-description">
        Les raisons ne sont utilisees que pour les types de paiement continu tels que "Salaire".
        Les types de paiement uniques n'ont pas de "motif de remuneration".
      </p>
      <button className="settings-add-btn" onClick={() => openModal('motif')}>
        Ajouter une raison de remuneration
      </button>
      <table className="settings-table">
        <thead>
          <tr><th>Nom</th><th>Actions</th></tr>
        </thead>
        <tbody>
          {data.motifsRemuneration.map(m => (
            <tr key={m.id}>
              <td>{m.nom}</td>
              <td>
                <button className="action-btn"><span className="cicon cicon-pencil"></span></button>
                <button className="action-btn delete" onClick={() => handleDeleteMotif(m.id)}>
                  <span className="cicon cicon-trash"></span>
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {showModal && (
        <div className="modal-overlay">
          <div className="modal-content">
            <h3>
              {modalType === 'type'
                ? 'Ajouter un type de remuneration'
                : 'Ajouter un motif de remuneration'}
            </h3>
            <div className="form-group">
              <label>Nom</label>
              <input
                type="text"
                value={nom}
                onChange={e => setNom(e.target.value)}
                placeholder="Nom"
              />
            </div>
            {modalType === 'type' && (
              <div className="form-group">
                <label>Periode de remuneration</label>
                <select value={periode} onChange={e => setPeriode(e.target.value)}>
                  <option value="Paiement continu">Paiement continu</option>
                  <option value="Paiement unique">Paiement unique</option>
                </select>
              </div>
            )}
            <div className="modal-actions">
              <button className="settings-outline-btn" onClick={closeModal}>Annuler</button>
              <button className="settings-save-btn" onClick={handleAdd}>Ajouter</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default DonneesRemuneration;
