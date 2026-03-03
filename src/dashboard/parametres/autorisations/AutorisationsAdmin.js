import React from 'react';

const COLORS = ['#3498db', '#c0392b', '#27ae60', '#8e44ad', '#e67e22'];

function AutorisationsAdmin({ employes }) {
  const admins = (employes || []).map((emp, i) => {
    const init = (emp.prenom ? emp.prenom[0] : '') + (emp.nom ? emp.nom[0] : '');
    return {
      initiales: init,
      nom: `${emp.prenom || ''} ${emp.nom || ''}`.trim(),
      color: COLORS[i % COLORS.length],
      acces: true,
      ownership: i === 0 ? 'Account owner' : 'Not account owner',
      bulletins: false,
      consulter: true,
    };
  });

  return (
    <div>
      <h2>Autorisations d'administrateur</h2>
      <p className="settings-description">
        Les employés de ce groupe peuvent voir tous les champs, modifier tous les champs, et faire tout ce que le système offre. Soyez prudent lors de l'octroi de ce niveau d'accès !
      </p>
      <div className="settings-info-banner blue">
        <span className="info-icon"><span className="cicon cicon-info"></span></span>
        <span>Seuls les administrateurs autorisés à gérer l'accès aux bulletins de paie et aux documents fiscaux peuvent permettre à d'autres administrateurs de consulter les bulletins de paie et les documents fiscaux des employés.</span>
        <button className="close-banner-btn">&times;</button>
      </div>
      <table className="settings-table">
        <thead>
          <tr>
            <th>Employés ayant actuellement les droits d'administrateur</th>
            <th>Accès aux paramètres</th>
            <th>Ownership role</th>
            <th>Gérer l'accès au bulletins de paie et aux documents fiscaux</th>
            <th>Consulter les bulletins de paie et les documents fiscaux des employés</th>
          </tr>
        </thead>
        <tbody>
          {admins.map((a, i) => (
            <tr key={i}>
              <td>
                <div className="settings-employee-row">
                  <span className="settings-avatar" style={{ backgroundColor: a.color }}>{a.initiales}</span>
                  {a.nom}
                </div>
              </td>
              <td><input type="checkbox" checked={a.acces} readOnly style={{ accentColor: '#00815d' }} /></td>
              <td style={{ fontSize: '13px', color: '#666' }}>{a.ownership}</td>
              <td><input type="checkbox" checked={a.bulletins} readOnly style={{ accentColor: '#00815d' }} /></td>
              <td><input type="checkbox" checked={a.consulter} readOnly style={{ accentColor: '#00815d' }} /></td>
            </tr>
          ))}
          {admins.length === 0 && (
            <tr><td colSpan="5" style={{ textAlign: 'center', color: '#888', padding: '20px' }}>Aucun administrateur</td></tr>
          )}
        </tbody>
      </table>
      <button className="settings-save-btn">Enregistrer</button>
    </div>
  );
}

export default AutorisationsAdmin;
