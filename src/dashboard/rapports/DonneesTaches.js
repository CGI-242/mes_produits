import React, { useState } from 'react';

function DonneesTaches({ taches = [], employes = [] }) {
  const [onglet, setOnglet] = useState('actif');

  const getEmployeNom = (employeId) => {
    const emp = employes.find(e => e.id === employeId);
    if (!emp) return 'Inconnu';
    return `${emp.prenom || ''} ${(emp.nom || '').toUpperCase()}`;
  };

  const tachesActives = taches.filter(t => t.statut !== 'Terminé');
  const tachesTerminees = taches.filter(t => t.statut === 'Terminé');
  const liste = onglet === 'actif' ? tachesActives : tachesTerminees;

  return (
    <div className="rapport-contenu">
      <h2 className="rapport-titre">T&acirc;ches</h2>
      <div className="rapport-onglets">
        <button className={`rapport-onglet ${onglet === 'actif' ? 'rapport-onglet-actif' : ''}`} onClick={() => setOnglet('actif')}>
          Actif ({tachesActives.length})
        </button>
        <button className={`rapport-onglet ${onglet === 'termine' ? 'rapport-onglet-actif' : ''}`} onClick={() => setOnglet('termine')}>
          Termin&eacute; ({tachesTerminees.length})
        </button>
      </div>
      <div className="rapport-onglet-contenu">
        {liste.length === 0 ? (
          <p className="rapport-texte-vide" style={{ marginTop: 16 }}>Aucune t&acirc;che</p>
        ) : (
          <div className="rapport-tableau-wrap">
            <table className="rapport-tableau">
              <thead>
                <tr>
                  <th>Titre</th>
                  <th>Employ&eacute;</th>
                  <th>Statut</th>
                  <th>&Eacute;ch&eacute;ance</th>
                </tr>
              </thead>
              <tbody>
                {liste.map(t => (
                  <tr key={t.id}>
                    <td>{t.titre}</td>
                    <td>{getEmployeNom(t.employeId)}</td>
                    <td>{t.statut || 'En cours'}</td>
                    <td>{t.date_limite ? new Date(t.date_limite).toLocaleDateString('fr-FR') : '-'}</td>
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

export default DonneesTaches;
