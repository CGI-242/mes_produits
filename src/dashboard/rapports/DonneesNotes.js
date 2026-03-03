import React from 'react';

function DonneesNotes({ notes = [], employes = [] }) {
  const getEmployeNom = (employeId) => {
    const emp = employes.find(e => e.id === employeId);
    if (!emp) return 'Inconnu';
    return `${emp.prenom || ''} ${(emp.nom || '').toUpperCase()}`;
  };

  return (
    <div className="rapport-contenu">
      <h2 className="rapport-titre">Notes</h2>
      {notes.length === 0 ? (
        <p className="rapport-texte-vide">Aucune note ajout&eacute;e</p>
      ) : (
        <div className="rapport-tableau-wrap">
          <table className="rapport-tableau">
            <thead>
              <tr>
                <th>Titre</th>
                <th>Employ&eacute;</th>
                <th>Date</th>
                <th>Pi&egrave;ce jointe</th>
              </tr>
            </thead>
            <tbody>
              {notes.map(n => (
                <tr key={n.id}>
                  <td>{n.titre || 'Sans titre'}</td>
                  <td>{getEmployeNom(n.employeId)}</td>
                  <td>{n.date || '-'}</td>
                  <td>{n.fichier || '-'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default DonneesNotes;
