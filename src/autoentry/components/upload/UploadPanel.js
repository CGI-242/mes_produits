import React, { useState, useRef } from 'react';
import Icon from '../../../dashboard/Icon';
import { FORMATS_ACCEPTES, MAX_UPLOAD_SIZE_MB, CATEGORIES_DOCUMENT } from '../../AutoEntryData';

function UploadPanel({ open, onClose, onUploadComplete }) {
  const [files, setFiles] = useState([]);
  const [categorie, setCategorie] = useState('facture_achat');
  const [dragOver, setDragOver] = useState(false);
  const fileInputRef = useRef(null);

  if (!open) return null;

  const handleDrop = (e) => {
    e.preventDefault();
    setDragOver(false);
    const dropped = Array.from(e.dataTransfer.files);
    addFiles(dropped);
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    setDragOver(true);
  };

  const handleDragLeave = () => {
    setDragOver(false);
  };

  const handleFileSelect = (e) => {
    const selected = Array.from(e.target.files);
    addFiles(selected);
  };

  const addFiles = (newFiles) => {
    const valid = newFiles.filter(f => {
      const ext = '.' + f.name.split('.').pop().toLowerCase();
      const sizeOk = f.size <= MAX_UPLOAD_SIZE_MB * 1024 * 1024;
      const formatOk = FORMATS_ACCEPTES.includes(ext);
      return sizeOk && formatOk;
    });
    setFiles(prev => [...prev, ...valid.map(f => ({
      id: Date.now() + Math.random(),
      file: f,
      nom: f.name,
      taille: (f.size / 1024).toFixed(1) + ' Ko',
      progress: 0,
      statut: 'ready',
    }))]);
  };

  const removeFile = (id) => {
    setFiles(prev => prev.filter(f => f.id !== id));
  };

  const handleUpload = () => {
    // Simuler le upload
    setFiles(prev => prev.map(f => ({ ...f, statut: 'done', progress: 100 })));
    setTimeout(() => {
      if (onUploadComplete) onUploadComplete(files);
    }, 500);
  };

  const formatAcceptes = FORMATS_ACCEPTES.join(', ');

  return (
    <div className="ae-upload-overlay" onClick={onClose}>
      <div className="ae-upload-panel" onClick={e => e.stopPropagation()}>
        <div className="ae-upload-header">
          <h2 className="ae-upload-title">Télécharger des fichiers</h2>
          <button className="ae-upload-close" onClick={onClose}>
            <Icon name="close" />
          </button>
        </div>

        <div className="ae-upload-body">
          <div
            className={`ae-upload-dropzone ${dragOver ? 'dragover' : ''}`}
            onDrop={handleDrop}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onClick={() => fileInputRef.current?.click()}
          >
            <Icon name="export" size="lg" color="gray" />
            <p className="ae-upload-dropzone-text">
              Glissez vos fichiers ici ou <strong>cliquez pour parcourir</strong>
            </p>
            <span className="ae-upload-dropzone-hint">
              Formats : {formatAcceptes} — Max {MAX_UPLOAD_SIZE_MB} Mo par fichier
            </span>
            <input
              ref={fileInputRef}
              type="file"
              multiple
              accept={FORMATS_ACCEPTES.join(',')}
              style={{ display: 'none' }}
              onChange={handleFileSelect}
            />
          </div>

          <div className="ae-form-group" style={{ marginTop: 16 }}>
            <label className="ae-label">Catégorie</label>
            <select
              className="ae-input"
              value={categorie}
              onChange={(e) => setCategorie(e.target.value)}
            >
              {CATEGORIES_DOCUMENT.map(c => (
                <option key={c.value} value={c.value}>{c.label}</option>
              ))}
            </select>
          </div>

          {files.length > 0 && (
            <div className="ae-upload-files">
              <h4 className="ae-upload-files-title">
                {files.length} fichier{files.length > 1 ? 's' : ''} sélectionné{files.length > 1 ? 's' : ''}
              </h4>
              {files.map(f => (
                <div key={f.id} className="ae-upload-file-item">
                  <Icon name="document" size="sm" />
                  <div className="ae-upload-file-info">
                    <span className="ae-upload-file-name">{f.nom}</span>
                    <span className="ae-upload-file-size">{f.taille}</span>
                  </div>
                  {f.statut === 'done' ? (
                    <Icon name="check" color="green" size="sm" />
                  ) : (
                    <button className="ae-btn-icon" onClick={() => removeFile(f.id)}>
                      <Icon name="close" size="sm" />
                    </button>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="ae-upload-footer">
          <button className="ae-btn-secondary" onClick={onClose}>Annuler</button>
          <button
            className="ae-btn-primary"
            disabled={files.length === 0}
            onClick={handleUpload}
          >
            Télécharger {files.length > 0 ? `(${files.length})` : ''}
          </button>
        </div>
      </div>
    </div>
  );
}

export default UploadPanel;
