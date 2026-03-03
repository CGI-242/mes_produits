import React from 'react';

const COLORS = ['#3498db', '#c0392b', '#8e44ad', '#27ae60', '#e67e22'];

function DonneesEditionMasse({ employes }) {
  const liste = employes || [];

  return (
    <div>
      <h2>Édition de masse</h2>
      <p className="settings-description">Mettez à jour toutes les informations des employés sur une seule page. Modifiez les champs individuellement ou sélectionnez des employés pour mettre à jour les informations de plusieurs employés à la fois.</p>
      <div className="settings-filter-row">
        <div className="settings-form-group" style={{ marginBottom: 0 }}>
          <label style={{ fontSize: '13px', fontWeight: 600 }}>Emplacements</label>
          <select className="settings-select" style={{ maxWidth: '200px' }}><option>Tous les emplacements</option></select>
        </div>
        <div className="settings-form-group" style={{ marginBottom: 0 }}>
          <label style={{ fontSize: '13px', fontWeight: 600 }}>Équipes</label>
          <select className="settings-select" style={{ maxWidth: '200px' }}><option>Toutes les équipes</option></select>
        </div>
      </div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '15px' }}>
        <p style={{ fontSize: '13px', color: '#666', margin: 0 }}>Affichage de {liste.length > 0 ? `1-${liste.length} sur ${liste.length}` : '0'} employés</p>
        <button className="settings-outline-btn" style={{ marginBottom: 0 }}>Personnaliser le tableau</button>
      </div>
      <div style={{ display: 'flex', gap: '15px', marginBottom: '15px' }}>
        <button className="settings-outline-btn" style={{ marginBottom: 0 }}>Tout sélectionner sur cette page</button>
        <span className="settings-link" style={{ lineHeight: '40px' }}>Effacer la sélection</span>
      </div>
      {liste.map((emp, i) => {
        const init = (emp.prenom ? emp.prenom[0] : '') + (emp.nom ? emp.nom[0] : '');
        const bg = COLORS[i % COLORS.length];
        return (
          <div key={emp.id || i} style={{ display: 'flex', alignItems: 'center', gap: '20px', padding: '20px', background: '#fafafa', borderRadius: '8px', marginBottom: '10px', border: '1px solid #e0e0e0' }}>
            <input type="checkbox" style={{ accentColor: '#00815d' }} />
            <span className="settings-avatar" style={{ backgroundColor: bg }}>{init}</span>
            <strong style={{ minWidth: '160px' }}>{emp.prenom} {emp.nom}</strong>
            <div style={{ flex: 1 }}>
              <label style={{ fontSize: '12px', color: '#888', fontWeight: 600 }}>Poste</label>
              <select className="settings-select" style={{ maxWidth: '200px' }}><option>Employés sans poste</option></select>
            </div>
            <div style={{ flex: 1 }}>
              <label style={{ fontSize: '12px', color: '#888', fontWeight: 600 }}>Équipe</label>
              <select className="settings-select" style={{ maxWidth: '200px' }}><option>Employés sans équipe</option></select>
            </div>
          </div>
        );
      })}
      {liste.length === 0 && <p style={{ color: '#888', textAlign: 'center', padding: '40px 0' }}>Aucun employé</p>}
      {liste.length > 0 && (
        <div style={{ display: 'flex', justifyContent: 'center', gap: '10px', marginTop: '20px', fontSize: '13px' }}>
          <span className="settings-link">Premier</span>
          <span className="settings-link">Précédent</span>
          <span>Page <input className="settings-input" value="1" readOnly style={{ width: '40px', maxWidth: '40px', display: 'inline-block', textAlign: 'center', padding: '4px' }} /> sur 1</span>
          <span className="settings-link">Suivant</span>
          <span className="settings-link">Dernier</span>
        </div>
      )}
    </div>
  );
}

export default DonneesEditionMasse;
