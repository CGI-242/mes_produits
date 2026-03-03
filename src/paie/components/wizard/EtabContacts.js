import React, { useState } from 'react';
import Icon from '../../../dashboard/Icon';
import './WizardMiniModal.css';

const EMPTY_CONTACT = {
  civilite: 'Monsieur',
  nom: '',
  prenom: '',
  telephone: '',
  fax: '',
  email: '',
  site_internet: '',
  qualite: '',
};

function EtabContacts({ contacts = [], onChange }) {
  const [showAdd, setShowAdd] = useState(false);
  const [editingIdx, setEditingIdx] = useState(null);
  const [form, setForm] = useState({ ...EMPTY_CONTACT });
  const [errors, setErrors] = useState({});
  const [searchNom, setSearchNom] = useState('');
  const [searchPrenom, setSearchPrenom] = useState('');

  const list = Array.isArray(contacts) ? contacts : [];

  const handleAdd = () => {
    const errs = {};
    if (!form.nom) errs.nom = true;
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }
    let updated;
    if (editingIdx !== null) {
      updated = list.map((c, i) => i === editingIdx ? { ...form, id: c.id } : c);
    } else {
      updated = [...list, { ...form, id: Date.now() }];
    }
    onChange(updated);
    setForm({ ...EMPTY_CONTACT });
    setErrors({});
    setEditingIdx(null);
    setShowAdd(false);
  };

  const handleEdit = (idx) => {
    setForm({ ...list[idx] });
    setEditingIdx(idx);
    setErrors({});
    setShowAdd(true);
  };

  const handleDelete = (idx) => {
    onChange(list.filter((_, i) => i !== idx));
  };

  const filtered = list.filter(c =>
    (c.nom || '').toLowerCase().includes(searchNom.toLowerCase()) &&
    (c.prenom || '').toLowerCase().includes(searchPrenom.toLowerCase())
  );

  return (
    <div className="wizard-form-section">
      <h4>Contacts</h4>

      {list.length === 0 && (
        <div className="wizard-alert info">
          <span className="wizard-alert-icon"><Icon name="info" /></span>
          Optionnel — vous pourrez ajouter vos contacts ultérieurement.
        </div>
      )}

      <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: 12 }}>
        <button className="btn-add-etab" onClick={() => { setForm({ ...EMPTY_CONTACT }); setEditingIdx(null); setErrors({}); setShowAdd(true); }}>
          + Ajouter un contact
        </button>
      </div>

      <div className="etab-table-wrapper">
        <table className="etab-table">
          <thead>
            <tr>
              <th>Nom</th>
              <th>Prénom</th>
              <th>Téléphone</th>
              <th>Email</th>
              <th>Qualité</th>
              <th style={{ width: 90, textAlign: 'center' }}></th>
            </tr>
            <tr className="etab-search-row">
              <th>
                <div className="etab-search-cell">
                  <input type="text" value={searchNom} onChange={e => setSearchNom(e.target.value)} placeholder="" />
                  <span className="etab-search-icon"><Icon name="search" size="sm" /></span>
                </div>
              </th>
              <th>
                <div className="etab-search-cell">
                  <input type="text" value={searchPrenom} onChange={e => setSearchPrenom(e.target.value)} placeholder="" />
                  <span className="etab-search-icon"><Icon name="search" size="sm" /></span>
                </div>
              </th>
              <th></th>
              <th></th>
              <th></th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {filtered.length === 0 ? (
              <tr><td colSpan={6} className="etab-table-empty">Aucun contact</td></tr>
            ) : filtered.map((c) => (
              <tr key={c.id}>
                <td>{c.nom}</td>
                <td>{c.prenom}</td>
                <td>{c.telephone}</td>
                <td>{c.email}</td>
                <td>{c.qualite}</td>
                <td style={{ textAlign: 'center' }}>
                  <button onClick={() => handleEdit(list.indexOf(c))} title="Modifier"
                    style={{ background: 'none', border: 'none', cursor: 'pointer', padding: '4px 8px', color: '#00815d', fontSize: 16 }}>
                    <Icon name="pencil" size="sm" />
                  </button>
                  <button onClick={() => handleDelete(list.indexOf(c))} title="Supprimer"
                    style={{ background: 'none', border: 'none', cursor: 'pointer', padding: '4px 8px', color: '#ef4444', fontSize: 16 }}>
                    <Icon name="trash" size="sm" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="paie-pagination">
        <span>Voir <select className="pagination-select"><option>10</option></select> éléments</span>
        <span>Page <input className="pagination-input" type="text" value={filtered.length > 0 ? '1' : '0'} readOnly /> sur {filtered.length > 0 ? 1 : 0}</span>
        <span>{filtered.length} élément{filtered.length !== 1 ? 's' : ''}</span>
      </div>

      {showAdd && (
        <div className="mini-modal-overlay" onClick={() => setShowAdd(false)}>
          <div className="mini-modal" onClick={e => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
              <h4 style={{ margin: 0, fontSize: 16 }}>{editingIdx !== null ? 'Modification d\'un contact' : 'Ajout d\'un contact'}</h4>
              <button className="wizard-close-btn" onClick={() => setShowAdd(false)}>&times;</button>
            </div>

            {/* Civilité */}
            <div className="wizard-form-row">
              <div className="wizard-form-group">
                <label>Civilité</label>
                <select value={form.civilite} onChange={e => setForm({ ...form, civilite: e.target.value })}>
                  <option value="Monsieur">Monsieur</option>
                  <option value="Madame">Madame</option>
                </select>
              </div>
            </div>

            {/* Nom + Prénom */}
            <div className="wizard-form-row">
              <div className="wizard-form-group">
                <label>Nom <span className="required">*</span></label>
                <input value={form.nom} onChange={e => { setForm({ ...form, nom: e.target.value }); setErrors(prev => ({ ...prev, nom: false })); }}
                  style={errors.nom ? { borderColor: '#ef4444' } : {}} />
              </div>
              <div className="wizard-form-group">
                <label>Prénom</label>
                <input value={form.prenom} onChange={e => setForm({ ...form, prenom: e.target.value })} />
              </div>
            </div>

            {/* Téléphone + Fax */}
            <div className="wizard-form-row">
              <div className="wizard-form-group">
                <label>Téléphone</label>
                <input value={form.telephone} onChange={e => setForm({ ...form, telephone: e.target.value })} />
              </div>
              <div className="wizard-form-group">
                <label>Fax</label>
                <input value={form.fax} onChange={e => setForm({ ...form, fax: e.target.value })} />
              </div>
            </div>

            {/* Email */}
            <div className="wizard-form-row">
              <div className="wizard-form-group">
                <label>Email</label>
                <input value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} />
              </div>
            </div>

            {/* Site internet */}
            <div className="wizard-form-row">
              <div className="wizard-form-group">
                <label>Site internet</label>
                <input value={form.site_internet} onChange={e => setForm({ ...form, site_internet: e.target.value })} />
              </div>
            </div>

            {/* Qualité */}
            <div className="wizard-form-row">
              <div className="wizard-form-group">
                <label>Qualité</label>
                <input value={form.qualite} onChange={e => setForm({ ...form, qualite: e.target.value })} />
              </div>
            </div>

            <div className="mini-modal-actions" style={{ marginTop: 20 }}>
              <button className="btn-mini-save" onClick={handleAdd}>Valider</button>
              <button className="btn-mini-cancel" onClick={() => setShowAdd(false)}>Annuler</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default EtabContacts;
