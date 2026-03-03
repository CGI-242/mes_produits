import React, { useState, useMemo } from 'react';
import Icon from '../../../../dashboard/Icon';
import { CLASSIFICATION_GRID_0787 } from '../../../data/salarieData';
import '../WizardForms.css';
import '../WizardMiniModal.css';

const PAGE_SIZE = 10;

function SalClassification({ data, onChange }) {
  const [showModal, setShowModal] = useState(false);
  const [selectedRow, setSelectedRow] = useState(null);
  const [filterNiveau, setFilterNiveau] = useState('');
  const [filterCoefficient, setFilterCoefficient] = useState('');
  const [filterIndice, setFilterIndice] = useState('');
  const [filterEmploi, setFilterEmploi] = useState('');
  const [filterCategorie, setFilterCategorie] = useState('');
  const [page, setPage] = useState(1);

  const filtered = useMemo(() => {
    return CLASSIFICATION_GRID_0787.filter(row =>
      (row.niveau || '').toLowerCase().includes(filterNiveau.toLowerCase()) &&
      (row.coefficient || '').toLowerCase().includes(filterCoefficient.toLowerCase()) &&
      (row.indice || '').toLowerCase().includes(filterIndice.toLowerCase()) &&
      (row.emploi_conventionnel || '').toLowerCase().includes(filterEmploi.toLowerCase()) &&
      (row.categorie_conventionnelle || '').toLowerCase().includes(filterCategorie.toLowerCase())
    );
  }, [filterNiveau, filterCoefficient, filterIndice, filterEmploi, filterCategorie]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const pageItems = filtered.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE);

  const handleRecopier = () => {
    if (selectedRow === null) return;
    const row = filtered[selectedRow];
    onChange('niveau', row.niveau);
    onChange('coefficient', row.coefficient);
    onChange('indice', row.indice);
    onChange('emploi_conventionnel', row.emploi_conventionnel);
    onChange('categorie_conventionnelle', row.categorie_conventionnelle);
    setShowModal(false);
    setSelectedRow(null);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setSelectedRow(null);
  };

  const resetFilters = () => {
    setFilterNiveau('');
    setFilterCoefficient('');
    setFilterIndice('');
    setFilterEmploi('');
    setFilterCategorie('');
    setPage(1);
  };

  return (
    <div className="wizard-form-section">
      <h4>Classification</h4>

      <div
        className="wizard-alert info"
        style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <span className="wizard-alert-icon"><Icon name="info" /></span>
          <span>
            Pour compléter les informations de votre salarié, vous pouvez vous aider de l'assistant de classification.
          </span>
        </div>
        <button
          className="btn-add-small"
          style={{ flexShrink: 0, marginLeft: 12 }}
          onClick={() => { resetFilters(); setShowModal(true); }}
        >
          Assistant Classification
        </button>
      </div>

      <div className="wizard-form-row">
        <div className="wizard-form-group">
          <label style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
            Emploi conventionnel
            <Icon name="info" size="sm" style={{ cursor: 'pointer', color: '#9ca3af' }} />
          </label>
          <input
            type="text"
            value={data.emploi_conventionnel || ''}
            onChange={e => onChange('emploi_conventionnel', e.target.value)}
            placeholder="Emploi conventionnel"
          />
        </div>
        <div className="wizard-form-group">
          <label style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
            Catégorie conventionnelle
            <Icon name="info" size="sm" style={{ cursor: 'pointer', color: '#9ca3af' }} />
          </label>
          <input
            type="text"
            value={data.categorie_conventionnelle || ''}
            onChange={e => onChange('categorie_conventionnelle', e.target.value)}
            placeholder="Catégorie conventionnelle"
          />
        </div>
      </div>

      <div className="wizard-form-row">
        <div className="wizard-form-group">
          <label style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
            Niveau
            <Icon name="info" size="sm" style={{ cursor: 'pointer', color: '#9ca3af' }} />
          </label>
          <input
            type="text"
            value={data.niveau || ''}
            onChange={e => onChange('niveau', e.target.value)}
            placeholder="Niveau"
          />
        </div>
        <div className="wizard-form-group">
          <label style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
            Coefficient
            <Icon name="info" size="sm" style={{ cursor: 'pointer', color: '#9ca3af' }} />
          </label>
          <input
            type="text"
            value={data.coefficient || ''}
            onChange={e => onChange('coefficient', e.target.value)}
            placeholder="Coefficient"
          />
        </div>
        <div className="wizard-form-group">
          <label style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
            Indice
            <Icon name="info" size="sm" style={{ cursor: 'pointer', color: '#9ca3af' }} />
          </label>
          <input
            type="text"
            value={data.indice || ''}
            onChange={e => onChange('indice', e.target.value)}
            placeholder="Indice"
          />
        </div>
      </div>

      {/* Modale Assistant Classification */}
      {showModal && (
        <div className="mini-modal-overlay" onClick={handleCloseModal}>
          <div className="mini-modal" onClick={e => e.stopPropagation()} style={{ maxWidth: 960, maxHeight: '88vh', display: 'flex', flexDirection: 'column' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
              <h4 style={{ margin: 0, fontSize: 16 }}>Aide au remplissage de la classification</h4>
              <button className="wizard-close-btn" onClick={handleCloseModal}>&times;</button>
            </div>

            <div className="wizard-alert warning" style={{ marginBottom: 12, display: 'flex', alignItems: 'center', gap: 8 }}>
              <span className="wizard-alert-icon"><Icon name="warning" /></span>
              <span>En recopiant les paramètres de classification vous écraserez les valeurs saisies dans la fiche salarié.</span>
            </div>

            <div style={{ flex: 1, overflowY: 'auto' }}>
              <div className="etab-table-wrapper">
                <table className="etab-table" style={{ fontSize: 12 }}>
                  <thead>
                    <tr>
                      <th style={{ whiteSpace: 'nowrap' }}>Niveau</th>
                      <th style={{ whiteSpace: 'nowrap' }}>Coefficient</th>
                      <th style={{ whiteSpace: 'nowrap' }}>Indice</th>
                      <th style={{ whiteSpace: 'nowrap' }}>Emploi conventionnel</th>
                      <th style={{ whiteSpace: 'nowrap' }}>Catégorie conventionnelle</th>
                    </tr>
                    <tr className="etab-search-row">
                      <th>
                        <div className="etab-search-cell">
                          <input type="text" value={filterNiveau} onChange={e => { setFilterNiveau(e.target.value); setPage(1); }} placeholder="" />
                          <span className="etab-search-icon"><Icon name="filter" size="sm" /></span>
                        </div>
                      </th>
                      <th>
                        <div className="etab-search-cell">
                          <input type="text" value={filterCoefficient} onChange={e => { setFilterCoefficient(e.target.value); setPage(1); }} placeholder="" />
                          <span className="etab-search-icon"><Icon name="filter" size="sm" /></span>
                        </div>
                      </th>
                      <th>
                        <div className="etab-search-cell">
                          <input type="text" value={filterIndice} onChange={e => { setFilterIndice(e.target.value); setPage(1); }} placeholder="" />
                          <span className="etab-search-icon"><Icon name="filter" size="sm" /></span>
                        </div>
                      </th>
                      <th>
                        <div className="etab-search-cell">
                          <input type="text" value={filterEmploi} onChange={e => { setFilterEmploi(e.target.value); setPage(1); }} placeholder="" />
                          <span className="etab-search-icon"><Icon name="filter" size="sm" /></span>
                        </div>
                      </th>
                      <th>
                        <div className="etab-search-cell">
                          <input type="text" value={filterCategorie} onChange={e => { setFilterCategorie(e.target.value); setPage(1); }} placeholder="" />
                          <span className="etab-search-icon"><Icon name="filter" size="sm" /></span>
                        </div>
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {pageItems.length === 0 ? (
                      <tr><td colSpan={5} className="etab-table-empty">Aucune donnée</td></tr>
                    ) : pageItems.map((row, idx) => {
                      const globalIdx = (currentPage - 1) * PAGE_SIZE + idx;
                      return (
                        <tr
                          key={globalIdx}
                          onClick={() => setSelectedRow(globalIdx)}
                          style={{
                            cursor: 'pointer',
                            background: selectedRow === globalIdx ? '#f0fdf4' : '',
                          }}
                        >
                          <td>{row.niveau}</td>
                          <td>{row.coefficient}</td>
                          <td>{row.indice}</td>
                          <td>{row.emploi_conventionnel}</td>
                          <td>{row.categorie_conventionnelle}</td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>

              <div className="paie-pagination" style={{ whiteSpace: 'nowrap' }}>
                <span style={{ whiteSpace: 'nowrap' }}>Voir <select className="pagination-select" value={PAGE_SIZE} readOnly><option>{PAGE_SIZE}</option></select> éléments</span>
                <span style={{ display: 'flex', alignItems: 'center', gap: 4, whiteSpace: 'nowrap' }}>
                  <button onClick={() => setPage(1)} disabled={currentPage <= 1} style={{ background: 'none', border: 'none', cursor: 'pointer', color: currentPage <= 1 ? '#d1d5db' : '#374151', fontSize: 13 }}>|&lt;</button>
                  <button onClick={() => setPage(p => Math.max(1, p - 1))} disabled={currentPage <= 1} style={{ background: 'none', border: 'none', cursor: 'pointer', color: currentPage <= 1 ? '#d1d5db' : '#374151', fontSize: 13 }}>&lt;</button>
                  Page <input className="pagination-input" type="text" value={currentPage} readOnly /> sur {totalPages}
                  <button onClick={() => setPage(p => Math.min(totalPages, p + 1))} disabled={currentPage >= totalPages} style={{ background: 'none', border: 'none', cursor: 'pointer', color: currentPage >= totalPages ? '#d1d5db' : '#374151', fontSize: 13 }}>&gt;</button>
                  <button onClick={() => setPage(totalPages)} disabled={currentPage >= totalPages} style={{ background: 'none', border: 'none', cursor: 'pointer', color: currentPage >= totalPages ? '#d1d5db' : '#374151', fontSize: 13 }}>&gt;|</button>
                </span>
                <span style={{ whiteSpace: 'nowrap' }}>{filtered.length} élément{filtered.length !== 1 ? 's' : ''}</span>
              </div>
            </div>

            <div className="mini-modal-actions" style={{ marginTop: 16 }}>
              <button className="btn-mini-save" onClick={handleRecopier} disabled={selectedRow === null}>Recopier</button>
              <button className="btn-mini-cancel" onClick={handleCloseModal}>Annuler</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default SalClassification;
