import React, { useState } from 'react';
import Icon from '../../../dashboard/Icon';
import './WizardMiniModal.css';
import createLogger from '../../../utils/logger';

const log = createLogger('EtabBanques');

const EMPTY_BANQUE = {
  principale: false,
  designation: '',
  pays: 'FRANCE',
  bic: '',
  nom_banque: '',
  numero_emetteur: '',
  titulaire: '',
  domiciliation: '',
  iban: '',
  code_banque: '',
  code_guichet: '',
  compte: '',
  cle_rib: '',
};

function parseIban(iban) {
  const clean = iban.replace(/\s/g, '').toUpperCase();
  if (clean.length < 14 || !clean.startsWith('FR')) return {};
  return {
    code_banque: clean.substring(4, 9),
    code_guichet: clean.substring(9, 14),
    compte: clean.substring(14, 25),
    cle_rib: clean.substring(25, 27),
  };
}

function EtabBanques({ banques = [], onChange }) {
  const [showAdd, setShowAdd] = useState(false);
  const [editingIdx, setEditingIdx] = useState(null);
  const [form, setForm] = useState({ ...EMPTY_BANQUE });
  const [errors, setErrors] = useState({});
  const [searchDesignation, setSearchDesignation] = useState('');
  const [searchIban, setSearchIban] = useState('');

  const list = Array.isArray(banques) ? banques : [];

  const handleIbanChange = (val) => {
    const parsed = parseIban(val);
    setForm(prev => ({
      ...prev,
      iban: val,
      ...(Object.keys(parsed).length > 0 ? parsed : {}),
    }));
  };

  const handleAdd = () => {
    const errs = {};
    if (!form.designation) errs.designation = true;
    if (!form.nom_banque) errs.nom_banque = true;
    if (!form.iban) errs.iban = true;
    if (!form.bic) errs.bic = true;
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      log.warn('Validation échouée', errs);
      return;
    }
    let updated;
    if (editingIdx !== null) {
      updated = list.map((b, i) => i === editingIdx ? { ...form, id: b.id } : b);
    } else {
      updated = [...list, { ...form, id: Date.now() }];
    }
    log.info('Banque ajoutée/modifiée, total:', updated.length);
    onChange(updated);
    setForm({ ...EMPTY_BANQUE });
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

  const filtered = list.filter(b =>
    (b.designation || '').toLowerCase().includes(searchDesignation.toLowerCase()) &&
    (b.iban || '').toLowerCase().includes(searchIban.toLowerCase())
  );

  return (
    <div className="wizard-form-section">
      <h4>Banques</h4>

      {list.length === 0 && (
        <div className="wizard-alert info">
          <span className="wizard-alert-icon"><Icon name="info" /></span>
          Optionnel — vous pourrez ajouter vos banques ultérieurement.
        </div>
      )}

      <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: 12 }}>
        <button className="btn-add-etab" onClick={() => { setForm({ ...EMPTY_BANQUE }); setEditingIdx(null); setErrors({}); setShowAdd(true); }}>
          + Ajouter une banque
        </button>
      </div>

      <div className="etab-table-wrapper">
        <table className="etab-table">
          <thead>
            <tr>
              <th style={{ width: 80 }}>Principale</th>
              <th>Désignation</th>
              <th>IBAN</th>
              <th style={{ width: 90, textAlign: 'center' }}>Actions</th>
            </tr>
            <tr className="etab-search-row">
              <th></th>
              <th>
                <div className="etab-search-cell">
                  <input type="text" value={searchDesignation} onChange={e => setSearchDesignation(e.target.value)} placeholder="" />
                  <span className="etab-search-icon"><Icon name="search" size="sm" /></span>
                </div>
              </th>
              <th>
                <div className="etab-search-cell">
                  <input type="text" value={searchIban} onChange={e => setSearchIban(e.target.value)} placeholder="" />
                  <span className="etab-search-icon"><Icon name="search" size="sm" /></span>
                </div>
              </th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {filtered.length === 0 ? (
              <tr><td colSpan={4} className="etab-table-empty">Aucune banque</td></tr>
            ) : filtered.map((b) => (
              <tr key={b.id}>
                <td style={{ textAlign: 'center' }}>{b.principale ? <Icon name="check" size="sm" color="green" /> : ''}</td>
                <td>{b.designation}</td>
                <td>{b.iban}</td>
                <td style={{ textAlign: 'center' }}>
                  <button onClick={() => handleEdit(list.indexOf(b))} title="Modifier"
                    style={{ background: 'none', border: 'none', cursor: 'pointer', padding: '4px 8px', color: '#00815d', fontSize: 16 }}>
                    <Icon name="pencil" size="sm" />
                  </button>
                  <button onClick={() => handleDelete(list.indexOf(b))} title="Supprimer"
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
              <h4 style={{ margin: 0, fontSize: 16 }}>{editingIdx !== null ? 'Modification d\'une banque' : 'Ajout d\'une banque'}</h4>
              <button className="wizard-close-btn" onClick={() => setShowAdd(false)}>&times;</button>
            </div>

            {/* Banque principale toggle */}
            <div className="wizard-form-row" style={{ marginBottom: 16 }}>
              <div className="wizard-form-group" style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
                <label className="wizard-toggle" style={{ marginBottom: 0 }}>
                  <input type="checkbox" checked={form.principale} onChange={e => setForm({ ...form, principale: e.target.checked })} />
                  <span className="wizard-toggle-slider"></span>
                </label>
                <span style={{ fontSize: 13, fontWeight: 600, color: form.principale ? '#00815d' : '#6b7280' }}>{form.principale ? 'OUI' : 'NON'}</span>
                <span style={{ fontSize: 13, color: '#374151' }}>Banque principale</span>
              </div>
            </div>

            {/* Désignation */}
            <div className="wizard-form-row">
              <div className="wizard-form-group">
                <label>Désignation <span className="required">*</span></label>
                <input value={form.designation} onChange={e => { setForm({ ...form, designation: e.target.value }); setErrors(prev => ({ ...prev, designation: false })); }}
                  style={errors.designation ? { borderColor: '#ef4444' } : {}} />
              </div>
            </div>

            {/* Pays + Code BIC */}
            <div className="wizard-form-row">
              <div className="wizard-form-group">
                <label>Pays</label>
                <select value={form.pays} onChange={e => setForm({ ...form, pays: e.target.value })}>
                  <option value="FRANCE">FRANCE</option>
                  <option value="CONGO">CONGO</option>
                </select>
              </div>
              <div className="wizard-form-group">
                <label>Code BIC <span className="required">*</span></label>
                <input value={form.bic} onChange={e => { setForm({ ...form, bic: e.target.value }); setErrors(prev => ({ ...prev, bic: false })); }}
                  placeholder="BNPAFRPPXXX" style={errors.bic ? { borderColor: '#ef4444' } : {}} />
              </div>
            </div>

            {/* Nom de la banque + Numéro émetteur (CFONB) */}
            <div className="wizard-form-row">
              <div className="wizard-form-group">
                <label>Nom de la banque <span className="required">*</span></label>
                <input value={form.nom_banque} onChange={e => { setForm({ ...form, nom_banque: e.target.value }); setErrors(prev => ({ ...prev, nom_banque: false })); }}
                  style={errors.nom_banque ? { borderColor: '#ef4444' } : {}} />
              </div>
              <div className="wizard-form-group">
                <label>Numéro émetteur (CFONB)</label>
                <input value={form.numero_emetteur} onChange={e => setForm({ ...form, numero_emetteur: e.target.value })} placeholder="" />
              </div>
            </div>

            {/* Titulaire + Domiciliation */}
            <div className="wizard-form-row">
              <div className="wizard-form-group">
                <label>Titulaire</label>
                <input value={form.titulaire} onChange={e => setForm({ ...form, titulaire: e.target.value })} placeholder="" />
              </div>
              <div className="wizard-form-group">
                <label>Domiciliation</label>
                <input value={form.domiciliation} onChange={e => setForm({ ...form, domiciliation: e.target.value })} placeholder="" />
              </div>
            </div>

            {/* IBAN */}
            <div className="wizard-form-row">
              <div className="wizard-form-group">
                <label>IBAN <span className="required">*</span> <Icon name="info" size="sm" /></label>
                <input value={form.iban} onChange={e => { handleIbanChange(e.target.value); setErrors(prev => ({ ...prev, iban: false })); }}
                  style={errors.iban ? { borderColor: '#ef4444' } : {}} />
              </div>
            </div>

            {/* Banque + Guichet + N° de compte + Clé RIB (grisés) */}
            <div className="wizard-form-row">
              <div className="wizard-form-group">
                <label>Banque</label>
                <input value={form.code_banque} readOnly style={{ backgroundColor: '#f3f4f6', color: '#6b7280', cursor: 'default' }} />
              </div>
              <div className="wizard-form-group">
                <label>Guichet</label>
                <input value={form.code_guichet} readOnly style={{ backgroundColor: '#f3f4f6', color: '#6b7280', cursor: 'default' }} />
              </div>
              <div className="wizard-form-group">
                <label>N° de compte</label>
                <input value={form.compte} readOnly style={{ backgroundColor: '#f3f4f6', color: '#6b7280', cursor: 'default' }} />
              </div>
              <div className="wizard-form-group">
                <label>Clé RIB</label>
                <input value={form.cle_rib} readOnly style={{ backgroundColor: '#f3f4f6', color: '#6b7280', cursor: 'default' }} />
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

export default EtabBanques;
