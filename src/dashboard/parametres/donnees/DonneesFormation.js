import React, { useState } from 'react';
import useSettings from '../../../hooks/useSettings';

const defaultData = {
  typesFormation: [
    { id: 1, nom: "Manuel de l'employ\u00e9", typePaiement: '', formations: 0 },
    { id: 2, nom: 'Mentorat', typePaiement: '', formations: 0 },
    { id: 3, nom: 'Cours en ligne', typePaiement: '', formations: 0 },
    { id: 4, nom: 'Formation sur site', typePaiement: '', formations: 0 },
    { id: 5, nom: 'S\u00e9minaire', typePaiement: '', formations: 0 },
  ],
  typesPaiement: [
    { id: 1, nom: 'Facture', approbation: 'Approuv\u00e9 par responsable direct' },
    { id: 2, nom: 'Sans paiement', approbation: 'Approuv\u00e9 par responsable direct' },
    { id: 3, nom: 'Paiement en ligne', approbation: 'Approuv\u00e9 par responsable direct' },
  ],
};

function DonneesFormation({ cabinetId }) {
  const { data, setData, loading, save } = useSettings('formation', cabinetId, defaultData);

  const [showModal, setShowModal] = useState(false);
  const [modalType, setModalType] = useState(''); // 'formation' ou 'paiement'
  const [nom, setNom] = useState('');

  const typesFormation = data.typesFormation || [];
  const typesPaiement = data.typesPaiement || [];

  const openModal = (type) => {
    setModalType(type);
    setNom('');
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setModalType('');
    setNom('');
  };

  const handleAdd = () => {
    if (!nom.trim()) return;

    let updated;

    if (modalType === 'formation') {
      const maxId = typesFormation.length > 0
        ? Math.max(...typesFormation.map(t => t.id))
        : 0;
      const newItem = { id: maxId + 1, nom: nom.trim(), typePaiement: '', formations: 0 };
      updated = { ...data, typesFormation: [...typesFormation, newItem] };
    } else {
      const maxId = typesPaiement.length > 0
        ? Math.max(...typesPaiement.map(t => t.id))
        : 0;
      const newItem = { id: maxId + 1, nom: nom.trim(), approbation: 'Approuv\u00e9 par responsable direct' };
      updated = { ...data, typesPaiement: [...typesPaiement, newItem] };
    }

    setData(updated);
    save(updated);
    closeModal();
  };

  const handleDeleteFormation = (id) => {
    const updated = { ...data, typesFormation: typesFormation.filter(t => t.id !== id) };
    setData(updated);
    save(updated);
  };

  const handleDeletePaiement = (id) => {
    const updated = { ...data, typesPaiement: typesPaiement.filter(t => t.id !== id) };
    setData(updated);
    save(updated);
  };

  if (loading) {
    return <div className="settings-loading">Chargement...</div>;
  }

  return (
    <div>
      <h2>Types de formation</h2>
      <button className="settings-add-btn" onClick={() => openModal('formation')}>+ Ajouter un type de formation</button>
      <table className="settings-table">
        <thead>
          <tr><th>Nom</th><th>Types de paiement autoris\u00e9s</th><th>Formations</th><th>Actions</th></tr>
        </thead>
        <tbody>
          {typesFormation.map(t => (
            <tr key={t.id}>
              <td>{t.nom}</td>
              <td>{t.typePaiement}</td>
              <td>{t.formations}</td>
              <td>
                <button className="action-btn"><span className="cicon cicon-pencil"></span></button>
                <button className="action-btn delete" onClick={() => handleDeleteFormation(t.id)}><span className="cicon cicon-trash"></span></button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <h2>Types de paiement</h2>
      <p className="settings-description">Configurer diff\u00e9rentes options pour que les employ\u00e9s puissent payer pour la formation</p>
      <button className="settings-add-btn" onClick={() => openModal('paiement')}>+ Ajouter un type de paiement</button>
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
                <button className="action-btn delete" onClick={() => handleDeletePaiement(t.id)}><span className="cicon cicon-trash"></span></button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {showModal && (
        <div className="modal-overlay">
          <div className="modal-content">
            <h3>{modalType === 'formation' ? 'Ajouter un type de formation' : 'Ajouter un type de paiement'}</h3>
            <label>
              Nom
              <input
                type="text"
                value={nom}
                onChange={(e) => setNom(e.target.value)}
                placeholder={modalType === 'formation' ? 'Nom du type de formation' : 'Nom du type de paiement'}
              />
            </label>
            <div className="modal-actions">
              <button className="btn-secondary" onClick={closeModal}>Annuler</button>
              <button className="btn-primary" onClick={handleAdd}>Ajouter</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default DonneesFormation;
