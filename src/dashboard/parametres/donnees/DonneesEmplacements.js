import React from 'react';

function DonneesEmplacements({ onShowModal }) {
  return (
    <div>
      <h2>Emplacements</h2>
      <p className="settings-description">Ici vous pouvez configurer les emplacements et leur affecter les employés</p>
      <p className="settings-description">Les emplacements ne sont pas liés aux équipes et n'ont pas d'impact sur eux en aucune façon.</p>
      <button className="settings-add-btn" onClick={onShowModal}>+ Ajouter un nouveau</button>
      <table className="settings-table">
        <thead>
          <tr><th>Titre</th><th>Employés</th><th>Actions</th></tr>
        </thead>
        <tbody>
          <tr>
            <td>Aucun emplacement attribué</td>
            <td><span className="settings-link">3</span></td>
            <td></td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}

export default DonneesEmplacements;
