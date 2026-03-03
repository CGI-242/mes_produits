import React, { useState, useMemo } from 'react';
import Icon from '../../dashboard/Icon';
import { JOURS_SEMAINE } from '../data/salarieData';

const MOIS_OPTIONS = [
  'Janvier', 'Février', 'Mars', 'Avril', 'Mai', 'Juin',
  'Juillet', 'Août', 'Septembre', 'Octobre', 'Novembre', 'Décembre'
];

const JOURS_COURTS = ['Dim', 'Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam'];

const ANNEES_OPTIONS = ['2024', '2025', '2026', '2027'];

const TOOLBAR_BUTTONS = [
  { icon: 'people', tooltip: 'Préparation multi-salariés' },
  { icon: 'list', tooltip: 'Accéder à la liste des salariés' },
  { icon: 'person', tooltip: 'Fiche salarié' },
  { icon: 'gear', tooltip: 'Paramétrage' },
  { icon: 'calendar', tooltip: 'Saisie des absences' },
  { icon: 'task', tooltip: 'Congés et absences multi-salariés' },
  { icon: 'logout', tooltip: 'Sortie du salarié' },
];

const ITEMS_PER_PAGE_OPTIONS = [10, 25, 50, 100];

/* CSS tooltip inline via span:hover > span */
function Tooltip({ text, children }) {
  return (
    <span style={{ position: 'relative', display: 'inline-flex' }} className="cam-tooltip-wrap">
      {children}
      <span
        className="cam-tooltip-text"
        style={{
          position: 'absolute',
          bottom: '110%',
          left: '50%',
          transform: 'translateX(-50%)',
          background: '#1e293b',
          color: '#fff',
          fontSize: 11,
          fontWeight: 500,
          padding: '4px 8px',
          borderRadius: 4,
          whiteSpace: 'nowrap',
          pointerEvents: 'none',
          opacity: 0,
          transition: 'opacity 0.15s',
          zIndex: 50,
        }}
      >
        {text}
      </span>
    </span>
  );
}

/* Inline style tag for tooltip hover behaviour */
const tooltipStyle = `
.cam-tooltip-wrap:hover .cam-tooltip-text {
  opacity: 1 !important;
}
`;

function CongesAbsencesMulti({ salaries = [], onNavigate }) {
  const [mois, setMois] = useState('Janvier');
  const [annee, setAnnee] = useState('2026');
  const [showActions, setShowActions] = useState(false);
  const [selected, setSelected] = useState({});
  const [searchCode, setSearchCode] = useState('');
  const [searchNom, setSearchNom] = useState('');
  const [sortNomAsc, setSortNomAsc] = useState(true);
  const [itemsPerPage, setItemsPerPage] = useState(25);
  const [currentPage, setCurrentPage] = useState(1);

  // Generate all days of the selected month
  const moisIndex = MOIS_OPTIONS.indexOf(mois);
  const nbJoursMois = new Date(parseInt(annee), moisIndex + 1, 0).getDate();

  const jours = useMemo(() => {
    const result = [];
    for (let d = 1; d <= nbJoursMois; d++) {
      const date = new Date(parseInt(annee), moisIndex, d);
      const dayOfWeek = date.getDay();
      result.push({
        num: d,
        nom: JOURS_COURTS[dayOfWeek],
        isWeekend: dayOfWeek === 0 || dayOfWeek === 6,
      });
    }
    return result;
  }, [annee, moisIndex, nbJoursMois]);

  // Filter salaries
  const filtered = useMemo(() => {
    let list = [...salaries];
    if (searchCode) {
      list = list.filter((s, i) => {
        const code = s.code || String(i + 1).padStart(4, '0');
        return code.toLowerCase().includes(searchCode.toLowerCase());
      });
    }
    if (searchNom) {
      list = list.filter(s => {
        const fullName = `${s.nom || ''} ${s.prenom || ''}`.toLowerCase();
        return fullName.includes(searchNom.toLowerCase());
      });
    }
    // Sort by name
    list.sort((a, b) => {
      const nameA = `${a.nom || ''} ${a.prenom || ''}`.toLowerCase();
      const nameB = `${b.nom || ''} ${b.prenom || ''}`.toLowerCase();
      return sortNomAsc ? nameA.localeCompare(nameB) : nameB.localeCompare(nameA);
    });
    return list;
  }, [salaries, searchCode, searchNom, sortNomAsc]);

  // Pagination
  const totalPages = Math.max(1, Math.ceil(filtered.length / itemsPerPage));
  const safePage = Math.min(currentPage, totalPages);
  const startIdx = (safePage - 1) * itemsPerPage;
  const paginatedSalaries = filtered.slice(startIdx, startIdx + itemsPerPage);

  // Selection
  const nbSelected = Object.values(selected).filter(Boolean).length;
  const allVisibleSelected = paginatedSalaries.length > 0 && paginatedSalaries.every((s, i) => {
    const globalIdx = salaries.indexOf(s);
    return !!selected[globalIdx];
  });

  const toggleSelectAll = () => {
    const newSelected = { ...selected };
    const shouldSelect = !allVisibleSelected;
    paginatedSalaries.forEach(s => {
      const globalIdx = salaries.indexOf(s);
      newSelected[globalIdx] = shouldSelect;
    });
    setSelected(newSelected);
  };

  const toggleSelect = (globalIdx) => {
    setSelected(prev => ({ ...prev, [globalIdx]: !prev[globalIdx] }));
  };

  const handleNavigate = (page) => {
    if (onNavigate) onNavigate(page);
  };

  return (
    <div style={{ padding: 24 }}>
      <style>{tooltipStyle}</style>

      {/* Breadcrumb */}
      <div style={{ fontSize: 12, color: '#64748b', marginBottom: 12, display: 'flex', alignItems: 'center', gap: 6 }}>
        <span
          style={{ color: '#00815d', cursor: 'pointer', textDecoration: 'none' }}
          onClick={() => handleNavigate('absences')}
        >
          Absences
        </span>
        <span style={{ color: '#94a3b8' }}>/</span>
        <span style={{ color: '#475569' }}>Congés et absences multi-salariés</span>
      </div>

      {/* Title */}
      <h2 style={{ fontSize: 18, fontWeight: 700, color: '#1a2b3c', margin: '0 0 4px' }}>
        Congés et absences multi-salariés
      </h2>
      <p style={{ fontSize: 13, color: '#7a8a9b', margin: '0 0 16px' }}>
        Gestion des congés et absences des salariés pour la période de paie
      </p>

      {/* Toolbar - icon buttons row */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        gap: 4,
        marginBottom: 16,
        padding: '6px 0',
        borderBottom: '1px solid #e2e5ea',
      }}>
        {TOOLBAR_BUTTONS.map((btn, idx) => (
          <Tooltip key={idx} text={btn.tooltip}>
            <button
              onClick={() => handleNavigate(btn.icon)}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                width: 32,
                height: 32,
                border: '1px solid #d1d5db',
                borderRadius: 4,
                background: '#fff',
                cursor: 'pointer',
                color: '#00815d',
                transition: 'background 0.15s, border-color 0.15s',
              }}
              onMouseEnter={e => {
                e.currentTarget.style.background = '#e0f2ee';
                e.currentTarget.style.borderColor = '#00815d';
              }}
              onMouseLeave={e => {
                e.currentTarget.style.background = '#fff';
                e.currentTarget.style.borderColor = '#d1d5db';
              }}
            >
              <Icon name={btn.icon} color="green" size="sm" />
            </button>
          </Tooltip>
        ))}
      </div>

      {/* Period controls */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 16, flexWrap: 'wrap' }}>
        <label style={{ fontSize: 13, fontWeight: 500, color: '#475569' }}>Période</label>
        <select
          value={mois}
          onChange={e => { setMois(e.target.value); setCurrentPage(1); }}
          style={{ fontSize: 13, padding: '6px 10px', borderRadius: 4, border: '1px solid #d1d5db' }}
        >
          {MOIS_OPTIONS.map(m => <option key={m} value={m}>{m}</option>)}
        </select>
        <select
          value={annee}
          onChange={e => { setAnnee(e.target.value); setCurrentPage(1); }}
          style={{ fontSize: 13, padding: '6px 10px', borderRadius: 4, border: '1px solid #d1d5db' }}
        >
          {ANNEES_OPTIONS.map(a => <option key={a} value={a}>{a}</option>)}
        </select>
        <button
          style={{
            display: 'inline-flex', alignItems: 'center', gap: 6,
            background: '#00815d', color: '#fff', border: 'none',
            borderRadius: 4, padding: '6px 14px', fontSize: 13,
            fontWeight: 500, cursor: 'pointer',
          }}
        >
          <Icon name="redo" color="white" size="sm" />
          Actualiser
        </button>
        <button
          style={{
            display: 'inline-flex', alignItems: 'center', gap: 6,
            background: '#fff', color: '#475569', border: '1px solid #d1d5db',
            borderRadius: 4, padding: '6px 14px', fontSize: 13,
            fontWeight: 500, cursor: 'pointer',
          }}
        >
          <Icon name="search" size="sm" />
          Filtres
        </button>
        <button
          style={{
            background: 'none', border: 'none', color: '#64748b',
            fontSize: 13, cursor: 'pointer', display: 'inline-flex',
            alignItems: 'center', gap: 4,
          }}
        >
          <Icon name="plus" color="gray" size="sm" />
          Ajouter une absence
        </button>
        <div style={{ marginLeft: 'auto', position: 'relative' }}>
          <button
            onClick={() => setShowActions(!showActions)}
            style={{
              display: 'inline-flex', alignItems: 'center', gap: 6,
              background: '#00815d', color: '#fff', border: 'none',
              borderRadius: 4, padding: '6px 14px', fontSize: 13,
              fontWeight: 500, cursor: 'pointer',
            }}
          >
            Actions
            <Icon name="chevron-down" color="white" size="sm" />
          </button>
          {showActions && (
            <div style={{
              position: 'absolute', right: 0, top: '100%', marginTop: 4,
              background: '#fff', border: '1px solid #e2e8f0', borderRadius: 6,
              boxShadow: '0 4px 12px rgba(0,0,0,0.1)', zIndex: 20, minWidth: 180,
            }}>
              {['Import absences', 'Export absences', 'Réinitialiser les absences'].map(action => (
                <button
                  key={action}
                  onClick={() => setShowActions(false)}
                  style={{
                    display: 'block', width: '100%', padding: '8px 16px',
                    border: 'none', background: 'none', textAlign: 'left',
                    cursor: 'pointer', fontSize: 13, color: '#00815d',
                  }}
                  onMouseEnter={e => { e.currentTarget.style.background = '#f0fdf4'; }}
                  onMouseLeave={e => { e.currentTarget.style.background = 'none'; }}
                >
                  {action}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Selection count */}
      <p style={{ fontSize: 12, color: '#00815d', fontWeight: 500, marginBottom: 8 }}>
        {nbSelected} salarié(s) sélectionné(s) sur {salaries.length}
      </p>

      {/* Calendar grid table */}
      <div style={{ overflowX: 'auto', border: '1px solid #e2e5ea', borderRadius: 6 }}>
        <table className="wizard-table" style={{ width: 'auto', minWidth: '100%' }}>
          <thead>
            {/* Header row */}
            <tr>
              <th style={{ width: 36, textAlign: 'center', position: 'sticky', left: 0, background: '#f8fafc', zIndex: 10 }}>
                <input
                  type="checkbox"
                  checked={allVisibleSelected}
                  onChange={toggleSelectAll}
                  style={{ cursor: 'pointer' }}
                />
              </th>
              <th style={{ width: 60, position: 'sticky', left: 36, background: '#f8fafc', zIndex: 10 }}>Code</th>
              <th
                style={{
                  minWidth: 160, position: 'sticky', left: 96, background: '#f8fafc', zIndex: 10,
                  cursor: 'pointer', userSelect: 'none',
                }}
                onClick={() => setSortNomAsc(!sortNomAsc)}
              >
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                  Nom
                  <Icon name={sortNomAsc ? 'chevron-down' : 'chevron-up'} size="sm" />
                </span>
              </th>
              {jours.map(j => (
                <th
                  key={j.num}
                  style={{
                    textAlign: 'center', fontSize: 10, minWidth: 36, padding: '6px 2px',
                    background: j.isWeekend ? '#e0f2ee' : '#f8fafc',
                    fontWeight: j.isWeekend ? 700 : 600,
                  }}
                >
                  {String(j.num).padStart(2, '0')}
                  <br />
                  {j.nom}
                </th>
              ))}
            </tr>
            {/* Filter row */}
            <tr style={{ background: '#fff' }}>
              <th style={{ position: 'sticky', left: 0, background: '#fff', zIndex: 10, padding: '4px 6px' }}></th>
              <th style={{ position: 'sticky', left: 36, background: '#fff', zIndex: 10, padding: '4px 6px' }}>
                <input
                  type="text"
                  placeholder=""
                  value={searchCode}
                  onChange={e => { setSearchCode(e.target.value); setCurrentPage(1); }}
                  style={{
                    width: '100%', fontSize: 11, border: '1px solid #e2e8f0',
                    borderRadius: 3, padding: '3px 6px', boxSizing: 'border-box',
                  }}
                />
              </th>
              <th style={{ position: 'sticky', left: 96, background: '#fff', zIndex: 10, padding: '4px 6px' }}>
                <input
                  type="text"
                  placeholder=""
                  value={searchNom}
                  onChange={e => { setSearchNom(e.target.value); setCurrentPage(1); }}
                  style={{
                    width: '100%', fontSize: 11, border: '1px solid #e2e8f0',
                    borderRadius: 3, padding: '3px 6px', boxSizing: 'border-box',
                  }}
                />
              </th>
              {jours.map(j => (
                <th key={j.num} style={{ padding: '4px 2px' }}></th>
              ))}
            </tr>
          </thead>
          <tbody>
            {paginatedSalaries.length === 0 ? (
              <tr>
                <td
                  colSpan={3 + jours.length}
                  style={{ textAlign: 'center', padding: 30, color: '#9ca3af', fontSize: 13, fontStyle: 'italic' }}
                >
                  Aucune donnée
                </td>
              </tr>
            ) : (
              paginatedSalaries.map((s) => {
                const globalIdx = salaries.indexOf(s);
                const code = s.code || String(globalIdx + 1).padStart(4, '0');
                const nom = `${s.nom || ''} ${s.prenom || ''}`.trim();
                return (
                  <tr key={globalIdx}>
                    <td style={{
                      textAlign: 'center', position: 'sticky', left: 0,
                      background: '#fff', zIndex: 5,
                    }}>
                      <input
                        type="checkbox"
                        checked={!!selected[globalIdx]}
                        onChange={() => toggleSelect(globalIdx)}
                        style={{ cursor: 'pointer' }}
                      />
                    </td>
                    <td style={{
                      fontSize: 12, fontWeight: 500, position: 'sticky', left: 36,
                      background: '#fff', zIndex: 5,
                    }}>
                      {code}
                    </td>
                    <td style={{
                      fontSize: 12, position: 'sticky', left: 96,
                      background: '#fff', zIndex: 5,
                    }}>
                      <span
                        style={{ color: '#00815d', cursor: 'pointer', textDecoration: 'none', fontWeight: 500 }}
                        onClick={() => handleNavigate('fiche-salarie')}
                        onMouseEnter={e => { e.currentTarget.style.textDecoration = 'underline'; }}
                        onMouseLeave={e => { e.currentTarget.style.textDecoration = 'none'; }}
                      >
                        {nom}
                      </span>
                    </td>
                    {jours.map(j => {
                      const isWeekend = j.isWeekend;
                      return (
                        <td
                          key={j.num}
                          style={{
                            textAlign: 'center',
                            fontSize: 11,
                            fontWeight: isWeekend ? 600 : 400,
                            padding: '6px 2px',
                            background: isWeekend ? '#e0f2ee' : '#f9fafb',
                            color: isWeekend ? '#00815d' : '#475569',
                            borderLeft: '1px solid #f1f5f9',
                          }}
                        >
                          {isWeekend ? String(j.num).padStart(2, '0') : 'P'}
                        </td>
                      );
                    })}
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div style={{
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        marginTop: 12, fontSize: 12, color: '#64748b', flexWrap: 'wrap', gap: 12,
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <span>Voir</span>
          <select
            value={itemsPerPage}
            onChange={e => { setItemsPerPage(parseInt(e.target.value)); setCurrentPage(1); }}
            style={{ fontSize: 12, padding: '2px 6px', borderRadius: 3, border: '1px solid #d1d5db' }}
          >
            {ITEMS_PER_PAGE_OPTIONS.map(n => <option key={n} value={n}>{n}</option>)}
          </select>
          <span>éléments</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <span>Page</span>
          <select
            value={safePage}
            onChange={e => setCurrentPage(parseInt(e.target.value))}
            style={{ fontSize: 12, padding: '2px 6px', borderRadius: 3, border: '1px solid #d1d5db' }}
          >
            {Array.from({ length: totalPages }, (_, i) => (
              <option key={i + 1} value={i + 1}>{i + 1}</option>
            ))}
          </select>
          <span>sur {totalPages}</span>
          <span style={{ marginLeft: 8, color: '#475569' }}>
            {filtered.length} élément(s)
          </span>
        </div>
      </div>
    </div>
  );
}

export default CongesAbsencesMulti;
