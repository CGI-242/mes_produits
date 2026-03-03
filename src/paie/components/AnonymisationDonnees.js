import React, { useState } from 'react';
import Icon from '../../dashboard/Icon';

const ONGLETS = [
  { id: 'tous', label: 'Tous les salariés' },
  { id: 'presents', label: 'Salariés présents' },
  { id: 'sortis', label: 'Salariés sortis' },
  { id: 'archives', label: 'Salariés archivés' },
];

function AnonymisationDonnees({ salaries = [] }) {
  const [activeTab, setActiveTab] = useState('tous');

  return (
    <div style={{ padding: 24 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 20 }}>
        <h2 style={{ fontSize: 18, fontWeight: 600, margin: 0 }}>Anonymisation des données</h2>
        <Icon name="info" size="sm" style={{ cursor: 'pointer' }} />
      </div>

      {/* Onglets */}
      <div style={{ display: 'flex', gap: 0, marginBottom: 20 }}>
        {ONGLETS.map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            style={{
              padding: '8px 16px',
              fontSize: 13,
              border: '1px solid #d1d5db',
              background: activeTab === tab.id ? '#1e293b' : '#fff',
              color: activeTab === tab.id ? '#fff' : '#334155',
              cursor: 'pointer',
              borderRadius: 0,
              marginLeft: tab.id !== 'tous' ? -1 : 0,
            }}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <table className="wizard-table" style={{ width: '100%' }}>
        <thead>
          <tr>
            <th style={{ width: 70 }}>Code</th>
            <th>Nom et prénom</th>
            <th>N° de Sécurité Sociale</th>
            <th>Établissement</th>
            <th>Date d'entrée</th>
            <th>Date de sortie</th>
            <th style={{ width: 60 }}>Édition</th>
            <th style={{ width: 100 }}>Anonymisable</th>
            <th style={{ width: 80 }}>Demande</th>
          </tr>
        </thead>
        <tbody>
          {salaries.length === 0 ? (
            <tr>
              <td colSpan={9} style={{ textAlign: 'center', padding: 30, color: '#999', fontSize: 13 }}>Aucune donnée</td>
            </tr>
          ) : (
            salaries.map((s, i) => (
              <tr key={i}>
                <td style={{ fontSize: 13 }}>{s.code || String(i + 1).padStart(4, '0')}</td>
                <td style={{ fontSize: 13 }}>{s.nom} {s.prenom}</td>
                <td style={{ fontSize: 13 }}>{s.num_ss || ''}</td>
                <td style={{ fontSize: 13 }}>{s.etablissement_nom || ''}</td>
                <td style={{ fontSize: 13 }}>{s.date_embauche || ''}</td>
                <td style={{ fontSize: 13 }}>{s.date_sortie || '—'}</td>
                <td style={{ textAlign: 'center' }}>
                  <Icon name="print" size="sm" style={{ cursor: 'pointer', color: '#64748b' }} />
                </td>
                <td>
                  <select style={{ fontSize: 12, border: '1px solid #e2e8f0', borderRadius: 3, padding: '2px 6px' }}>
                    <option>Tous</option>
                    <option>Oui</option>
                    <option>Non</option>
                  </select>
                </td>
                <td style={{ textAlign: 'center' }}>
                  <Icon name="settings" size="sm" style={{ cursor: 'pointer', color: '#64748b' }} />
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
        <span>Page 1 sur 1 — {salaries.length} élément(s)</span>
      </div>
    </div>
  );
}

export default AnonymisationDonnees;
