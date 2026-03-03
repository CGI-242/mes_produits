import React, { useState } from 'react';
import Icon from '../../dashboard/Icon';

function DeclarationsPage() {
  const [expandedSections, setExpandedSections] = useState(['suivi']);
  const [dateDebut, setDateDebut] = useState('2026-02-04T00:00');
  const [dateFin, setDateFin] = useState('2026-02-19T23:59');
  const [typeFilter, setTypeFilter] = useState('toutes');
  const [expandedDucs, setExpandedDucs] = useState(['mensuelles']);

  const toggleSection = (id) => {
    setExpandedSections(prev =>
      prev.includes(id) ? prev.filter(s => s !== id) : [...prev, id]
    );
  };

  const toggleDucs = (id) => {
    setExpandedDucs(prev =>
      prev.includes(id) ? prev.filter(s => s !== id) : [...prev, id]
    );
  };

  const isExpanded = (id) => expandedSections.includes(id);

  const sectionHeaderStyle = {
    display: 'flex', alignItems: 'center', gap: 8, padding: '14px 0',
    fontSize: 15, fontWeight: 700, cursor: 'pointer', userSelect: 'none',
    borderBottom: '1px solid #e2e5ea', color: '#1a3c34'
  };

  const subSectionStyle = {
    fontSize: 13, color: '#6b7280', cursor: 'pointer', padding: '10px 16px',
    userSelect: 'none'
  };

  return (
    <div style={{ padding: 24 }}>
      <h2 style={{ fontSize: 20, fontWeight: 700, margin: '0 0 20px' }}>Déclarations</h2>

      {/* Suivi des déclarations envoyées */}
      <div style={{ marginBottom: 4 }}>
        <div style={sectionHeaderStyle} onClick={() => toggleSection('suivi')}>
          <span style={{ fontSize: 10, color: '#6b7280' }}>{isExpanded('suivi') ? '▼' : '►'}</span>
          <span>Suivi des déclarations envoyées</span>
        </div>
        {isExpanded('suivi') && (
          <div style={{ padding: '16px 0 24px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 16, flexWrap: 'wrap' }}>
              <input type="datetime-local" value={dateDebut} onChange={e => setDateDebut(e.target.value)}
                style={{ padding: '6px 10px', fontSize: 13, border: '1px solid #d1d5db', borderRadius: 4 }}
              />
              <input type="datetime-local" value={dateFin} onChange={e => setDateFin(e.target.value)}
                style={{ padding: '6px 10px', fontSize: 13, border: '1px solid #d1d5db', borderRadius: 4 }}
              />
              <select value={typeFilter} onChange={e => setTypeFilter(e.target.value)}
                style={{ padding: '6px 10px', fontSize: 13, border: '1px solid #d1d5db', borderRadius: 4, minWidth: 100 }}>
                <option value="toutes">Toutes</option>
              </select>
              <div style={{ marginLeft: 'auto' }}>
                <button style={{
                  padding: '8px 20px', fontSize: 13, fontWeight: 600,
                  color: '#fff', background: '#00815d', border: 'none',
                  borderRadius: 20, cursor: 'pointer'
                }}>
                  Afficher les déclarations
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* DUCS */}
      <div style={{ marginBottom: 4 }}>
        <div style={sectionHeaderStyle} onClick={() => toggleSection('ducs')}>
          <span style={{ fontSize: 10, color: '#6b7280' }}>{isExpanded('ducs') ? '▼' : '►'}</span>
          <span>DUCS ...</span>
        </div>
        {isExpanded('ducs') && (
          <div style={{ padding: '16px 0 24px' }}>
            {/* Warning */}
            <div style={{
              padding: '12px 16px', marginBottom: 20,
              background: '#fef2f2', borderLeft: '4px solid #ef4444',
              borderRadius: 4, fontSize: 13, color: '#374151'
            }}>
              Il n'est plus possible de déposer de DUCS
            </div>

            {/* Sub-accordion: Déclarations mensuelles et trimestrielles */}
            <div style={{ marginLeft: 8 }}>
              <div style={subSectionStyle} onClick={() => toggleDucs('mensuelles')}>
                <span style={{ fontSize: 10, marginRight: 6 }}>{expandedDucs.includes('mensuelles') ? '▼' : '►'}</span>
                Déclarations mensuelles et trimestrielles
              </div>
              {expandedDucs.includes('mensuelles') && (
                <div style={{ padding: '16px 20px', minHeight: 40 }}>
                  {/* Empty content area */}
                  <div style={{ display: 'flex', justifyContent: 'flex-end', alignItems: 'center', gap: 16 }}>
                    <button style={{
                      padding: '6px 20px', fontSize: 13, fontWeight: 500,
                      color: '#00815d', background: '#fff', border: '1px solid #00815d',
                      borderRadius: 20, cursor: 'pointer'
                    }}>
                      Contrôler
                    </button>
                  </div>
                </div>
              )}

              {/* Side link */}
              <div style={{ display: 'flex', justifyContent: 'flex-end', padding: '8px 0', fontSize: 12, color: '#6b7280' }}>
                <span style={{ cursor: 'pointer' }}>Bulletins d'adhésion ...</span>
              </div>

              {/* Sub-accordion: Déclaration annuelle URSSAF */}
              <div style={subSectionStyle} onClick={() => toggleDucs('annuelle')}>
                <span style={{ fontSize: 10, marginRight: 6 }}>{expandedDucs.includes('annuelle') ? '▼' : '►'}</span>
                Déclaration annuelle URSSAF ...
              </div>
              {expandedDucs.includes('annuelle') && (
                <div style={{ padding: '16px 20px', minHeight: 40 }}>
                  {/* Empty */}
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Emetteur (DADSU, AED) */}
      <div style={{ marginBottom: 4 }}>
        <div style={sectionHeaderStyle} onClick={() => toggleSection('emetteur')}>
          <span style={{ fontSize: 10, color: '#6b7280' }}>{isExpanded('emetteur') ? '▼' : '►'}</span>
          <span>Emetteur (DADSU, AED) ...</span>
        </div>
        {isExpanded('emetteur') && (
          <div style={{ padding: '16px 0 24px' }}>
            <a href="#" onClick={e => e.preventDefault()} style={{ fontSize: 13, color: '#00815d', fontWeight: 500 }}>
              Qui est l'emetteur ?
            </a>
          </div>
        )}
      </div>

      {/* DADSU */}
      <div style={{ marginBottom: 4 }}>
        <div style={sectionHeaderStyle} onClick={() => toggleSection('dadsu')}>
          <span style={{ fontSize: 10, color: '#6b7280' }}>{isExpanded('dadsu') ? '▼' : '►'}</span>
          <span>DADSU ...</span>
        </div>
        {isExpanded('dadsu') && (
          <div style={{ padding: '16px 0 24px' }}>
            <p style={{ fontSize: 13, color: '#6b7280' }}>Contenu DADSU à venir.</p>
          </div>
        )}
      </div>

      {/* AED */}
      <div style={{ marginBottom: 4 }}>
        <div style={sectionHeaderStyle} onClick={() => toggleSection('aed')}>
          <span style={{ fontSize: 10, color: '#6b7280' }}>{isExpanded('aed') ? '▼' : '►'}</span>
          <span>AED ...</span>
        </div>
        {isExpanded('aed') && (
          <div style={{ padding: '16px 0 24px' }}>
            <p style={{ fontSize: 13, color: '#6b7280' }}>Contenu AED à venir.</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default DeclarationsPage;
