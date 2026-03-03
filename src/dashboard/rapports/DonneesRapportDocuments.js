import React from 'react';

function DonneesRapportDocuments() {
  return (
    <div className="rapport-contenu">
      <h2 className="rapport-titre">Rapport sur les documents</h2>
      <p className="rapport-sous-titre">
        Afficher une liste des documents t&eacute;l&eacute;charg&eacute;s, des d&eacute;tails et des statuts. Ce rapport inclut tous les documents &agrave; l'exception des documents &agrave; signer et des pi&egrave;ces jointes aux demandes de cong&eacute;s.
      </p>

      <div className="rapport-etat-vide">
        <div className="rapport-etat-vide-icone">
          <svg width="80" height="80" viewBox="0 0 80 80" fill="none">
            <rect x="15" y="10" width="50" height="60" rx="4" fill="#e0e0e0" />
            <rect x="25" y="22" width="30" height="4" rx="2" fill="#bbb" />
            <rect x="25" y="32" width="25" height="4" rx="2" fill="#bbb" />
            <rect x="25" y="42" width="20" height="4" rx="2" fill="#bbb" />
            <circle cx="55" cy="55" r="16" fill="#888" />
            <line x1="48" y1="48" x2="62" y2="62" stroke="white" strokeWidth="3" strokeLinecap="round" />
            <line x1="62" y1="48" x2="48" y2="62" stroke="white" strokeWidth="3" strokeLinecap="round" />
          </svg>
        </div>
        <h3>Aucun r&eacute;sultat pour les filtres s&eacute;lectionn&eacute;s</h3>
        <p>Aucun document ne correspond aux filtres s&eacute;lectionn&eacute;s.</p>
        <p>S&eacute;lectionnez de nouveaux filtres pour r&eacute;essayer.</p>
      </div>
    </div>
  );
}

export default DonneesRapportDocuments;
