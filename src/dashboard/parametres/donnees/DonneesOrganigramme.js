import React, { useState } from 'react';

function DonneesOrganigramme({ employes }) {
  const employesList = employes || [];
  const [editingId, setEditingId] = useState(null);
  const [editingResponsable, setEditingResponsable] = useState('');

  const startEdit = (e) => {
    setEditingId(e.id);
    setEditingResponsable(e.responsable || '');
  };

  const confirmEdit = () => {
    const emp = employesList.find(e => e.id === editingId);
    if (emp) {
      emp.responsable = editingResponsable || null;
    }
    setEditingId(null);
    setEditingResponsable('');
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditingResponsable('');
  };

  return (
    <div>
      <h2>Organigramme</h2>
      <p className="settings-description">
        L'organigramme est automatiquement construit en fonction de la structure hiérarchique. Voici une liste de tous les employés et de leurs responsables directs
      </p>
      <div className="settings-filter-row">
        <div className="settings-form-group" style={{ marginBottom: 0 }}>
          <label style={{ fontSize: '13px' }}>Équipe</label>
          <select className="settings-select" style={{ maxWidth: '150px' }}><option>Tous</option></select>
        </div>
        <div className="settings-form-group" style={{ marginBottom: 0 }}>
          <label style={{ fontSize: '13px' }}>Emplacement</label>
          <select className="settings-select" style={{ maxWidth: '150px' }}><option>Tous</option></select>
        </div>
      </div>
      <table className="settings-table">
        <thead>
          <tr><th>Employé</th><th>Responsable direct</th><th>Actions</th></tr>
        </thead>
        <tbody>
          {employesList.map(e => {
            const initiales = (e.prenom ? e.prenom[0] : '') + (e.nom ? e.nom[0] : '');
            return (
              <tr key={e.id}>
                <td>
                  <div className="settings-employee-row">
                    <span className="settings-avatar green">{initiales}</span>
                    {e.prenom} {e.nom}
                  </div>
                </td>
                <td>
                  {editingId === e.id ? (
                    <select className="settings-select" value={editingResponsable} onChange={ev => setEditingResponsable(ev.target.value)} style={{ maxWidth: '200px' }}>
                      <option value="">-- Aucun --</option>
                      {employesList.filter(emp => emp.id !== e.id).map(emp => (
                        <option key={emp.id} value={`${emp.prenom} ${emp.nom}`}>{emp.prenom} {emp.nom}</option>
                      ))}
                    </select>
                  ) : (
                    e.responsable && (
                      <div className="settings-employee-row">
                        <span className="settings-avatar red">{e.responsable.split(' ').map(n => n[0]).join('')}</span>
                        {e.responsable}
                      </div>
                    )
                  )}
                </td>
                <td>
                  {editingId === e.id ? (
                    <>
                      <button className="action-btn" onClick={confirmEdit} title="Confirmer">&#10003;</button>
                      <button className="action-btn" onClick={cancelEdit} title="Annuler">&#10005;</button>
                    </>
                  ) : (
                    <button className="action-btn" onClick={() => startEdit(e)}><span className="cicon cicon-pencil"></span></button>
                  )}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
      <button className="settings-export-btn"><span className="cicon cicon-export"></span> Exporter</button>
    </div>
  );
}

export default DonneesOrganigramme;
