import React, { useState } from 'react';

function JournauxAcces() {
  const [detailsPeriode, setDetailsPeriode] = useState(null);
  const [showSessions, setShowSessions] = useState(false);

  return (
    <div className="rapport-contenu">
      <h2 className="rapport-titre">Journaux d'accès</h2>

      <div className="rapport-kpi-grid">
        <div className="rapport-kpi-carte">
          <div className="rapport-kpi-label">Dernières 24 heures</div>
          <div className="rapport-kpi-valeur">1</div>
          <div className="rapport-kpi-sous-texte">utilisateurs</div>
          <span className="rapport-kpi-lien settings-link" onClick={() => setDetailsPeriode(detailsPeriode === '24h' ? null : '24h')}>Afficher les détails</span>
          {detailsPeriode === '24h' && (
            <div style={{ marginTop: '8px', padding: '8px', background: '#f5f5f5', borderRadius: '4px', fontSize: '13px' }}>
              <p style={{ margin: '0 0 4px' }}><strong>1 connexion</strong> dans les dernières 24 heures</p>
              <p style={{ margin: 0, color: '#666' }}>Administrateur — aujourd'hui</p>
            </div>
          )}
        </div>
        <div className="rapport-kpi-carte">
          <div className="rapport-kpi-label">Les 30 derniers jours</div>
          <div className="rapport-kpi-valeur">2</div>
          <div className="rapport-kpi-sous-texte">utilisateurs</div>
          <span className="rapport-kpi-lien settings-link" onClick={() => setDetailsPeriode(detailsPeriode === '30j' ? null : '30j')}>Afficher les détails</span>
          {detailsPeriode === '30j' && (
            <div style={{ marginTop: '8px', padding: '8px', background: '#f5f5f5', borderRadius: '4px', fontSize: '13px' }}>
              <p style={{ margin: '0 0 4px' }}><strong>2 connexions</strong> dans les 30 derniers jours</p>
              <p style={{ margin: 0, color: '#666' }}>Administrateur — multiple connexions</p>
            </div>
          )}
        </div>
      </div>

      <div className="rapport-kpi-grid">
        <div className="rapport-kpi-carte">
          <div className="rapport-kpi-label">Utilisation de l'application mobile</div>
          <div className="rapport-kpi-valeur">0%</div>
          <span className="rapport-kpi-lien settings-link" onClick={() => setShowSessions(!showSessions)}>Afficher les sessions actives</span>
          {showSessions && (
            <div style={{ marginTop: '8px', padding: '8px', background: '#f5f5f5', borderRadius: '4px', fontSize: '13px' }}>
              <p style={{ margin: 0, color: '#888' }}>Aucune session mobile active</p>
            </div>
          )}
        </div>
        <div className="rapport-kpi-carte">
          <div className="rapport-kpi-label">Jamais connectés</div>
          <div className="rapport-kpi-valeur">2</div>
          <div className="rapport-kpi-sous-texte">employés</div>
          <span className="rapport-kpi-lien settings-link">Renvoyer l'e-mail de bienvenue</span>
        </div>
      </div>
    </div>
  );
}

export default JournauxAcces;
