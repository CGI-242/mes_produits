import React, { useState } from 'react';
import Icon from '../../../../dashboard/Icon';
import '../WizardForms.css';
import '../WizardMiniModal.css';

const PAGE_SIZE = 10;

const thStyle = {
  background: '#1a3c34',
  color: '#fff',
  padding: '8px 12px',
  fontSize: 12,
  fontWeight: 600,
  textAlign: 'left',
  whiteSpace: 'nowrap',
};

function SalContratsSociaux({ data, onChange }) {
  const items = data.items || [];
  const [showModal, setShowModal] = useState(false);
  const [filterDebutValidite, setFilterDebutValidite] = useState('');
  const [filterFinValidite, setFilterFinValidite] = useState('');

  // Modale : filtres
  const [modalFilterRef, setModalFilterRef] = useState('');
  const [modalFilterDesignation, setModalFilterDesignation] = useState('');
  const [modalFilterOrganisme, setModalFilterOrganisme] = useState('');
  const [modalFilterDebut, setModalFilterDebut] = useState('');
  const [modalFilterFin, setModalFilterFin] = useState('');

  // Données contrats disponibles (vide par défaut)
  const contratsDisponibles = [];
  const totalPages = Math.max(0, Math.ceil(contratsDisponibles.length / PAGE_SIZE));

  const removeItem = (index) => {
    onChange({ ...data, items: items.filter((_, i) => i !== index) });
  };

  return (
    <div className="wizard-form-section">
      <h4>Contrats sociaux</h4>

      <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: 12 }}>
        <button
          type="button"
          onClick={() => setShowModal(true)}
          style={{ background: '#fff', color: '#1a3c34', border: '1px solid #1a3c34', borderRadius: 4, padding: '6px 14px', fontSize: 14, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 6 }}
        >
          + Sélectionner des contrats
        </button>
      </div>

      <div style={{ overflowX: 'auto' }}>
        <table className="wizard-table" style={{ width: '100%', minWidth: 900, borderCollapse: 'collapse' }}>
          <thead>
            <tr>
              <th style={thStyle}>Début de validité</th>
              <th style={thStyle}>Fin de validité</th>
              <th style={thStyle}>Code option</th>
              <th style={thStyle}>Code population</th>
              <th style={thStyle}>Adultes ayant droits</th>
              <th style={thStyle}>Enfants ayant droits</th>
              <th style={thStyle}>Autres ayant droits</th>
              <th style={thStyle}>Intervenants dans le c...</th>
            </tr>
            <tr style={{ background: '#f9fafb' }}>
              <th style={{ padding: '4px 6px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                  <input type="date" value={filterDebutValidite} onChange={e => setFilterDebutValidite(e.target.value)} style={{ fontSize: 11, flex: 1 }} placeholder="jj/mm/aaaa" />
                  <span><Icon name="filter" size="sm" /></span>
                </div>
              </th>
              <th style={{ padding: '4px 6px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                  <input type="date" value={filterFinValidite} onChange={e => setFilterFinValidite(e.target.value)} style={{ fontSize: 11, flex: 1 }} placeholder="jj/mm/aaaa" />
                  <span><Icon name="filter" size="sm" /></span>
                </div>
              </th>
              <th></th>
              <th></th>
              <th></th>
              <th></th>
              <th></th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {items.length === 0 ? (
              <tr>
                <td colSpan={8} style={{ textAlign: 'center', padding: 20, color: '#999', fontSize: 13 }}>
                  Aucune donnée
                </td>
              </tr>
            ) : (
              items.map((item, i) => (
                <tr key={i}>
                  <td style={{ fontSize: 12, padding: '8px 12px' }}>{item.debut_validite}</td>
                  <td style={{ fontSize: 12, padding: '8px 12px' }}>{item.fin_validite}</td>
                  <td style={{ fontSize: 12, padding: '8px 12px' }}>{item.code_option}</td>
                  <td style={{ fontSize: 12, padding: '8px 12px' }}>{item.code_population}</td>
                  <td style={{ fontSize: 12, padding: '8px 12px' }}>{item.adultes_ayants_droits}</td>
                  <td style={{ fontSize: 12, padding: '8px 12px' }}>{item.enfants_ayants_droits}</td>
                  <td style={{ fontSize: 12, padding: '8px 12px' }}>{item.autres_ayants_droits}</td>
                  <td style={{ fontSize: 12, padding: '8px 12px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                      {item.intervenants}
                      <button type="button" onClick={() => removeItem(i)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#ef4444', fontSize: 16 }}>×</button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Modale Sélectionner des contrats */}
      {showModal && (
        <div className="mini-modal-overlay" onClick={() => setShowModal(false)}>
          <div className="mini-modal" onClick={e => e.stopPropagation()} style={{ maxWidth: 960, maxHeight: '88vh', display: 'flex', flexDirection: 'column' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
              <h4 style={{ margin: 0, fontSize: 16 }}>Sélectionner des contrats</h4>
              <button className="wizard-close-btn" onClick={() => setShowModal(false)}>&times;</button>
            </div>

            <div style={{ flex: 1, overflowY: 'auto' }}>
              <div className="etab-table-wrapper">
                <table className="etab-table" style={{ fontSize: 12, width: '100%', borderCollapse: 'collapse' }}>
                  <thead>
                    <tr>
                      <th style={{ ...thStyle, width: 36 }}></th>
                      <th style={thStyle}>Référence</th>
                      <th style={thStyle}>Désignation</th>
                      <th style={thStyle}>Organisme</th>
                      <th style={thStyle}>Début de validité</th>
                      <th style={thStyle}>Fin de validité</th>
                    </tr>
                    <tr className="etab-search-row">
                      <th></th>
                      <th style={{ padding: '4px 6px' }}>
                        <div className="etab-search-cell">
                          <input type="text" value={modalFilterRef} onChange={e => setModalFilterRef(e.target.value)} placeholder="" />
                          <span className="etab-search-icon"><Icon name="filter" size="sm" /></span>
                        </div>
                      </th>
                      <th style={{ padding: '4px 6px' }}>
                        <div className="etab-search-cell">
                          <input type="text" value={modalFilterDesignation} onChange={e => setModalFilterDesignation(e.target.value)} placeholder="" />
                          <span className="etab-search-icon"><Icon name="filter" size="sm" /></span>
                        </div>
                      </th>
                      <th style={{ padding: '4px 6px' }}>
                        <div className="etab-search-cell">
                          <input type="text" value={modalFilterOrganisme} onChange={e => setModalFilterOrganisme(e.target.value)} placeholder="" />
                          <span className="etab-search-icon"><Icon name="filter" size="sm" /></span>
                        </div>
                      </th>
                      <th style={{ padding: '4px 6px' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                          <input type="date" value={modalFilterDebut} onChange={e => setModalFilterDebut(e.target.value)} style={{ fontSize: 11, flex: 1 }} />
                          <span><Icon name="filter" size="sm" /></span>
                        </div>
                      </th>
                      <th style={{ padding: '4px 6px' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                          <input type="date" value={modalFilterFin} onChange={e => setModalFilterFin(e.target.value)} style={{ fontSize: 11, flex: 1 }} />
                          <span><Icon name="filter" size="sm" /></span>
                        </div>
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td colSpan={6} style={{ textAlign: 'center', padding: 20, color: '#999', fontSize: 13 }}>
                        Aucune donnée
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div className="paie-pagination" style={{ whiteSpace: 'nowrap', marginTop: 8 }}>
                <span style={{ whiteSpace: 'nowrap' }}>
                  Voir <select className="pagination-select" value={PAGE_SIZE} readOnly><option>{PAGE_SIZE}</option></select> éléments
                </span>
                <span style={{ whiteSpace: 'nowrap' }}>
                  Page <input className="pagination-input" type="text" value={totalPages > 0 ? 1 : 0} readOnly style={{ width: 30, textAlign: 'center' }} /> sur {totalPages}
                </span>
                <span style={{ whiteSpace: 'nowrap' }}>{contratsDisponibles.length} élément{contratsDisponibles.length !== 1 ? 's' : ''}</span>
              </div>
            </div>

            <div className="mini-modal-actions" style={{ marginTop: 16 }}>
              <button className="btn-mini-save" onClick={() => setShowModal(false)}>Valider</button>
              <button className="btn-mini-cancel" onClick={() => setShowModal(false)}>Annuler</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default SalContratsSociaux;
