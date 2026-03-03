import React, { useState } from 'react';
import Icon from '../../../dashboard/Icon';
import { ROLES_UTILISATEUR } from '../../AutoEntryData';
import AjoutUtilisateur from './AjoutUtilisateur';

function UtilisateursListe({ onToast }) {
  const [utilisateurs, setUtilisateurs] = useState([]);
  const [showAjout, setShowAjout] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  const getRoleLabel = (role) => {
    const found = ROLES_UTILISATEUR.find(r => r.value === role);
    return found ? found.label : role;
  };

  const filtered = utilisateurs.filter(u =>
    `${u.prenom} ${u.nom}`.toLowerCase().includes(searchTerm.toLowerCase()) ||
    u.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleAjouter = (newUser) => {
    setUtilisateurs(prev => [...prev, { ...newUser, id: Date.now(), actif: true, dateAjout: new Date().toLocaleDateString('fr-FR'), dernierAcces: '—' }]);
    setShowAjout(false);
    if (onToast) onToast('Utilisateur ajouté');
  };

  const handleToggleActif = (id) => {
    setUtilisateurs(prev => prev.map(u => u.id === id ? { ...u, actif: !u.actif } : u));
  };

  const handleSupprimer = (id) => {
    setUtilisateurs(prev => prev.filter(u => u.id !== id));
    if (onToast) onToast('Utilisateur supprimé');
  };

  return (
    <div className="ae-utilisateurs">
      <div className="ae-page-header">
        <h2>Utilisateurs</h2>
        <button className="ae-btn-primary" onClick={() => setShowAjout(true)}>
          <Icon name="plus" color="white" size="sm" /> Ajouter un utilisateur
        </button>
      </div>

      {showAjout && (
        <AjoutUtilisateur
          onSubmit={handleAjouter}
          onCancel={() => setShowAjout(false)}
        />
      )}

      <div className="ae-flux-toolbar">
        <div className="ae-flux-search">
          <Icon name="search" size="sm" />
          <input
            type="text"
            placeholder="Rechercher un utilisateur..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="ae-input ae-input-search"
          />
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="ae-empty-state">
          <Icon name="people" size="lg" color="gray" />
          <h3>Aucun utilisateur</h3>
          <p>Ajoutez des utilisateurs pour leur donner accès au module Automatisation.</p>
          <button className="ae-btn-primary" onClick={() => setShowAjout(true)}>
            Ajouter un utilisateur
          </button>
        </div>
      ) : (
        <table className="ae-table">
          <thead>
            <tr>
              <th>Nom</th>
              <th>E-mail</th>
              <th>Rôle</th>
              <th>Date d'ajout</th>
              <th>Dernier accès</th>
              <th style={{ width: 80, textAlign: 'center' }}>Actif</th>
              <th style={{ width: 60 }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map(u => (
              <tr key={u.id}>
                <td><strong>{u.prenom} {u.nom}</strong></td>
                <td>{u.email}</td>
                <td>{getRoleLabel(u.role)}</td>
                <td>{u.dateAjout}</td>
                <td>{u.dernierAcces}</td>
                <td style={{ textAlign: 'center' }}>
                  <label className="ae-switch ae-switch-sm">
                    <input
                      type="checkbox"
                      checked={u.actif}
                      onChange={() => handleToggleActif(u.id)}
                    />
                    <span className="ae-switch-slider"></span>
                  </label>
                </td>
                <td>
                  <button className="ae-btn-icon" onClick={() => handleSupprimer(u.id)}>
                    <Icon name="trash" size="sm" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default UtilisateursListe;
