import React, { useState } from 'react';
import Icon from '../../dashboard/Icon';
import ToggleSwitch from './wizard/params/ToggleSwitch';
import '../Paie.css';

function SalariesListPage({ salaries = [], onAddSalarie, onEditSalarie }) {
  const [showArchived, setShowArchived] = useState(false);
  const [showActionsMenu, setShowActionsMenu] = useState(false);
  const [showReembauche, setShowReembauche] = useState(false);
  const [showImportPas, setShowImportPas] = useState(false);
  const [showEntreesSorties, setShowEntreesSorties] = useState(false);
  const [filterStatut, setFilterStatut] = useState('');
  const [filterStatutBulletin, setFilterStatutBulletin] = useState('');
  const [filterEtat, setFilterEtat] = useState('');
  const [searchCode, setSearchCode] = useState('');
  const [searchNom, setSearchNom] = useState('');
  const [searchEtablissement, setSearchEtablissement] = useState('');
  const [searchProfil, setSearchProfil] = useState('');
  const [sortAsc, setSortAsc] = useState(true);

  const filtered = salaries
    .filter(s => {
      if (searchCode && !(s.code || '').toLowerCase().includes(searchCode.toLowerCase())) return false;
      if (searchNom && !(s.nom || '').toLowerCase().includes(searchNom.toLowerCase()) && !(s.prenom || '').toLowerCase().includes(searchNom.toLowerCase())) return false;
      if (searchEtablissement && !(s.etablissement_nom || '').toLowerCase().includes(searchEtablissement.toLowerCase())) return false;
      if (searchProfil && !(s.profil || '').toLowerCase().includes(searchProfil.toLowerCase())) return false;
      return true;
    })
    .sort((a, b) => {
      const nomA = (a.nom || '').toLowerCase();
      const nomB = (b.nom || '').toLowerCase();
      return sortAsc ? nomA.localeCompare(nomB) : nomB.localeCompare(nomA);
    });

  const thStyle = {
    background: '#1a3c34',
    color: '#fff',
    padding: '10px 12px',
    fontSize: 13,
    fontWeight: 600,
    textAlign: 'left',
    whiteSpace: 'nowrap',
    borderBottom: '2px solid #145a3a',
  };

  return (
    <div style={{ padding: 24 }}>
      <h2 style={{ fontSize: 18, fontWeight: 600, marginBottom: 16 }}>Salariés</h2>

      {/* Actions bar */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <ToggleSwitch
            label="Afficher les salariés archivés"
            checked={showArchived}
            onChange={val => setShowArchived(val)}
          />
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          <button onClick={onAddSalarie} style={{ background: '#00815d', color: '#fff', border: 'none', borderRadius: 4, padding: '8px 16px', fontSize: 14, cursor: 'pointer' }}>
            + Ajouter un salarié
          </button>
          <button onClick={() => setShowReembauche(true)} style={{ background: '#fff', color: '#334155', border: '1px solid #d1d5db', borderRadius: 4, padding: '8px 16px', fontSize: 14, cursor: 'pointer' }}>
            Réembaucher
          </button>
          <div style={{ position: 'relative' }}>
            <button onClick={() => setShowActionsMenu(!showActionsMenu)} style={{ background: '#fff', color: '#334155', border: '1px solid #d1d5db', borderRadius: 4, padding: '8px 16px', fontSize: 14, cursor: 'pointer' }}>
              Actions &#9662;
            </button>
            {showActionsMenu && (
              <div style={{ position: 'absolute', right: 0, top: '100%', background: '#fff', border: '1px solid #e2e8f0', borderRadius: 6, boxShadow: '0 4px 12px rgba(0,0,0,0.1)', zIndex: 20, minWidth: 180 }}>
                {['Import salariés', 'Export salariés', 'Import taux PAS', 'Liste des entrées/sorties'].map(action => (
                  <button
                    key={action}
                    onClick={() => {
                      setShowActionsMenu(false);
                      if (action === 'Import taux PAS') setShowImportPas(true);
                      if (action === 'Liste des entrées/sorties') setShowEntreesSorties(true);
                    }}
                    style={{ display: 'block', width: '100%', padding: '8px 16px', border: 'none', background: 'none', textAlign: 'left', cursor: 'pointer', fontSize: 13, color: '#00815d' }}
                  >
                    {action}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Table */}
      <table className="wizard-table" style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead>
          <tr>
            <th style={{ ...thStyle, width: 70 }}>Code</th>
            <th style={{ ...thStyle, cursor: 'pointer' }} onClick={() => setSortAsc(prev => !prev)}>
              Nom {sortAsc ? '\u25B2' : '\u25BC'}
            </th>
            <th style={thStyle}>Établissement</th>
            <th style={thStyle}>Profil</th>
            <th style={{ ...thStyle, width: 110 }}>Statut salarié</th>
            <th style={{ ...thStyle, width: 110 }}>Statut bulletin</th>
            <th style={{ ...thStyle, width: 60 }}>État</th>
            <th style={{ ...thStyle, width: 100 }}></th>
          </tr>
        </thead>
        <tbody>
          {/* Ligne de recherche / filtres */}
          <tr style={{ background: '#f9fafb' }}>
            <td style={{ padding: '4px 6px' }}>
              <div style={{ position: 'relative' }}>
                <input type="text" placeholder="" value={searchCode} onChange={e => setSearchCode(e.target.value)} style={{ width: '100%', fontSize: 12, border: '1px solid #e2e8f0', borderRadius: 3, padding: '3px 24px 3px 6px' }} />
                <span style={{ position: 'absolute', right: 6, top: '50%', transform: 'translateY(-50%)' }}><Icon name="search" size="sm" /></span>
              </div>
            </td>
            <td style={{ padding: '4px 6px' }}>
              <div style={{ position: 'relative' }}>
                <input type="text" placeholder="" value={searchNom} onChange={e => setSearchNom(e.target.value)} style={{ width: '100%', fontSize: 12, border: '1px solid #e2e8f0', borderRadius: 3, padding: '3px 24px 3px 6px' }} />
                <span style={{ position: 'absolute', right: 6, top: '50%', transform: 'translateY(-50%)' }}><Icon name="search" size="sm" /></span>
              </div>
            </td>
            <td style={{ padding: '4px 6px' }}>
              <div style={{ position: 'relative' }}>
                <input type="text" placeholder="" value={searchEtablissement} onChange={e => setSearchEtablissement(e.target.value)} style={{ width: '100%', fontSize: 12, border: '1px solid #e2e8f0', borderRadius: 3, padding: '3px 24px 3px 6px' }} />
                <span style={{ position: 'absolute', right: 6, top: '50%', transform: 'translateY(-50%)' }}><Icon name="search" size="sm" /></span>
              </div>
            </td>
            <td style={{ padding: '4px 6px' }}>
              <div style={{ position: 'relative' }}>
                <input type="text" placeholder="" value={searchProfil} onChange={e => setSearchProfil(e.target.value)} style={{ width: '100%', fontSize: 12, border: '1px solid #e2e8f0', borderRadius: 3, padding: '3px 24px 3px 6px' }} />
                <span style={{ position: 'absolute', right: 6, top: '50%', transform: 'translateY(-50%)' }}><Icon name="search" size="sm" /></span>
              </div>
            </td>
            <td style={{ padding: '4px 6px' }}>
              <select value={filterStatut} onChange={e => setFilterStatut(e.target.value)} style={{ fontSize: 12, width: '100%', border: '1px solid #e2e8f0', borderRadius: 3, padding: '3px 6px' }}>
                <option value="">Tous</option>
                <option value="actif">Actif</option>
                <option value="sorti">Sorti</option>
              </select>
            </td>
            <td style={{ padding: '4px 6px' }}>
              <select value={filterStatutBulletin} onChange={e => setFilterStatutBulletin(e.target.value)} style={{ fontSize: 12, width: '100%', border: '1px solid #e2e8f0', borderRadius: 3, padding: '3px 6px' }}>
                <option value="">Tous</option>
              </select>
            </td>
            <td style={{ padding: '4px 6px' }}>
              <select value={filterEtat} onChange={e => setFilterEtat(e.target.value)} style={{ fontSize: 12, width: '100%', border: '1px solid #e2e8f0', borderRadius: 3, padding: '3px 6px' }}>
                <option value="">Tous</option>
              </select>
            </td>
            <td></td>
          </tr>
          {filtered.length === 0 ? (
            <tr>
              <td colSpan={8} style={{ textAlign: 'center', padding: 30, color: '#999', fontSize: 13 }}>Aucune donnée</td>
            </tr>
          ) : (
            filtered.map((s, i) => (
              <tr key={i} style={{ borderBottom: '1px solid #e2e8f0' }}>
                <td style={{ fontSize: 13, padding: '8px 12px' }}>{s.code || String(i + 1).padStart(4, '0')}</td>
                <td style={{ fontSize: 13, fontWeight: 700, padding: '8px 12px' }}>{s.nom} {s.prenom}</td>
                <td style={{ fontSize: 13, padding: '8px 12px' }}>{s.etablissement_nom || ''}</td>
                <td style={{ fontSize: 13, padding: '8px 12px' }}>{s.profil || ''}</td>
                <td style={{ padding: '8px 12px' }}>
                  <span style={{ background: '#dcfce7', color: '#166534', borderRadius: 12, padding: '2px 10px', fontSize: 11, fontWeight: 500, display: 'inline-block' }}>Actif</span>
                </td>
                <td style={{ fontSize: 13, padding: '8px 12px' }}>{'\u2014'}</td>
                <td style={{ textAlign: 'center', padding: '8px 12px' }}>
                  <Icon name="warning" size="sm" style={{ color: '#f59e0b' }} />
                </td>
                <td style={{ padding: '8px 12px' }}>
                  <div style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
                    <button style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#64748b', padding: 2 }} title="Imprimer">
                      <Icon name="print" size="sm" />
                    </button>
                    <button style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#64748b', padding: 2 }} title="Notifications">
                      <Icon name="bell" size="sm" />
                    </button>
                    <button onClick={() => onEditSalarie && onEditSalarie(s)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#64748b', padding: 2 }} title="Modifier">
                      <Icon name="edit" size="sm" />
                    </button>
                    <button style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#64748b', padding: 2 }} title="Plus d'actions">
                      <Icon name="more" size="sm" />
                    </button>
                  </div>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 12, fontSize: 12, color: '#64748b' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <span>Voir</span>
          <select style={{ fontSize: 12, padding: '2px 6px' }}><option>25</option></select>
          <span>éléments</span>
        </div>
        <span>Page 1 sur 1 {'\u2014'} {filtered.length} élément(s)</span>
      </div>

      {/* Modal Réembaucher */}
      {showReembauche && (
        <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.4)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000 }}>
          <div style={{ background: '#fff', borderRadius: 8, padding: 24, maxWidth: 600, width: '90%' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
              <h3 style={{ margin: 0, fontSize: 16, fontWeight: 600 }}>Réembaucher un salarié</h3>
              <button onClick={() => setShowReembauche(false)} style={{ background: 'none', border: 'none', fontSize: 18, cursor: 'pointer' }}>{'\u2715'}</button>
            </div>
            <p style={{ fontSize: 13, color: '#475569', marginBottom: 16 }}>Sélectionnez le salarié à réembaucher parmi les salariés sortis suivants.</p>
            <table className="wizard-table" style={{ width: '100%' }}>
              <thead><tr><th>Code</th><th>Nom</th><th>Établissement</th><th>Profil</th><th>Statut salarié</th></tr></thead>
              <tbody><tr><td colSpan={5} style={{ textAlign: 'center', padding: 20, color: '#999', fontSize: 13 }}>Aucune donnée</td></tr></tbody>
            </table>
            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 8, marginTop: 16 }}>
              <button disabled style={{ background: '#e2e8f0', color: '#94a3b8', border: 'none', borderRadius: 4, padding: '6px 14px', fontSize: 14 }}>Réembaucher</button>
              <button onClick={() => setShowReembauche(false)} style={{ background: '#fff', color: '#00815d', border: '1px solid #00815d', borderRadius: 4, padding: '6px 14px', fontSize: 14, cursor: 'pointer' }}>Annuler</button>
            </div>
          </div>
        </div>
      )}

      {/* Modal Import taux PAS */}
      {showImportPas && (
        <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.4)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000 }}>
          <div style={{ background: '#fff', borderRadius: 8, padding: 24, maxWidth: 500, width: '90%' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <h3 style={{ margin: 0, fontSize: 16, fontWeight: 600 }}>Importation des taux de prélèvement à la source</h3>
                <Icon name="info" size="sm" style={{ cursor: 'pointer' }} />
              </div>
              <button onClick={() => setShowImportPas(false)} style={{ background: 'none', border: 'none', fontSize: 18, cursor: 'pointer' }}>{'\u2715'}</button>
            </div>
            <p style={{ fontSize: 13, color: '#475569', marginBottom: 16 }}>
              Importez les taux nominatifs du prélèvement à la source de vos salariés à partir du fichier .xml (DGFIP) disponible sur le tableau de bord de votre compte Net-entreprises.
            </p>
            <div className="wizard-form-group" style={{ marginBottom: 12 }}>
              <label style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 13 }}>
                Date de mise à disposition
                <Icon name="info" size="sm" style={{ cursor: 'pointer' }} />
              </label>
              <input type="date" style={{ fontSize: 13 }} />
            </div>
            <div className="wizard-form-group" style={{ marginBottom: 16 }}>
              <label style={{ fontSize: 13 }}>Sélectionnez un fichier</label>
              <input type="file" accept=".xml" style={{ fontSize: 13 }} />
            </div>
            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 8 }}>
              <button disabled style={{ background: '#e2e8f0', color: '#94a3b8', border: 'none', borderRadius: 4, padding: '6px 14px', fontSize: 14 }}>Importer</button>
              <button onClick={() => setShowImportPas(false)} style={{ background: '#fff', color: '#00815d', border: '1px solid #00815d', borderRadius: 4, padding: '6px 14px', fontSize: 14, cursor: 'pointer' }}>Annuler</button>
            </div>
          </div>
        </div>
      )}

      {/* Modal Liste Entrées/Sorties */}
      {showEntreesSorties && (
        <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.4)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000 }}>
          <div style={{ background: '#fff', borderRadius: 8, padding: 24, maxWidth: 450, width: '90%' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
              <h3 style={{ margin: 0, fontSize: 16, fontWeight: 600 }}>Liste des Entrées / Sorties</h3>
              <button onClick={() => setShowEntreesSorties(false)} style={{ background: 'none', border: 'none', fontSize: 18, cursor: 'pointer' }}>{'\u2715'}</button>
            </div>
            <p style={{ fontSize: 13, color: '#475569', marginBottom: 12 }}>Exclure les salariés dont la date de sortie est antérieure à :</p>
            <div className="wizard-form-group" style={{ marginBottom: 16 }}>
              <input type="date" style={{ fontSize: 13 }} />
            </div>
            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 8 }}>
              <button style={{ background: '#00815d', color: '#fff', border: 'none', borderRadius: 4, padding: '6px 14px', fontSize: 14, cursor: 'pointer' }}>Exporter</button>
              <button onClick={() => setShowEntreesSorties(false)} style={{ background: '#fff', color: '#00815d', border: '1px solid #00815d', borderRadius: 4, padding: '6px 14px', fontSize: 14, cursor: 'pointer' }}>Annuler</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default SalariesListPage;
