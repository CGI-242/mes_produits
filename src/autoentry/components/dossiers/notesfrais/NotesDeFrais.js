import React, { useState } from 'react';
import Icon from '../../../../dashboard/Icon';
import { formatMontant } from '../../../AutoEntryData';

function NotesDeFrais({ onToast }) {
  const [notes, setNotes] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({
    titre: '',
    periode: '',
    commentaire: '',
  });

  const handleSubmit = () => {
    if (!form.titre) return;
    const newNote = {
      id: Date.now(),
      ...form,
      montantTotal: 0,
      nbDepenses: 0,
      statut: 'brouillon',
      dateCreation: new Date().toLocaleDateString('fr-FR'),
    };
    setNotes(prev => [...prev, newNote]);
    setForm({ titre: '', periode: '', commentaire: '' });
    setShowForm(false);
    if (onToast) onToast('Note de frais créée');
  };

  return (
    <div className="ae-notes-frais">
      <div className="ae-flux-toolbar">
        <div className="ae-flux-search">
          <Icon name="search" size="sm" />
          <input type="text" placeholder="Rechercher une note..." className="ae-input ae-input-search" />
        </div>
        <button className="ae-btn-primary ae-btn-sm" onClick={() => setShowForm(true)}>
          <Icon name="plus" color="white" size="sm" /> Nouvelle note
        </button>
      </div>

      {showForm && (
        <div className="ae-form-inline">
          <div className="ae-form-row">
            <div className="ae-form-group ae-form-half">
              <label className="ae-label">Titre</label>
              <input
                type="text"
                className="ae-input"
                value={form.titre}
                onChange={(e) => setForm({ ...form, titre: e.target.value })}
                placeholder="Ex: Déplacements Février 2026"
              />
            </div>
            <div className="ae-form-group ae-form-half">
              <label className="ae-label">Période</label>
              <input
                type="month"
                className="ae-input"
                value={form.periode}
                onChange={(e) => setForm({ ...form, periode: e.target.value })}
              />
            </div>
          </div>
          <div className="ae-form-group">
            <label className="ae-label">Commentaire</label>
            <textarea
              className="ae-textarea"
              rows={2}
              value={form.commentaire}
              onChange={(e) => setForm({ ...form, commentaire: e.target.value })}
              placeholder="Commentaire optionnel..."
            />
          </div>
          <div className="ae-form-actions">
            <button className="ae-btn-secondary ae-btn-sm" onClick={() => setShowForm(false)}>Annuler</button>
            <button className="ae-btn-primary ae-btn-sm" onClick={handleSubmit}>Créer</button>
          </div>
        </div>
      )}

      {notes.length === 0 && !showForm ? (
        <div className="ae-empty-state">
          <Icon name="document" size="lg" color="gray" />
          <h3>Aucune note de frais</h3>
          <p>Créez une note de frais pour regrouper vos dépenses.</p>
          <button className="ae-btn-primary" onClick={() => setShowForm(true)}>
            Créer une note de frais
          </button>
        </div>
      ) : notes.length > 0 && (
        <table className="ae-table">
          <thead>
            <tr>
              <th>Titre</th>
              <th>Période</th>
              <th>Dépenses</th>
              <th>Montant total</th>
              <th>Statut</th>
              <th>Date création</th>
              <th style={{ width: 60 }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {notes.map(n => (
              <tr key={n.id}>
                <td><strong>{n.titre}</strong></td>
                <td>{n.periode || '—'}</td>
                <td>{n.nbDepenses}</td>
                <td>{formatMontant(n.montantTotal)}</td>
                <td>
                  <span className="ae-badge" style={{ color: '#3498db', background: '#ebf5fb' }}>
                    {n.statut === 'brouillon' ? 'Brouillon' : n.statut}
                  </span>
                </td>
                <td>{n.dateCreation}</td>
                <td>
                  <button className="ae-btn-icon" onClick={() => {
                    setNotes(prev => prev.filter(x => x.id !== n.id));
                    if (onToast) onToast('Note de frais supprimée');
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

export default NotesDeFrais;
