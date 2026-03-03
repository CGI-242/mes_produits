import React, { useState } from 'react';
import { DEFAULT_PREFERENCES } from '../../../AutoEntryData';

function Preferences({ onToast }) {
  const [prefs, setPrefs] = useState({ ...DEFAULT_PREFERENCES });

  const updatePref = (field, value) => {
    setPrefs(prev => ({ ...prev, [field]: value }));
  };

  const handleSave = () => {
    if (onToast) onToast('Préférences enregistrées');
  };

  return (
    <div className="ae-param-section">
      <h3 className="ae-param-title">Préférences</h3>
      <p className="ae-param-desc">Configuration du traitement automatique des documents.</p>

      <h4 className="ae-param-subtitle">OCR & Extraction</h4>
      <div className="ae-form-row">
        <div className="ae-form-group ae-form-half">
          <label className="ae-label">Langue OCR</label>
          <select className="ae-input" value={prefs.langueOCR} onChange={(e) => updatePref('langueOCR', e.target.value)}>
            <option value="fra">Français</option>
            <option value="eng">Anglais</option>
            <option value="deu">Allemand</option>
            <option value="spa">Espagnol</option>
          </select>
        </div>
        <div className="ae-form-group ae-form-half">
          <label className="ae-label">Qualité OCR</label>
          <select className="ae-input" value={prefs.qualiteOCR} onChange={(e) => updatePref('qualiteOCR', e.target.value)}>
            <option value="rapide">Rapide</option>
            <option value="standard">Standard</option>
            <option value="haute">Haute qualité</option>
          </select>
        </div>
      </div>

      <div className="ae-toggle-row">
        <span className="ae-toggle-label">Extraction automatique</span>
        <label className="ae-switch">
          <input type="checkbox" checked={prefs.extractionAuto} onChange={(e) => updatePref('extractionAuto', e.target.checked)} />
          <span className="ae-switch-slider"></span>
        </label>
      </div>

      <div className="ae-toggle-row">
        <span className="ae-toggle-label">Catégorisation automatique</span>
        <label className="ae-switch">
          <input type="checkbox" checked={prefs.categorizationAuto} onChange={(e) => updatePref('categorizationAuto', e.target.checked)} />
          <span className="ae-switch-slider"></span>
        </label>
      </div>

      <h4 className="ae-param-subtitle">Archivage</h4>
      <div className="ae-toggle-row">
        <span className="ae-toggle-label">Archivage automatique</span>
        <label className="ae-switch">
          <input type="checkbox" checked={prefs.archivageAuto} onChange={(e) => updatePref('archivageAuto', e.target.checked)} />
          <span className="ae-switch-slider"></span>
        </label>
      </div>

      {prefs.archivageAuto && (
        <div className="ae-form-group" style={{ maxWidth: 300 }}>
          <label className="ae-label">Délai avant archivage (jours)</label>
          <input
            type="number"
            className="ae-input"
            value={prefs.delaiArchivage}
            onChange={(e) => updatePref('delaiArchivage', parseInt(e.target.value) || 0)}
            min="1"
            max="365"
          />
        </div>
      )}

      <h4 className="ae-param-subtitle">Export</h4>
      <div className="ae-form-group" style={{ maxWidth: 300 }}>
        <label className="ae-label">Format d'export par défaut</label>
        <select className="ae-input" value={prefs.formatExport} onChange={(e) => updatePref('formatExport', e.target.value)}>
          <option value="pdf">PDF</option>
          <option value="csv">CSV</option>
          <option value="xlsx">Excel (XLSX)</option>
          <option value="xml">XML</option>
        </select>
      </div>

      <div className="ae-form-actions">
        <button className="ae-btn-primary" onClick={handleSave}>Enregistrer</button>
      </div>
    </div>
  );
}

export default Preferences;
