import React, { useState } from 'react';

function DonneesFormation({ formations = [], employes = [] }) {
  const [onglet, setOnglet] = useState('attente');

  const getEmployeNom = (employeId) => {
    const emp = employes.find(e => e.id === employeId);
    if (!emp) return 'Inconnu';
    return `${emp.prenom || ''} ${(emp.nom || '').toUpperCase()}`;
  };

  // All formations go to "En attente" by default since we don't track approval status
  const attente = formations;
  const prochain = [];
  const termine = [];

  const liste = onglet === 'attente' ? attente : onglet === 'prochain' ? prochain : termine;

  return (
    <div className="rapport-contenu">
      <h2 className="rapport-titre">Formation</h2>
      <div className="rapport-onglets">
        <button className={`rapport-onglet ${onglet === 'attente' ? 'rapport-onglet-actif' : ''}`} onClick={() => setOnglet('attente')}>
          En attente d'approbation ({attente.length})
        </button>
        <button className={`rapport-onglet ${onglet === 'prochain' ? 'rapport-onglet-actif' : ''}`} onClick={() => setOnglet('prochain')}>
          Prochain ({prochain.length})
        </button>
        <button className={`rapport-onglet ${onglet === 'termine' ? 'rapport-onglet-actif' : ''}`} onClick={() => setOnglet('termine')}>
          Termin&eacute; ({termine.length})
        </button>
      </div>
      <div className="rapport-onglet-contenu">
        {liste.length === 0 ? (
          <p className="rapport-texte-vide" style={{ marginTop: 16 }}>Aucune formation</p>
        ) : (
          <div className="rapport-tableau-wrap">
            <table className="rapport-tableau">
              <thead>
                <tr>
                  <th>Nom</th>
                  <th>Employ&eacute;</th>
                  <th>Format</th>
                  <th>&Eacute;ch&eacute;ance</th>
                </tr>
              </thead>
              <tbody>
                {liste.map(f => (
                  <tr key={f.id}>
                    <td>{f.nom}</td>
                    <td>{getEmployeNom(f.employeId)}</td>
                    <td>{f.format || '-'}</td>
                    <td>{f.date_echeance ? new Date(f.date_echeance).toLocaleDateString('fr-FR') : '-'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

export default DonneesFormation;
