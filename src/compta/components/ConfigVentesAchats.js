import React, { useState } from 'react';
import Icon from '../../dashboard/Icon';

const PREFIXES = [
  { id: 'factures', label: 'Préfixe pour les factures' },
  { id: 'avoirs', label: 'Préfixe pour les avoirs' },
  { id: 'commandes', label: 'Préfixe des commandes' },
  { id: 'bons-livraison', label: 'Préfixe des bons de livraison' },
  { id: 'devis', label: 'Préfixe relatif au devis' },
];

function ConfigVentesAchats({ onClose, onSave }) {
  const [prefixes, setPrefixes] = useState(
    Object.fromEntries(PREFIXES.map(p => [p.id, 'N/A']))
  );
  const [showPrixRemises, setShowPrixRemises] = useState(true);
  const [tvaDom, setTvaDom] = useState(false);
  const [confirmationFinalisation, setConfirmationFinalisation] = useState(true);

  const handlePrefixChange = (id, value) => {
    setPrefixes(prev => ({ ...prev, [id]: value }));
  };

  const handleSave = () => {
    if (onSave) onSave({ prefixes, showPrixRemises, tvaDom, confirmationFinalisation });
  };

  return (
    <div className="compta-overlay">
      <div className="compta-overlay-content compta-config-overlay">
        <div className="compta-overlay-header">
          <div>
            <h2>Ventes et achats</h2>
            <p className="compta-overlay-subtitle">
              Configurez vos préfixes et vos préférences de flux de travail pour les documents de vente et d'achat.
            </p>
          </div>
          <button className="compta-overlay-close" onClick={onClose}>
            <Icon name="close" />
          </button>
        </div>

        <div className="compta-overlay-body">
          <div className="compta-config-form-section">
            <h3 className="compta-config-form-title">Préférences de vente par défaut</h3>

            <div className="compta-config-form-card">
              <p className="compta-config-form-desc">
                Configurez les préfixes de vos documents et d'autres paramètres de vente.
              </p>

              {PREFIXES.map(p => (
                <div key={p.id} className="compta-form-group">
                  <label className="compta-label">{p.label}</label>
                  <select
                    className="compta-input"
                    value={prefixes[p.id]}
                    onChange={(e) => handlePrefixChange(p.id, e.target.value)}
                  >
                    <option value="N/A">N/A</option>
                    <option value="FA">FA</option>
                    <option value="AV">AV</option>
                    <option value="CMD">CMD</option>
                    <option value="BL">BL</option>
                    <option value="DV">DV</option>
                  </select>
                </div>
              ))}

              <label className="compta-checkbox-row">
                <input
                  type="checkbox"
                  checked={showPrixRemises}
                  onChange={(e) => setShowPrixRemises(e.target.checked)}
                />
                Afficher les détails des prix et des remises dans les lignes du document.
              </label>

              <label className="compta-checkbox-row">
                <input
                  type="checkbox"
                  checked={tvaDom}
                  onChange={(e) => setTvaDom(e.target.checked)}
                />
                <span>
                  Taux de TVA pour les départements d'outre-mer (DOM) <span style={{ color: '#e53e3e' }}>*</span>
                  <br />
                  <span style={{ fontSize: 12, color: 'var(--couleur-texte-secondaire)' }}>
                    Activez l'option pour sélectionner les taux de TVA pour les DOM dans les documents des ventes.
                  </span>
                </span>
              </label>
            </div>
          </div>

          <div className="compta-config-form-section">
            <h3 className="compta-config-form-title">Préférences pour le flux de travail des factures de vente</h3>

            <div className="compta-config-form-card">
              <p className="compta-config-form-desc" style={{ color: 'var(--couleur-texte-secondaire)', fontStyle: 'italic' }}>
                Choisissez comment finaliser et comptabiliser les factures de vente ainsi que les acomptes et les avoirs.
              </p>

              <label className="compta-checkbox-row">
                <input
                  type="checkbox"
                  checked={confirmationFinalisation}
                  onChange={(e) => setConfirmationFinalisation(e.target.checked)}
                />
                <span>
                  Afficher une confirmation avant chaque finalisation
                  <br />
                  <span style={{ fontSize: 12, color: 'var(--couleur-texte-secondaire)' }}>
                    Vérifiez les informations clés chaque fois que vous finalisez un document.
                  </span>
                </span>
              </label>
            </div>
          </div>
        </div>

        <div className="compta-overlay-footer">
          <button className="compta-btn-secondary" onClick={onClose}>Annuler</button>
          <button className="compta-btn-primary" onClick={handleSave}>Enregistrer</button>
        </div>
      </div>
    </div>
  );
}

export default ConfigVentesAchats;
