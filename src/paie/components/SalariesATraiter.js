import React from 'react';
import Icon from '../../dashboard/Icon';
import '../Paie.css';

function SalariesATraiter({ salaries = [], onAdd }) {
  return (
    <div style={{ padding: 24 }}>
      <h2 style={{ fontSize: 18, fontWeight: 600, marginBottom: 8 }}>Salari\u00e9s \u00e0 traiter</h2>
      <p style={{ fontSize: 13, color: '#475569', marginBottom: 20, lineHeight: 1.5 }}>
        Ces salari\u00e9s ont \u00e9t\u00e9 cr\u00e9\u00e9s sur votre outil RH et n\u00e9cessitent votre attention afin qu'ils soient ins\u00e9r\u00e9s \u00e0 la liste de vos salari\u00e9s.
      </p>

      <table className="wizard-table" style={{ width: '100%' }}>
        <thead>
          <tr>
            <th style={{ width: 60 }}>Civilit\u00e9</th>
            <th>Nom</th>
            <th>Date d'embauche</th>
            <th>Date de modification</th>
            <th style={{ width: 110 }}>Statut salari\u00e9</th>
            <th style={{ width: 50 }}></th>
          </tr>
        </thead>
        <tbody>
          {salaries.length === 0 ? (
            <tr>
              <td colSpan={6} style={{ textAlign: 'center', padding: 30, color: '#999', fontSize: 13 }}>Aucune donn\u00e9e</td>
            </tr>
          ) : (
            salaries.map((s, i) => (
              <tr key={i}>
                <td style={{ fontSize: 13 }}>{s.civilite === 'Madame' ? 'F' : 'M'}</td>
                <td style={{ fontSize: 13 }}>{s.nom} {s.prenom}</td>
                <td style={{ fontSize: 13 }}>{s.date_embauche || '\u2014'}</td>
                <td style={{ fontSize: 13 }}>{s.date_modification || '\u2014'}</td>
                <td>
                  <span style={{ background: '#dcfce7', color: '#166534', borderRadius: 12, padding: '2px 10px', fontSize: 11, fontWeight: 500 }}>Cr\u00e9\u00e9</span>
                </td>
                <td style={{ textAlign: 'center' }}>
                  <button onClick={() => onAdd && onAdd(s)} style={{ background: '#00815d', color: '#fff', border: 'none', borderRadius: '50%', width: 24, height: 24, cursor: 'pointer', fontSize: 14, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    +
                  </button>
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
          <span>\u00e9l\u00e9ments</span>
        </div>
        <span>Page 1 sur 1 \u2014 {salaries.length} \u00e9l\u00e9ment(s)</span>
      </div>
    </div>
  );
}

export default SalariesATraiter;
