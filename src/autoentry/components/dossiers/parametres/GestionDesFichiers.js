import React, { useState } from 'react';
import { FORMATS_ACCEPTES, MAX_UPLOAD_SIZE_MB } from '../../../AutoEntryData';

function GestionDesFichiers({ onToast }) {
  const [formatsActifs, setFormatsActifs] = useState(FORMATS_ACCEPTES);
  const [tailleMax, setTailleMax] = useState(MAX_UPLOAD_SIZE_MB);
  const [doublonsAuto, setDoublonsAuto] = useState(true);
  const [renommageAuto, setRenommageAuto] = useState(false);

  const toggleFormat = (format) => {
    setFormatsActifs(prev =>
      prev.includes(format) ? prev.filter(f => f !== format) : [...prev, format]
    );
  };

  const handleSave = () => {
    if (onToast) onToast('Paramètres fichiers enregistrés');
  };

  const allFormats = ['.pdf', '.jpg', '.jpeg', '.png', '.tiff', '.bmp', '.gif', '.doc', '.docx', '.xls', '.xlsx'];

  return (
    <div className="ae-param-section">
      <h3 className="ae-param-title">Gestion des fichiers</h3>
      <p className="ae-param-desc">Configuration des formats acceptés et du traitement des fichiers.</p>

      <h4 className="ae-param-subtitle">Formats acceptés</h4>
      <div className="ae-formats-grid">
        {allFormats.map(fmt => (
          <label key={fmt} className="ae-checkbox-row">
            <input
              type="checkbox"
              checked={formatsActifs.includes(fmt)}
              onChange={() => toggleFormat(fmt)}
            />
            <span>{fmt}</span>
          </label>
        ))}
      </div>

      <div className="ae-form-group" style={{ maxWidth: 300, marginTop: 16 }}>
        <label className="ae-label">Taille maximale par fichier (Mo)</label>
        <input
          type="number"
          className="ae-input"
          value={tailleMax}
          onChange={(e) => setTailleMax(parseInt(e.target.value) || 1)}
          min="1"
          max="100"
        />
      </div>

      <h4 className="ae-param-subtitle">Traitement</h4>
      <div className="ae-toggle-row">
        <span className="ae-toggle-label">Détection automatique des doublons</span>
        <label className="ae-switch">
          <input type="checkbox" checked={doublonsAuto} onChange={(e) => setDoublonsAuto(e.target.checked)} />
          <span className="ae-switch-slider"></span>
        </label>
      </div>

      <div className="ae-toggle-row">
        <span className="ae-toggle-label">Renommage automatique des fichiers</span>
        <label className="ae-switch">
          <input type="checkbox" checked={renommageAuto} onChange={(e) => setRenommageAuto(e.target.checked)} />
          <span className="ae-switch-slider"></span>
        </label>
      </div>

      <div className="ae-form-actions">
        <button className="ae-btn-primary" onClick={handleSave}>Enregistrer</button>
      </div>
    </div>
  );
}

export default GestionDesFichiers;
