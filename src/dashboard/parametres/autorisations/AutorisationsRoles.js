import React from 'react';
import useSettings from '../../../hooks/useSettings';

const ROLES = [
  { id: 1, nom: 'Administrateur des annonces', description: 'Ce rôle fournit toutes les autorisations de fonctionnalité et de configuration liées aux annonces.', canDelete: true },
  { id: 2, nom: 'Administrateur du matériel', description: 'Ce rôle donne accès à la configuration, à la gestion et aux rapports du matériel.', canDelete: true },
  { id: 3, nom: 'Responsable direct', description: 'Ce rôle fournit un accès supplémentaire pour les utilisateurs qui ont des subordonnés directs.', canDelete: false },
  { id: 4, nom: 'Employé', description: 'Ce rôle fournit un accès limité à la fonctionnalité Product. Il est créé par défaut et ne peut pas être supprimé.', canDelete: false },
  { id: 5, nom: 'Administrateur des employés', description: 'Ce rôle fournit un accès complet à la fonctionnalité Product. Il est créé par défaut et ne peut être ni modifié ni supprimé.', canDelete: false },
  { id: 6, nom: 'Administrateur de signature électronique', description: 'Ce rôle donne accès à toutes les fonctionnalités liées aux documents à signer.', canDelete: true },
  { id: 7, nom: 'Administrateur des paramètres', description: 'Ce rôle donne accès à la fonctionnalité de gestion des paramètres de l\'entreprise dans Product.', canDelete: false },
  { id: 8, nom: 'Administrateur des abonnements', description: 'Ce rôle donne accès à la fonctionnalité de gestion des comptes et des abonnements.', canDelete: false },
  { id: 9, nom: "Responsable d'équipe", description: 'Ce rôle fournit un accès supplémentaire concernant les employés d\'une équipe.', canDelete: false },
  { id: 10, nom: 'Administrateur des formations', description: 'Ce rôle donne accès aux rapports de formation.', canDelete: true },
];

function AutorisationsRoles({ cabinetId }) {
  const { data, setData, loading, saving, save } = useSettings('autorisations-roles', cabinetId, { roles: ROLES });

  const handleDelete = async (id) => {
    const role = data.roles.find(r => r.id === id);
    if (!role || !role.canDelete) return;
    const updated = { ...data, roles: data.roles.filter(r => r.id !== id) };
    setData(updated);
    await save(updated);
  };

  if (loading) {
    return <div className="settings-loading">Chargement...</div>;
  }

  return (
    <div>
      <h2>Rôles</h2>
      <p className="settings-description">Créez des rôles et attribuez-les à vos employés. Pour modifier les autorisations de ces rôles, accédez à la section « Autorisations ».</p>
      <button className="settings-add-btn">+ Ajouter un rôle</button>
      <table className="settings-table">
        <thead>
          <tr><th>Rôle</th><th>Description</th><th>Actions</th></tr>
        </thead>
        <tbody>
          {data.roles.map(r => (
            <tr key={r.id}>
              <td style={{ fontWeight: 600 }}>{r.nom}</td>
              <td style={{ fontSize: '13px', color: '#666' }}>{r.description}</td>
              <td>
                <button className="action-btn"><span className="cicon cicon-pencil"></span></button>
                <button className="action-btn"><span className="cicon cicon-document"></span></button>
                {r.canDelete && (
                  <button className="action-btn delete" onClick={() => handleDelete(r.id)} disabled={saving}>
                    <span className="cicon cicon-trash"></span>
                  </button>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default AutorisationsRoles;
