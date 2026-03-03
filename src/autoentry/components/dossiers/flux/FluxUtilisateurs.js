import React, { useState } from 'react';
import Icon from '../../../../dashboard/Icon';
import { ROLES_UTILISATEUR } from '../../../AutoEntryData';

function FluxUtilisateurs({ fluxId }) {
  const [utilisateurs] = useState([]);

  const getRoleLabel = (role) => {
    const found = ROLES_UTILISATEUR.find(r => r.value === role);
    return found ? found.label : role;
  };

  return (
    <div className="ae-flux-utilisateurs">
      <div className="ae-flux-toolbar">
        <div className="ae-flux-search">
          <Icon name="search" size="sm" />
          <input
            type="text"
            placeholder="Rechercher un utilisateur..."
            className="ae-input ae-input-search"
          />
        </div>
      </div>

      {utilisateurs.length === 0 ? (
        <div className="ae-empty-state">
          <Icon name="people" size="lg" color="gray" />
          <h3>Aucun utilisateur</h3>
          <p>Les utilisateurs ayant accès à ce flux apparaîtront ici.</p>
        </div>
      ) : (
        <table className="ae-table">
          <thead>
            <tr>
              <th>Nom</th>
              <th>E-mail</th>
              <th>Rôle</th>
              <th>Dernier accès</th>
            </tr>
          </thead>
          <tbody>
            {utilisateurs.map(u => (
              <tr key={u.id}>
                <td>{u.prenom} {u.nom}</td>
                <td>{u.email}</td>
                <td>{getRoleLabel(u.role)}</td>
                <td>{u.dernierAcces || '—'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default FluxUtilisateurs;
