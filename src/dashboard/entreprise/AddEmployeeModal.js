import React, { useState } from 'react';

// Modal pour ajouter un nouvel employe
function AddEmployeeModal({ onClose, onCreateAccount }) {
  const [form, setForm] = useState({
    prenom: '',
    nom: '',
    email: '',
    noEmail: false,
    date_entree: new Date().toISOString().split('T')[0],
    inclure_paie: true,
    sendInvite: true,
  });

  const handleChange = (champ, valeur) => {
    setForm(prev => ({ ...prev, [champ]: valeur }));
  };

  const handleSubmit = () => {
    if (!form.prenom || !form.nom) return;
    onCreateAccount({
      prenom: form.prenom,
      nom: form.nom,
      email: form.noEmail ? null : form.email,
      date_entree: form.date_entree,
      inclure_paie: form.inclure_paie,
    });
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

export default AddEmployeeModal;
