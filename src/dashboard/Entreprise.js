import React, { useState, useEffect, useCallback } from 'react';
import './Entreprise.css';

const COLORS = ['#a8c5da', '#f0c4c8', '#b8d8d0', '#d4b8e0', '#f0d8a8', '#a8d8b8', '#d0a8c0', '#b0c8e0'];

function getColor(index) {
  return COLORS[index % COLORS.length];
}

function getInitials(prenom, nom) {
  return `${(prenom || '').charAt(0)}${(nom || '').charAt(0)}`.toUpperCase();
}

function Entreprise({ cabinetId }) {
  const [activeTab, setActiveTab] = useState('annuaire');
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showAddModal, setShowAddModal] = useState(false);
  const [showImportModal, setShowImportModal] = useState(false);
  const [addDropdownOpen, setAddDropdownOpen] = useState(false);
  const [sortBy, setSortBy] = useState('prenom-asc');
  const [filtersOpen, setFiltersOpen] = useState(false);

  const fetchEmployees = useCallback(async () => {
    if (!cabinetId) return;
    try {
      const res = await fetch(`http://localhost:5000/api/employees?cabinet_id=${cabinetId}`);
      const data = await res.json();
      setEmployees(data.employees || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, [cabinetId]);

  useEffect(() => {
    fetchEmployees();
  }, [fetchEmployees]);

  const sortedEmployees = [...employees].sort((a, b) => {
    if (sortBy === 'prenom-asc') return (a.prenom || '').localeCompare(b.prenom || '');
    if (sortBy === 'prenom-desc') return (b.prenom || '').localeCompare(a.prenom || '');
    if (sortBy === 'nom-asc') return (a.nom || '').localeCompare(b.nom || '');
    if (sortBy === 'nom-desc') return (b.nom || '').localeCompare(a.nom || '');
    return 0;
  });

  const handleAddEmployee = async (formData) => {
    try {
      const res = await fetch('http://localhost:5000/api/employees', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...formData, cabinet_id: cabinetId }),
      });
      if (res.ok) {
        setShowAddModal(false);
        fetchEmployees();
      }
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="entreprise-page">
      {/* Tabs */}
      <div className="entreprise-tabs">
        <button
          className={`tab-btn ${activeTab === 'annuaire' ? 'tab-active' : ''}`}
          onClick={() => setActiveTab('annuaire')}
        >
          Annuaire
        </button>
        <button
          className={`tab-btn ${activeTab === 'organigramme' ? 'tab-active' : ''}`}
          onClick={() => setActiveTab('organigramme')}
        >
          Organigramme
        </button>
        <button
          className={`tab-btn ${activeTab === 'equipes' ? 'tab-active' : ''}`}
          onClick={() => setActiveTab('equipes')}
        >
          &Eacute;quipes
        </button>
      </div>

      {activeTab === 'annuaire' && (
        <div className="annuaire-content">
          <div className="annuaire-header">
            <h2>Annuaire d'entreprise</h2>
            <div className="annuaire-add-wrapper">
              <button className="btn-add-salarie" onClick={() => setShowAddModal(true)}>
                Ajouter un salari&eacute;
              </button>
              <button
                className="btn-add-dropdown"
                onClick={() => setAddDropdownOpen(!addDropdownOpen)}
              >
                &#9662;
              </button>
              {addDropdownOpen && (
                <div className="add-dropdown-menu">
                  <button onClick={() => { setShowImportModal(true); setAddDropdownOpen(false); }}>
                    Importer des employ&eacute;s
                  </button>
                </div>
              )}
            </div>
          </div>

          <button
            className="filter-toggle"
            onClick={() => setFiltersOpen(!filtersOpen)}
          >
            <span className="filter-arrow">{filtersOpen ? '\u25B2' : '\u25BC'}</span> S&eacute;lectionner les filtres
          </button>

          {filtersOpen && (
            <div className="filters-panel">
              <p>Filtres disponibles prochainement</p>
            </div>
          )}

          <hr className="annuaire-divider" />

          <div className="annuaire-toolbar">
            <span className="employee-count">{employees.length} employ&eacute;{employees.length > 1 ? 's' : ''}</span>
            <div className="toolbar-right">
              <select
                className="sort-select"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
              >
                <option value="prenom-asc">Trier par: Pr&eacute;nom (A &agrave; Z)</option>
                <option value="prenom-desc">Trier par: Pr&eacute;nom (Z &agrave; A)</option>
                <option value="nom-asc">Trier par: Nom (A &agrave; Z)</option>
                <option value="nom-desc">Trier par: Nom (Z &agrave; A)</option>
              </select>
              <select className="view-select" defaultValue="grille">
                <option value="grille">Grille d'aper&ccedil;u</option>
              </select>
            </div>
          </div>

          {loading ? (
            <p className="annuaire-loading">Chargement...</p>
          ) : (
            <div className="employees-grid">
              {sortedEmployees.map((emp, index) => (
                <div key={emp.id} className="employee-card">
                  <div className="employee-avatar" style={{ backgroundColor: getColor(index) }}>
                    {getInitials(emp.prenom, emp.nom)}
                  </div>
                  <div className="employee-name">
                    {emp.prenom} {emp.nom.toUpperCase()}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {activeTab === 'organigramme' && (
        <div className="tab-placeholder">
          <h2>Organigramme</h2>
          <p>Organigramme de l'entreprise</p>
        </div>
      )}

      {activeTab === 'equipes' && (
        <div className="tab-placeholder">
          <h2>&Eacute;quipes</h2>
          <p>Gestion des &eacute;quipes</p>
        </div>
      )}

      {/* Modal Ajouter un nouvel employé */}
      {showAddModal && (
        <AddEmployeeModal
          onClose={() => setShowAddModal(false)}
          onSave={handleAddEmployee}
        />
      )}

      {/* Modal Importer des employés */}
      {showImportModal && (
        <ImportEmployeesModal onClose={() => setShowImportModal(false)} />
      )}
    </div>
  );
}

function AddEmployeeModal({ onClose, onSave }) {
  const [form, setForm] = useState({
    prenom: '',
    nom: '',
    email: '',
    noEmail: false,
    date_entree: new Date().toISOString().split('T')[0],
    inclure_paie: true,
    sendInvite: true,
  });

  const handleChange = (field, value) => {
    setForm(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = () => {
    if (!form.prenom || !form.nom) return;
    onSave({
      prenom: form.prenom,
      nom: form.nom,
      email: form.noEmail ? null : form.email,
      date_entree: form.date_entree,
      inclure_paie: form.inclure_paie,
    });
  };

  const formatDateDisplay = (dateStr) => {
    if (!dateStr) return '';
    const [y, m, d] = dateStr.split('-');
    return `${d}/${m}/${y}`;
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content modal-add-employee" onClick={(e) => e.stopPropagation()}>
        <h2>Ajouter un nouvel employ&eacute;</h2>

        <div className="modal-avatar-section">
          <div className="modal-avatar-placeholder">
            <svg viewBox="0 0 80 80" width="80" height="80">
              <circle cx="40" cy="40" r="40" fill="#e0e0e0" />
              <circle cx="40" cy="30" r="14" fill="#bbb" />
              <ellipse cx="40" cy="62" rx="22" ry="16" fill="#bbb" />
            </svg>
          </div>
          <div className="modal-avatar-camera">
            <span>&#128247;</span>
          </div>
        </div>

        <div className="modal-form">
          <div className="form-row-two">
            <div className="form-field">
              <label>Pr&eacute;nom</label>
              <input
                type="text"
                value={form.prenom}
                onChange={(e) => handleChange('prenom', e.target.value)}
              />
            </div>
            <div className="form-field">
              <label>Nom de famille</label>
              <input
                type="text"
                value={form.nom}
                onChange={(e) => handleChange('nom', e.target.value)}
              />
            </div>
          </div>

          <div className="form-field">
            <label>Adresse e-mail</label>
            <input
              type="email"
              value={form.email}
              onChange={(e) => handleChange('email', e.target.value)}
              disabled={form.noEmail}
            />
          </div>

          <div className="form-checkbox">
            <input
              type="checkbox"
              id="no-email"
              checked={form.noEmail}
              onChange={(e) => handleChange('noEmail', e.target.checked)}
            />
            <label htmlFor="no-email">Cet employ&eacute; n'a pas d'adresse e-mail</label>
          </div>

          <div className="form-field">
            <label>Date d'entr&eacute;e en service de l'employ&eacute;</label>
            <div className="date-input-wrapper">
              <input
                type="date"
                value={form.date_entree}
                onChange={(e) => handleChange('date_entree', e.target.value)}
              />
            </div>
          </div>

          <div className="form-field">
            <label className="paie-question">
              <strong>Voulez-vous inclure cet employ&eacute; dans Product Paie ?</strong>
            </label>
            <p className="paie-hint">Si vous voulez payer cet employ&eacute;, vous devez l'inclure dans Product Paie</p>
            <div className="radio-group">
              <label className="radio-label">
                <input
                  type="radio"
                  name="inclure_paie"
                  checked={form.inclure_paie}
                  onChange={() => handleChange('inclure_paie', true)}
                />
                Oui
              </label>
              <label className="radio-label">
                <input
                  type="radio"
                  name="inclure_paie"
                  checked={!form.inclure_paie}
                  onChange={() => handleChange('inclure_paie', false)}
                />
                Non
              </label>
            </div>
          </div>

          <div className="form-checkbox">
            <input
              type="checkbox"
              id="send-invite"
              checked={form.sendInvite}
              onChange={(e) => handleChange('sendInvite', e.target.checked)}
            />
            <label htmlFor="send-invite">Envoyer &agrave; l'employ&eacute; un e-mail d'invitation &agrave; Product HR</label>
          </div>
        </div>

        <div className="modal-actions">
          <button className="btn-cancel" onClick={onClose}>Annuler</button>
          <button className="btn-create" onClick={handleSubmit}>Cr&eacute;er un compte</button>
        </div>
      </div>
    </div>
  );
}

function ImportEmployeesModal({ onClose }) {
  const [dragActive, setDragActive] = useState(false);
  const [selectedFile, setSelectedFile] = useState(null);

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      setSelectedFile(e.dataTransfer.files[0]);
    }
  };

  const handleFileSelect = (e) => {
    if (e.target.files && e.target.files[0]) {
      setSelectedFile(e.target.files[0]);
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
              <li><a href="#template">T&eacute;l&eacute;chargez notre mod&egrave;le (s'ouvre dans un nouvel onglet).</a></li>
              <li>Remplissez les informations de votre employ&eacute;.</li>
              <li>Enregistrez le fichier.</li>
              <li>T&eacute;l&eacute;chargez-le dans cette fen&ecirc;tre.</li>
            </ol>
          </div>
        </div>

        <div className="import-upload-section">
          <label className="upload-label">T&eacute;l&eacute;charger le mod&egrave;le</label>
          <div
            className={`upload-zone ${dragActive ? 'drag-active' : ''}`}
            onDragEnter={handleDrag}
            onDragLeave={handleDrag}
            onDragOver={handleDrag}
            onDrop={handleDrop}
          >
            <label className="btn-select-file">
              Select file
              <input type="file" hidden accept=".csv,.xlsx,.xls" onChange={handleFileSelect} />
            </label>
            <span className="upload-hint">
              {selectedFile ? selectedFile.name : 'or drag and drop your file'}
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

export default Entreprise;
