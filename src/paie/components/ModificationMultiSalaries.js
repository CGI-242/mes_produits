import React, { useState } from 'react';

function ModificationMultiSalaries({ salaries = [] }) {
  const [emploiFilter, setEmploiFilter] = useState('');

  return (
    <div style={{ padding: 24 }}>
      <h2 style={{ fontSize: 18, fontWeight: 600, marginBottom: 16 }}>Modification multi-salariés</h2>

      <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 20 }}>
        <label style={{ fontSize: 13, fontWeight: 500 }}>Emploi :</label>
        <select
          value={emploiFilter}
          onChange={e => setEmploiFilter(e.target.value)}
          style={{ fontSize: 13, padding: '6px 10px', borderRadius: 4, border: '1px solid #d1d5db', minWidth: 200 }}
        >
          <option value="">Tous</option>
        </select>
      </div>

      <div style={{ overflowX: 'auto' }}>
        <table className="wizard-table" style={{ width: '100%', minWidth: 1000 }}>
          <thead>
            <tr>
              <th style={{ width: 70 }}>Code</th>
              <th>Nom</th>
              <th>Profil</th>
              <th>Fin période d'essai</th>
              <th>Date fin prévisionnelle</th>
              <th>Emploi</th>
              <th>Qualification</th>
              <th>Aménagement</th>
              <th>Droit local Moselle</th>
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
                  <td style={{ fontSize: 13 }}>{s.profil || ''}</td>
                  <td><input type="date" style={{ fontSize: 12, border: '1px solid #e2e8f0', borderRadius: 3, padding: '3px 6px' }} /></td>
                  <td><input type="date" style={{ fontSize: 12, border: '1px solid #e2e8f0', borderRadius: 3, padding: '3px 6px' }} /></td>
                  <td><input type="text" style={{ fontSize: 12, border: '1px solid #e2e8f0', borderRadius: 3, padding: '3px 6px', width: 120 }} /></td>
                  <td style={{ fontSize: 13 }}>{s.qualification || ''}</td>
                  <td><input type="text" style={{ fontSize: 12, border: '1px solid #e2e8f0', borderRadius: 3, padding: '3px 6px', width: 100 }} /></td>
                  <td style={{ textAlign: 'center' }}><input type="checkbox" /></td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 8, marginTop: 16 }}>
        <button disabled style={{ background: '#e2e8f0', color: '#94a3b8', border: 'none', borderRadius: 4, padding: '8px 16px', fontSize: 13 }}>Enregistrer</button>
        <button style={{ background: '#00815d', color: '#fff', border: 'none', borderRadius: 4, padding: '8px 16px', fontSize: 13, cursor: 'pointer' }}>Annuler les salaires</button>
      </div>
    </div>
  );
}

export default ModificationMultiSalaries;
