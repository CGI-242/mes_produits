import React, { useState } from 'react';
import Icon from '../../dashboard/Icon';

const DEFAULT_FORMULAIRES = [
  { id: 1, code: 'CA3', libelle: 'Déclaration de TVA CA3', periodicite: 'Mensuelle', actif: true },
  { id: 2, code: 'CA12', libelle: 'Déclaration de TVA CA12', periodicite: 'Annuelle', actif: false },
];

function DeclarationsFiscales({ onSave }) {
  const [tvaActive, setTvaActive] = useState(true);
  const [formulaires, setFormulaires] = useState(DEFAULT_FORMULAIRES);
  const [showAddForm, setShowAddForm] = useState(false);
  const [newForm, setNewForm] = useState({ code: '', libelle: '', periodicite: 'Mensuelle' });

  const toggleFormulaire = (id) => {
    setFormulaires(prev =>
      prev.map(f => f.id === id ? { ...f, actif: !f.actif } : f)
    );
  };

  const addFormulaire = () => {
    if (!newForm.code || !newForm.libelle) return;
    setFormulaires(prev => [...prev, {
      id: Date.now(),
      ...newForm,
      actif: true,
    }]);
    setNewForm({ code: '', libelle: '', periodicite: 'Mensuelle' });
    setShowAddForm(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (onSave) onSave({ tvaActive, formulaires });
  };

  return (
    <form className="compta-drawer-form" onSubmit={handleSubmit}>
      <div className="compta-drawer-section">
        <div className="compta-toggle-row">
          <span className="compta-toggle-label">Assujetti à la TVA</span>
          <label className="compta-switch">
            <input
              type="checkbox"
              checked={tvaActive}
              onChange={(e) => setTvaActive(e.target.checked)}
            />
            <span className="compta-switch-slider"></span>
          </label>
        </div>
      </div>

      {tvaActive && (
        <>
          <div className="compta-drawer-section">
            <h3 className="compta-drawer-section-title">Formulaires de déclaration</h3>
            <table className="compta-table">
              <thead>
                <tr>
                  <th>Code</th>
                  <th>Libellé</th>
                  <th>Périodicité</th>
                  <th>Actif</th>
                </tr>
              </thead>
              <tbody>
                {formulaires.map(f => (
                  <tr key={f.id}>
                    <td><strong>{f.code}</strong></td>
                    <td>{f.libelle}</td>
                    <td>{f.periodicite}</td>
                    <td>
                      <label className="compta-switch compta-switch-sm">
                        <input
                          type="checkbox"
                          checked={f.actif}
                          onChange={() => toggleFormulaire(f.id)}
                        />
                        <span className="compta-switch-slider"></span>
                      </label>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {showAddForm ? (
            <div className="compta-drawer-section">
              <h3 className="compta-drawer-section-title">Nouveau formulaire</h3>
              <div className="compta-form-row">
                <div className="compta-form-group compta-form-third">
                  <label className="compta-label">Code</label>
                  <input
                    type="text"
                    className="compta-input"
                    value={newForm.code}
                    onChange={(e) => setNewForm(prev => ({ ...prev, code: e.target.value }))}
                    placeholder="CA3"
                  />
                </div>
                <div className="compta-form-group compta-form-third">
                  <label className="compta-label">Libellé</label>
                  <input
                    type="text"
                    className="compta-input"
                    value={newForm.libelle}
                    onChange={(e) => setNewForm(prev => ({ ...prev, libelle: e.target.value }))}
                    placeholder="Déclaration..."
                  />
                </div>
                <div className="compta-form-group compta-form-third">
                  <label className="compta-label">Périodicité</label>
                  <select
                    className="compta-input"
                    value={newForm.periodicite}
                    onChange={(e) => setNewForm(prev => ({ ...prev, periodicite: e.target.value }))}
                  >
                    <option value="Mensuelle">Mensuelle</option>
                    <option value="Trimestrielle">Trimestrielle</option>
                    <option value="Annuelle">Annuelle</option>
                  </select>
                </div>
              </div>
              <div className="compta-form-row" style={{ gap: '8px', marginTop: '8px' }}>
                <button type="button" className="compta-btn-primary" onClick={addFormulaire}>
                  Ajouter
                </button>
                <button type="button" className="compta-btn-secondary" onClick={() => setShowAddForm(false)}>
                  Annuler
                </button>
              </div>
            </div>
          ) : (
            <div className="compta-drawer-section">
              <button type="button" className="compta-btn-add" onClick={() => setShowAddForm(true)}>
                <Icon name="plus" color="green" /> Ajouter un formulaire
              </button>
            </div>
          )}
        </>
      )}

      <div className="compta-drawer-actions">
        <button type="submit" className="compta-btn-primary">
          Enregistrer
        </button>
      </div>
    </form>
  );
}

export default DeclarationsFiscales;
