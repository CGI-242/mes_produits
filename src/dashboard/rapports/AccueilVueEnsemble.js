import React from 'react';

function AccueilVueEnsemble({ employes, tachesAccueil = [] }) {
  const liste = employes || [];
  const maintenant = new Date();
  const il30Jours = new Date(maintenant.getTime() - 30 * 24 * 60 * 60 * 1000);
  const embauches30j = liste.filter(e => e.date_entree && new Date(e.date_entree) >= il30Jours).length;

  const tachesActives = tachesAccueil.length;
  const employesEnIntegration = [...new Set(tachesAccueil.map(t => t.employeId))].length;
  const embauches30jSansTaches = liste.filter(e => {
    if (!e.date_entree || new Date(e.date_entree) < il30Jours) return false;
    return !tachesAccueil.some(t => t.employeId === e.id);
  }).length;

  return (
    <div className="rapport-contenu">
      <h2 className="rapport-titre">Accueil et int&eacute;gration</h2>

      <div className="rapport-kpi-grid">
        <div className="rapport-kpi-carte">
          <div className="rapport-kpi-label">T&acirc;ches actives</div>
          <div className="rapport-kpi-valeur">{tachesActives}</div>
        </div>
        <div className="rapport-kpi-carte">
          <div className="rapport-kpi-label">Employ&eacute;s en phase d'accueil et int&eacute;gration</div>
          <div className="rapport-kpi-valeur">{employesEnIntegration}</div>
        </div>
      </div>

      <div className="rapport-kpi-grid">
        <div className="rapport-kpi-carte">
          <div className="rapport-kpi-label">Prochaines t&acirc;ches</div>
          <div className="rapport-kpi-valeur">0</div>
        </div>
        <div className="rapport-kpi-carte">
          <div className="rapport-kpi-label">Termin&eacute; dans les 30 derniers jours</div>
          <div className="rapport-kpi-valeur">0</div>
        </div>
      </div>

      <div className="rapport-kpi-grid">
        <div className="rapport-kpi-carte">
          <div className="rapport-kpi-label">Embauches au cours des 30 derniers jours sans t&acirc;ches</div>
          <div className="rapport-kpi-valeur">{embauches30jSansTaches}</div>
        </div>
      </div>
    </div>
  );
}

export default AccueilVueEnsemble;
