import React, { useState } from 'react';

function DonneesContactsUrgence({ contacts = [], employes = [] }) {
  const [filtre, setFiltre] = useState('avec');

  const getEmployeNom = (employeId) => {
    const emp = employes.find(e => e.id === employeId);
    if (!emp) return 'Inconnu';
    return `${emp.prenom || ''} ${(emp.nom || '').toUpperCase()}`;
  };

  const employesAvecContacts = [...new Set(contacts.map(c => c.employeId))];
  const employesSansContacts = employes.filter(e => !employesAvecContacts.includes(e.id));

  return (
    <div className="rapport-contenu">
      <h2 className="rapport-titre">Contacts d'urgence</h2>
      <p className="rapport-sous-titre">Une liste de toutes les donn&eacute;es de contact d'urgence ajout&eacute;es au syst&egrave;me</p>

      <div className="profil-champ" style={{ maxWidth: 400 }}>
        <label><strong>Afficher</strong></label>
        <select className="rapport-filtre-select" style={{ width: '100%' }} value={filtre} onChange={(e) => setFiltre(e.target.value)}>
          <option value="avec">Employ&eacute;s ayant des contacts d'urgence ({employesAvecContacts.length})</option>
          <option value="sans">Employ&eacute;s sans contacts d'urgence ({employesSansContacts.length})</option>
        </select>
      </div>

      {filtre === 'avec' ? (
        contacts.length === 0 ? (
          <p className="rapport-texte-vide">Il n'y a pas d'employ&eacute;s avec des contacts d'urgence</p>
        ) : (
          <div className="rapport-tableau-wrap">
            <table className="rapport-tableau">
              <thead>
                <tr>
                  <th>Employ&eacute;</th>
                  <th>Contact</th>
                  <th>Relation</th>
                  <th>T&eacute;l&eacute;phone</th>
                  <th>E-mail</th>
                </tr>
              </thead>
              <tbody>
                {contacts.map(c => (
                  <tr key={c.id}>
                    <td>{getEmployeNom(c.employeId)}</td>
                    <td>{c.nom_complet}</td>
                    <td>{c.relation || '-'}</td>
                    <td>{c.tel_portable || c.tel_personnel || '-'}</td>
                    <td>{c.email || '-'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )
      ) : (
        employesSansContacts.length === 0 ? (
          <p className="rapport-texte-vide">Tous les employ&eacute;s ont des contacts d'urgence</p>
        ) : (
          <div className="rapport-tableau-wrap">
            <table className="rapport-tableau">
              <thead>
                <tr>
                  <th>Employ&eacute;</th>
                  <th>E-mail</th>
                </tr>
              </thead>
              <tbody>
                {employesSansContacts.map(e => (
                  <tr key={e.id}>
                    <td>{e.prenom} {(e.nom || '').toUpperCase()}</td>
                    <td>{e.email || '-'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )
      )}
    </div>
  );
}

export default DonneesContactsUrgence;
