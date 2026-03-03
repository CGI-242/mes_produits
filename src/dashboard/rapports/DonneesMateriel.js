import React from 'react';

function DonneesMateriel({ materiels = [], employes = [] }) {
  const getEmployeNom = (employeId) => {
    const emp = employes.find(e => e.id === employeId);
    if (!emp) return 'Inconnu';
    return `${emp.prenom || ''} ${(emp.nom || '').toUpperCase()}`;
  };

  return (
    <div className="rapport-contenu">
      <h2 className="rapport-titre">Mat&eacute;riel</h2>
      {materiels.length === 0 ? (
        <p className="rapport-texte-vide">Actuellement, aucun appareil n'a &eacute;t&eacute; cr&eacute;&eacute;.</p>
      ) : (
        <div className="rapport-tableau-wrap">
          <table className="rapport-tableau">
            <thead>
              <tr>
                <th>Nom</th>
                <th>Cat&eacute;gorie</th>
                <th>N&deg; de s&eacute;rie</th>
                <th>Employ&eacute;</th>
                <th>Date</th>
              </tr>
            </thead>
            <tbody>
              {materiels.map(m => (
                <tr key={m.id}>
                  <td>{m.nom}</td>
                  <td>{m.categorie || '-'}</td>
                  <td>{m.numero_serie || '-'}</td>
                  <td>{getEmployeNom(m.employeId)}</td>
                  <td>{m.date ? new Date(m.date).toLocaleDateString('fr-FR') : '-'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default DonneesMateriel;
