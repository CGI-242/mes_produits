import React, { useState } from 'react';
import Icon from '../../dashboard/Icon';

const TABS = [
  { id: 'identification', label: 'Identification' },
  { id: 'contacts', label: 'Contacts' },
];

function SalarieForm({ onClose, onSave }) {
  const [activeTab, setActiveTab] = useState('identification');
  const [matricule, setMatricule] = useState('');
  const [prenomNom, setPrenomNom] = useState('');
  const [nomAbrege, setNomAbrege] = useState('');
  const [domaineActivite, setDomaineActivite] = useState('');
  const [compte, setCompte] = useState('');
  const [commentaires, setCommentaires] = useState('');
  const [inactif, setInactif] = useState(false);

  const handleSave = () => {
    if (!prenomNom.trim()) return;
    if (onSave) onSave({
      matricule, prenomNom, nomAbrege, domaineActivite, compte, commentaires, inactif,
    });
  };

  return (
    <div className="compta-overlay">
      <div className="compta-overlay-content tiers-form-overlay">
        <button className="tiers-form-close" onClick={onClose}>
          <Icon name="close" />
        </button>

        {/* Solde */}
        <div className="tiers-form-soldes">
          <div className="tiers-solde-card">
            <span className="tiers-solde-amount">0,00 €</span>
            <span className="tiers-solde-label">Solde</span>
          </div>
        </div>

        {/* Onglets */}
        <div className="tiers-form-tabs">
          {TABS.map(tab => (
            <button
              key={tab.id}
              className={`tiers-form-tab ${activeTab === tab.id ? 'active' : ''}`}
              onClick={() => setActiveTab(tab.id)}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="tiers-form-body">
          {activeTab === 'identification' && (
            <div className="tiers-form-cols">
              <div className="tiers-form-col-left">
                <h3 className="tiers-form-section-title">Information générale</h3>

                <div className="compta-form-group">
                  <label className="compta-label">Matricule</label>
                  <input type="text" className="compta-input" value={matricule}
                    onChange={(e) => setMatricule(e.target.value)} />
                </div>
                <div className="compta-form-group">
                  <label className="compta-label">Prénom et Nom <span className="required">*</span></label>
                  <input type="text" className="compta-input" value={prenomNom}
                    onChange={(e) => setPrenomNom(e.target.value)} required />
                </div>
                <div className="compta-form-group">
                  <label className="compta-label">Nom abrégé</label>
                  <input type="text" className="compta-input" value={nomAbrege}
                    onChange={(e) => setNomAbrege(e.target.value)} />
                </div>
                <div className="compta-form-group">
                  <label className="compta-label">Domaine d'activité</label>
                  <select className="compta-input" value={domaineActivite}
                    onChange={(e) => setDomaineActivite(e.target.value)}>
                    <option value="">Sélectionner...</option>
                    <option value="Administration">Administration</option>
                    <option value="Commerce">Commerce</option>
                    <option value="Production">Production</option>
                  </select>
                </div>

                <h3 className="tiers-form-section-title" style={{ marginTop: 24 }}>Informations comptables</h3>
                <div className="compta-form-group">
                  <label className="compta-label">Compte</label>
                  <select className="compta-input" value={compte}
                    onChange={(e) => setCompte(e.target.value)}>
                    <option value="">Sélectionner...</option>
                    <option value="421000">421000 – Personnel – Rémunérations dues</option>
                  </select>
                </div>

                <h3 className="tiers-form-section-title" style={{ marginTop: 24 }}>Information complémentaire</h3>
                <div className="compta-form-group">
                  <label className="compta-label">Commentaires</label>
                  <textarea className="compta-input compta-textarea" rows={4} value={commentaires}
                    onChange={(e) => setCommentaires(e.target.value)} />
                </div>

                <div className="tiers-toggle-row">
                  <label className="compta-label">Inactif</label>
                  <button type="button" className={`tiers-toggle ${inactif ? 'on' : ''}`}
                    onClick={() => setInactif(!inactif)}>
                    {inactif ? 'ON' : 'OFF'}
                  </button>
                </div>
              </div>

              <div className="tiers-form-col-right">
                <h3 className="tiers-form-section-title">Adresse et coordonnées</h3>
                <div className="compta-form-group">
                  <label className="compta-label">Adresse</label>
                  <div className="tiers-address-card">
                    <div className="tiers-address-content" />
                    <button type="button" className="tiers-address-edit">
                      <Icon name="edit" size="sm" color="green" /> Modifier
                    </button>
                  </div>
                </div>
                <div className="compta-form-group">
                  <label className="compta-label">Modes de contact</label>
                  <div className="tiers-address-card">
                    <div className="tiers-address-content" />
                    <button type="button" className="tiers-address-edit">
                      <Icon name="edit" size="sm" color="green" /> Modifier
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'contacts' && (
            <div className="tiers-tab-content">
              <button className="compta-btn-create">+ Ajouter</button>
              <div className="tiers-empty-tab" />
            </div>
          )}
        </div>

        <div className="tiers-form-footer">
          <button className="compta-btn-secondary" onClick={onClose}>Annuler</button>
          <button className="compta-btn-primary" onClick={handleSave} disabled={!prenomNom.trim()}>
            Enregistrer
          </button>
        </div>
      </div>
    </div>
  );
}

export default SalarieForm;
