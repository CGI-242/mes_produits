import React from 'react';

function DonneesDocuments({ documentsSignes }) {
  const docs = documentsSignes || [];
  const maintenant = new Date();
  const il30Jours = new Date(maintenant.getTime() - 30 * 24 * 60 * 60 * 1000);
  const docs30j = docs.filter(d => new Date(d.date) >= il30Jours).length;

  return (
    <div className="rapport-contenu">
      <h2 className="rapport-titre">Documents</h2>
      <div className="rapport-kpi-grid">
        <div className="rapport-kpi-carte">
          <div className="rapport-kpi-label">Documents au cours des 30 derniers jours</div>
          <div className="rapport-kpi-valeur">{docs30j}</div>
        </div>
        <div className="rapport-kpi-carte">
          <div className="rapport-kpi-label">Total t&eacute;l&eacute;charg&eacute;</div>
          <div className="rapport-kpi-valeur">{docs.length}</div>
        </div>
      </div>
    </div>
  );
}

export default DonneesDocuments;
