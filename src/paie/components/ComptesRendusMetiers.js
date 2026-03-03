import React, { useState } from 'react';
import Icon from '../../dashboard/Icon';

const COLUMNS = [
  'Identifiant CRM',
  'SIRET',
  "Date d'import",
  'Date de mise à disposition',
  "Type d'import",
];

const thStyle = {
  background: '#1a3c34',
  color: '#fff',
  padding: '10px 12px',
  fontSize: 13,
  fontWeight: 600,
  textAlign: 'left',
  whiteSpace: 'nowrap',
};

const filterCellStyle = { padding: '6px 8px', background: '#f1f5f0' };

const searchInputStyle = {
  border: '1px solid #d1d5db',
  padding: '6px 8px',
  fontSize: 13,
  width: '100%',
  borderRadius: 3,
  background: '#fff',
  boxSizing: 'border-box',
};

function CrmTable({ periodeDu, setPeriodeDu, periodeAu, setPeriodeAu }) {
  const [pageSize, setPageSize] = useState(25);
  const [filters, setFilters] = useState({
    identifiant: '',
    siret: '',
    dateImport: '',
    dateMiseDisposition: '',
    typeImport: '',
  });

  const filterKeys = ['identifiant', 'siret', 'dateImport', 'dateMiseDisposition', 'typeImport'];

  const updateFilter = (key, value) =>
    setFilters((prev) => ({ ...prev, [key]: value }));

  return (
    <div>
      {/* Periode */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 16 }}>
        <span style={{ fontSize: 13, fontWeight: 500, color: '#374151' }}>Periode :</span>
        <div style={{ position: 'relative', display: 'inline-flex', alignItems: 'center' }}>
          <input
            type="date"
            value={periodeDu}
            onChange={(e) => setPeriodeDu(e.target.value)}
            style={{
              padding: '6px 10px',
              fontSize: 13,
              border: '1px solid #d1d5db',
              borderRadius: 3,
              background: '#fff',
            }}
          />
        </div>
        <span style={{ fontSize: 13, color: '#374151' }}>au</span>
        <div style={{ position: 'relative', display: 'inline-flex', alignItems: 'center' }}>
          <input
            type="date"
            value={periodeAu}
            onChange={(e) => setPeriodeAu(e.target.value)}
            style={{
              padding: '6px 10px',
              fontSize: 13,
              border: '1px solid #d1d5db',
              borderRadius: 3,
              background: '#fff',
            }}
          />
        </div>
      </div>

      {/* Table */}
      <div style={{ overflowX: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr>
              {COLUMNS.map((col) => (
                <th key={col} style={thStyle}>
                  {col}
                </th>
              ))}
              <th style={{ ...thStyle, width: 40 }}></th>
            </tr>
            <tr>
              {filterKeys.map((key) => (
                <td key={key} style={filterCellStyle}>
                  <div style={{ position: 'relative' }}>
                    <input
                      type="text"
                      value={filters[key]}
                      onChange={(e) => updateFilter(key, e.target.value)}
                      style={searchInputStyle}
                    />
                    <Icon
                      name="search"
                      size="sm"
                      style={{
                        position: 'absolute',
                        right: 8,
                        top: '50%',
                        transform: 'translateY(-50%)',
                        color: '#94a3b8',
                        pointerEvents: 'none',
                      }}
                    />
                  </div>
                </td>
              ))}
              <td style={filterCellStyle}></td>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td
                colSpan={6}
                style={{
                  textAlign: 'center',
                  padding: 20,
                  fontSize: 13,
                  color: '#6b7280',
                }}
              >
                Aucune donnee
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '10px 0',
          fontSize: 13,
          color: '#374151',
        }}
      >
        <span>
          Voir{' '}
          <select
            value={pageSize}
            onChange={(e) => setPageSize(Number(e.target.value))}
            style={{
              padding: '2px 4px',
              fontSize: 13,
              borderRadius: 3,
              border: '1px solid #d1d5db',
            }}
          >
            <option value={25}>25</option>
            <option value={50}>50</option>
          </select>{' '}
          elements
        </span>
        <span>
          Page{' '}
          <input
            type="text"
            value="0"
            readOnly
            style={{
              width: 30,
              textAlign: 'center',
              padding: '2px 4px',
              fontSize: 13,
              border: '1px solid #d1d5db',
              borderRadius: 3,
            }}
          />{' '}
          sur 0
        </span>
        <span>0 elements</span>
      </div>
    </div>
  );
}

export default function ComptesRendusMetiers() {
  const [expandedSections, setExpandedSections] = useState([]);
  const [periodeDu1, setPeriodeDu1] = useState('2026-02-01');
  const [periodeAu1, setPeriodeAu1] = useState('2026-02-28');
  const [periodeDu2, setPeriodeDu2] = useState('2026-02-01');
  const [periodeAu2, setPeriodeAu2] = useState('2026-02-28');

  const toggleSection = (sectionId) => {
    setExpandedSections((prev) =>
      prev.includes(sectionId)
        ? prev.filter((id) => id !== sectionId)
        : [...prev, sectionId]
    );
  };

  const isExpanded = (sectionId) => expandedSections.includes(sectionId);

  const sections = [
    {
      id: 'taux_at',
      title: 'Taux accident du travail',
      periodeDu: periodeDu1,
      setPeriodeDu: setPeriodeDu1,
      periodeAu: periodeAu1,
      setPeriodeAu: setPeriodeAu1,
    },
    {
      id: 'taux_pas',
      title: 'Prelevement a la source',
      periodeDu: periodeDu2,
      setPeriodeDu: setPeriodeDu2,
      periodeAu: periodeAu2,
      setPeriodeAu: setPeriodeAu2,
    },
  ];

  return (
    <div style={{ padding: 24 }}>
      {/* Title */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
        <h2 style={{ fontSize: 20, fontWeight: 700, margin: 0 }}>
          Comptes rendus metiers (CRM)
        </h2>
        <Icon name="info" size="sm" style={{ cursor: 'pointer', color: '#00815d' }} />
      </div>

      <hr
        style={{
          border: 'none',
          borderTop: '1px solid #e2e5ea',
          margin: '16px 0 24px',
        }}
      />

      {/* Accordion sections */}
      {sections.map((section) => {
        const expanded = isExpanded(section.id);
        return (
          <div
            key={section.id}
            style={{
              marginBottom: 12,
              border: expanded ? '2px solid #d4a843' : 'none',
              borderBottom: expanded ? '2px solid #d4a843' : '1px solid #e2e5ea',
              borderRadius: expanded ? 4 : 0,
              overflow: 'hidden',
            }}
          >
            {/* Section header */}
            <div
              onClick={() => toggleSection(section.id)}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: expanded ? 16 : '12px 0',
                background: expanded ? '#f5f5f5' : 'transparent',
                cursor: 'pointer',
                userSelect: 'none',
              }}
            >
              <span style={{ fontSize: 15, fontWeight: 600, color: '#1a3c34' }}>
                {section.title}
              </span>
              <span
                style={{
                  fontSize: 18,
                  fontWeight: 700,
                  color: '#1a3c34',
                  transform: expanded ? 'rotate(180deg)' : 'rotate(0deg)',
                  transition: 'transform 0.2s ease',
                  display: 'inline-block',
                }}
              >
                &#8744;
              </span>
            </div>

            {/* Section content */}
            {expanded && (
              <div style={{ padding: '0 16px 16px' }}>
                <CrmTable
                  periodeDu={section.periodeDu}
                  setPeriodeDu={section.setPeriodeDu}
                  periodeAu={section.periodeAu}
                  setPeriodeAu={section.setPeriodeAu}
                />
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
