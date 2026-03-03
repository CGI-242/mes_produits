import React, { useState } from 'react';

// Modal pour importer des employes en masse via fichier
function ImportEmployeesModal({ onClose }) {
  const [dragActif, setDragActif] = useState(false);
  const [fichierChoisi, setFichierChoisi] = useState(null);

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActif(true);
    } else if (e.type === 'dragleave') {
      setDragActif(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActif(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      setFichierChoisi(e.dataTransfer.files[0]);
    }
  };

  const handleFileSelect = (e) => {
    if (e.target.files && e.target.files[0]) {
      setFichierChoisi(e.target.files[0]);
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content modal-import" onClick={(e) => e.stopPropagation()}>
        <div className="modal-import-header">
          <h2>Importer des employ&eacute;s</h2>
          <button className="modal-close-x" onClick={onClose}>&times;</button>
        </div>

        <div className="import-instructions">
          <div className="import-illustration">
            <svg viewBox="0 0 120 80" width="120" height="80">
              <rect x="10" y="20" width="30" height="40" rx="3" fill="#e0e0e0" />
              <rect x="45" y="10" width="30" height="50" rx="3" fill="#00815d" />
              <rect x="80" y="25" width="30" height="35" rx="3" fill="#333" />
              <circle cx="25" cy="15" r="8" fill="#e0e0e0" />
              <circle cx="60" cy="5" r="8" fill="#00815d" />
              <circle cx="95" cy="20" r="8" fill="#333" />
            </svg>
          </div>
          <div className="import-steps">
            <strong>Importation group&eacute;e de Product HR</strong>
            <p>Pour importer plusieurs employ&eacute;s &agrave; la fois :</p>
            <ol>
              <li><a href="/Product HR Employee Import Template.xlsx" target="_blank" rel="noopener noreferrer">T&eacute;l&eacute;chargez notre mod&egrave;le (s'ouvre dans un nouvel onglet).</a></li>
              <li>Remplissez les informations de votre employ&eacute;.</li>
              <li>Enregistrez le fichier.</li>
              <li>T&eacute;l&eacute;chargez-le dans cette fen&ecirc;tre.</li>
            </ol>
          </div>
        </div>

        <div className="import-upload-section">
          <label className="upload-label">T&eacute;l&eacute;charger le mod&egrave;le</label>
          <div
            className={`upload-zone ${dragActif ? 'drag-active' : ''}`}
            onDragEnter={handleDrag}
            onDragLeave={handleDrag}
            onDragOver={handleDrag}
            onDrop={handleDrop}
          >
            <label className="btn-select-file">
              Choisir un fichier
              <input type="file" hidden accept=".csv,.xlsx,.xls" onChange={handleFileSelect} />
            </label>
            <span className="upload-hint">
              {fichierChoisi ? fichierChoisi.name : 'ou glissez-d\u00e9posez votre fichier ici'}
            </span>
          </div>
        </div>

        <div className="modal-actions">
          <button className="btn-cancel-outline" onClick={onClose}>Annuler</button>
          <button className="btn-create">Importer des employ&eacute;s</button>
        </div>
      </div>
    </div>
  );
}

export default ImportEmployeesModal;
