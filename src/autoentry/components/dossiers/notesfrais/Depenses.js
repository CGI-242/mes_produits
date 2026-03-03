import React, { useState } from 'react';
import Icon from '../../../../dashboard/Icon';
import { formatMontant, CATEGORIES_DOCUMENT } from '../../../AutoEntryData';

function Depenses({ onToast }) {
  const [depenses, setDepenses] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({
    description: '',
    montant: '',
    date: '',
    categorie: 'note_frais',
    justificatif: null,
  });

  const handleSubmit = () => {
    if (!form.description || !form.montant) return;
    const newDepense = {
      id: Date.now(),
      ...form,
      montant: parseFloat(form.montant),
      statut: 'en_attente',
    };
    setDepenses(prev => [...prev, newDepense]);
    setForm({ description: '', montant: '', date: '', categorie: 'note_frais', justificatif: null });
    setShowForm(false);
    if (onToast) onToast('Dépense ajoutée');
  };

  return (
    <div className="ae-depenses">
      <div className="ae-flux-toolbar">
        <div className="ae-flux-search">
          <Icon name="search" size="sm" />
          <input type="text" placeholder="Rechercher une dépense..." className="ae-input ae-input-search" />
        </div>
        <button className="ae-btn-primary ae-btn-sm" onClick={() => setShowForm(true)}>
          <Icon name="plus" color="white" size="sm" /> Nouvelle dépense
        </button>
      </div>

      {showForm && (
        <div className="ae-form-inline">
          <div className="ae-form-row">
            <div className="ae-form-group ae-form-half">
              <label className="ae-label">Description</label>
              <input
                type="text"
                className="ae-input"
                value={form.description}
                onChange={(e) => setForm({ ...form, description: e.target.value })}
                placeholder="Description de la dépense"
              />
            </div>
            <div className="ae-form-group ae-form-quarter">
              <label className="ae-label">Montant</label>
              <input
                type="number"
                className="ae-input"
                value={form.montant}
                onChange={(e) => setForm({ ...form, montant: e.target.value })}
                placeholder="0,00"
                step="0.01"
              />
            </div>
            <div className="ae-form-group ae-form-quarter">
              <label className="ae-label">Date</label>
              <input
                type="date"
                className="ae-input"
                value={form.date}
                onChange={(e) => setForm({ ...form, date: e.target.value })}
              />
            </div>
          </div>
          <div className="ae-form-row">
            <div className="ae-form-group ae-form-half">
              <label className="ae-label">Catégorie</label>
              <select
                className="ae-input"
                value={form.categorie}
                onChange={(e) => setForm({ ...form, categorie: e.target.value })}
              >
                {CATEGORIES_DOCUMENT.map(c => (
                  <option key={c.value} value={c.value}>{c.label}</option>
                ))}
              </select>
            </div>
            <div className="ae-form-group ae-form-half">
              <label className="ae-label">Justificatif</label>
              <input
                type="file"
                className="ae-input"
                accept=".pdf,.jpg,.jpeg,.png"
                onChange={(e) => setForm({ ...form, justificatif: e.target.files[0] || null })}
              />
            </div>
          </div>
          <div className="ae-form-actions">
            <button className="ae-btn-secondary ae-btn-sm" onClick={() => setShowForm(false)}>Annuler</button>
            <button className="ae-btn-primary ae-btn-sm" onClick={handleSubmit}>Enregistrer</button>
          </div>
        </div>
      )}

      {depenses.length === 0 && !showForm ? (
        <div className="ae-empty-state">
          <Icon name="clip" size="lg" color="gray" />
          <h3>Aucune dépense</h3>
          <p>Ajoutez vos dépenses pour les inclure dans une note de frais.</p>
          <button className="ae-btn-primary" onClick={() => setShowForm(true)}>
            Ajouter une dépense
          </button>
        </div>
      ) : depenses.length > 0 && (
        <table className="ae-table">
          <thead>
            <tr>
              <th>Description</th>
              <th>Montant</th>
              <th>Date</th>
              <th>Statut</th>
              <th style={{ width: 60 }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {depenses.map(d => (
              <tr key={d.id}>
                <td>{d.description}</td>
                <td>{formatMontant(d.montant)}</td>
                <td>{d.date}</td>
                <td>
                  <span className="ae-badge" style={{ color: '#f39c12', background: '#fef5e7' }}>
                    En attente
                  </span>
                </td>
                <td>
                  <button className="ae-btn-icon" onClick={() => {
                    setDepenses(prev => prev.filter(x => x.id !== d.id));
                    if (onToast) onToast('Dépense supprimée');
                  }}>
                    <Icon name="trash" size="sm" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default Depenses;
