import React, { useState, useMemo } from 'react';
import Icon from '../../../dashboard/Icon';
import './WizardMiniModal.css';

const PAGE_SIZE = 10;

function OrganismeSelectModal({ title, organismes, onSelect, onClose }) {
  const [selected, setSelected] = useState({});
  const [filterType, setFilterType] = useState('');
  const [searchSiret, setSearchSiret] = useState('');
  const [searchCode, setSearchCode] = useState('');
  const [searchRaison, setSearchRaison] = useState('');
  const [page, setPage] = useState(1);

  const types = useMemo(() => {
    const set = new Set(organismes.map(o => o.type).filter(Boolean));
    return Array.from(set).sort();
  }, [organismes]);

  const filtered = useMemo(() => {
    return organismes.filter(o =>
      (!filterType || o.type === filterType) &&
      (o.siret || '').toLowerCase().includes(searchSiret.toLowerCase()) &&
      (o.code_institution || '').toLowerCase().includes(searchCode.toLowerCase()) &&
      (o.raison_sociale || '').toLowerCase().includes(searchRaison.toLowerCase())
    );
  }, [organismes, filterType, searchSiret, searchCode, searchRaison]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const pageItems = filtered.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE);

  const toggleSelect = (globalIdx) => {
    setSelected(prev => ({ ...prev, [globalIdx]: !prev[globalIdx] }));
  };

  const handleValider = () => {
    const result = filtered.filter((_, i) => selected[i]);
    if (result.length > 0) {
      onSelect(result.map(o => ({
        id: Date.now() + Math.random(),
        def: true,
        code: o.code_institution || '',
        description: o.raison_sociale || '',
        siret: o.siret || '',
        type: o.type || '',
        affiliation: '',
      })));
    }
    onClose();
  };

  return (
    <div className="mini-modal-overlay" onClick={onClose}>
      <div className="mini-modal" onClick={e => e.stopPropagation()} style={{ maxWidth: 800, maxHeight: '85vh', display: 'flex', flexDirection: 'column' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
          <h4 style={{ margin: 0, fontSize: 16 }}>{title}</h4>
          <button className="wizard-close-btn" onClick={onClose}>&times;</button>
        </div>

        <div style={{ flex: 1, overflowY: 'auto' }}>
          <div className="etab-table-wrapper">
            <table className="etab-table" style={{ fontSize: 12 }}>
              <thead>
                <tr>
                  <th style={{ width: 36 }}></th>
                  <th>Type</th>
                  <th>Siret</th>
                  <th>Code institution</th>
                  <th>Raison sociale</th>
                </tr>
                <tr className="etab-search-row">
                  <th></th>
                  <th>
                    <select
                      value={filterType}
                      onChange={e => { setFilterType(e.target.value); setPage(1); }}
                      style={{ width: '100%', padding: '4px 6px', fontSize: 12, border: '1px solid #d1d5db', borderRadius: 4 }}
                    >
                      <option value="">Tous</option>
                      {types.map(t => <option key={t} value={t}>{t}</option>)}
                    </select>
                  </th>
                  <th>
                    <div className="etab-search-cell">
                      <input type="text" value={searchSiret} onChange={e => { setSearchSiret(e.target.value); setPage(1); }} placeholder="" />
                      <span className="etab-search-icon"><Icon name="search" size="sm" /></span>
                    </div>
                  </th>
                  <th>
                    <div className="etab-search-cell">
                      <input type="text" value={searchCode} onChange={e => { setSearchCode(e.target.value); setPage(1); }} placeholder="" />
                      <span className="etab-search-icon"><Icon name="search" size="sm" /></span>
                    </div>
                  </th>
                  <th>
                    <div className="etab-search-cell">
                      <input type="text" value={searchRaison} onChange={e => { setSearchRaison(e.target.value); setPage(1); }} placeholder="" />
                      <span className="etab-search-icon"><Icon name="search" size="sm" /></span>
                    </div>
                  </th>
                </tr>
              </thead>
              <tbody>
                {pageItems.length === 0 ? (
                  <tr><td colSpan={5} className="etab-table-empty">Aucune donnée</td></tr>
                ) : pageItems.map((o, idx) => {
                  const globalIdx = (currentPage - 1) * PAGE_SIZE + idx;
                  return (
                    <tr key={globalIdx} onClick={() => toggleSelect(globalIdx)} style={{ cursor: 'pointer', background: selected[globalIdx] ? '#f0fdf4' : '' }}>
                      <td style={{ textAlign: 'center' }}>
                        <input
                          type="checkbox"
                          checked={!!selected[globalIdx]}
                          onChange={(e) => { e.stopPropagation(); toggleSelect(globalIdx); }}
                        />
                      </td>
                      <td>{o.type}</td>
                      <td>{o.siret}</td>
                      <td>{o.code_institution}</td>
                      <td>{o.raison_sociale}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          <div className="paie-pagination">
            <span>Voir <select className="pagination-select" value={PAGE_SIZE} readOnly><option>{PAGE_SIZE}</option></select> éléments</span>
            <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
              <button onClick={() => setPage(1)} disabled={currentPage <= 1} style={{ background: 'none', border: 'none', cursor: 'pointer', color: currentPage <= 1 ? '#d1d5db' : '#374151', fontSize: 13 }}>|&lt;</button>
              <button onClick={() => setPage(p => Math.max(1, p - 1))} disabled={currentPage <= 1} style={{ background: 'none', border: 'none', cursor: 'pointer', color: currentPage <= 1 ? '#d1d5db' : '#374151', fontSize: 13 }}>&lt;</button>
              Page <input className="pagination-input" type="text" value={currentPage} readOnly /> sur {totalPages}
              <button onClick={() => setPage(p => Math.min(totalPages, p + 1))} disabled={currentPage >= totalPages} style={{ background: 'none', border: 'none', cursor: 'pointer', color: currentPage >= totalPages ? '#d1d5db' : '#374151', fontSize: 13 }}>&gt;</button>
              <button onClick={() => setPage(totalPages)} disabled={currentPage >= totalPages} style={{ background: 'none', border: 'none', cursor: 'pointer', color: currentPage >= totalPages ? '#d1d5db' : '#374151', fontSize: 13 }}>&gt;|</button>
            </span>
            <span>{filtered.length} élément{filtered.length !== 1 ? 's' : ''}</span>
          </div>
        </div>

        <div className="mini-modal-actions" style={{ marginTop: 16 }}>
          <button className="btn-mini-save" onClick={handleValider}>Valider</button>
          <button className="btn-mini-cancel" onClick={onClose}>Annuler</button>
        </div>
      </div>
    </div>
  );
}

export default OrganismeSelectModal;
