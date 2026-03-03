import React, { useState } from 'react';
import Icon from '../../dashboard/Icon';

function DocumentsSalarie({ salaries = [] }) {
  const [selectedSalarie, setSelectedSalarie] = useState(salaries.length > 0 ? '0' : '');

  return (
    <div style={{ padding: 24 }}>
      <h2 style={{ fontSize: 18, fontWeight: 600, marginBottom: 16 }}>Documents du salarié</h2>

      <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 20 }}>
        <label style={{ fontSize: 13, fontWeight: 500 }}>Salarié :</label>
        <select
          value={selectedSalarie}
          onChange={e => setSelectedSalarie(e.target.value)}
          style={{ fontSize: 13, padding: '6px 10px', borderRadius: 4, border: '1px solid #d1d5db', minWidth: 250 }}
        >
          <option value="">Sélectionnez...</option>
          {salaries.map((s, i) => (
            <option key={i} value={String(i)}>
              {String(i + 1).padStart(4, '0')} - {s.nom} {s.prenom}
            </option>
          ))}
        </select>
      </div>

      {/* Historique des documents fusionnés */}
      <div style={{ marginBottom: 24 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <h3 style={{ fontSize: 15, fontWeight: 600, margin: 0 }}>Historique des documents fusionnés</h3>
            <Icon name="info" size="sm" style={{ cursor: 'pointer' }} />
          </div>
          <div style={{ display: 'flex', gap: 8 }}>
            <button style={{ background: '#00815d', color: '#fff', border: 'none', borderRadius: 4, padding: '6px 14px', fontSize: 13, cursor: 'pointer' }}>
              Générer
            </button>
            <button style={{ background: '#00815d', color: '#fff', border: 'none', borderRadius: 4, padding: '6px 14px', fontSize: 13, cursor: 'pointer' }}>
              + Ajouter un document
            </button>
          </div>
        </div>

        <div style={{ background: '#e8f4fd', border: '1px solid #b6d4fe', borderRadius: 6, padding: '10px 16px', marginBottom: 12, fontSize: 13, color: '#334155' }}>
          <Icon name="info" size="sm" style={{ color: '#0d6efd', marginRight: 8 }} />
          Le bouton Générer vous permet de créer des documents pour une sélection de salariés à partir des modèles livrés par défaut ou de vos propres modèles personnalisés.
        </div>

        <div style={{ background: '#fff8e1', border: '1px solid #ffe082', borderRadius: 6, padding: '10px 16px', marginBottom: 12, fontSize: 13, color: '#92400e' }}>
          <Icon name="warning" size="sm" style={{ color: '#f59e0b', marginRight: 8 }} />
          Les documents mis à disposition sont des documents types. Il convient de prendre conseil auprès d'un professionnel pour s'assurer de l'adéquation du document à la situation donnée du client (ou du salarié).
        </div>

        <table className="wizard-table" style={{ width: '100%' }}>
          <thead>
            <tr>
              <th>Nom</th>
              <th>Catégories</th>
              <th>Date de génération</th>
              <th>Généré par</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td colSpan={4} style={{ textAlign: 'center', padding: 20, color: '#999', fontSize: 13 }}>Aucune donnée</td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* Documents de paie */}
      <div>
        <h3 style={{ fontSize: 15, fontWeight: 600, marginBottom: 12 }}>Documents de paie</h3>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
          {['Contrat de travail', 'Fiche DPAE', 'Courrier annuel DIF'].map(doc => (
            <a key={doc} href="#doc" onClick={e => e.preventDefault()} style={{ fontSize: 13, color: '#00815d', textDecoration: 'underline', cursor: 'pointer' }}>
              {doc}
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}

export default DocumentsSalarie;
