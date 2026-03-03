import React from 'react';

function BulletinsPaieSection({ employe }) {
  const nomComplet = employe ? `${employe.prenom || ''} ${(employe.nom || '').toUpperCase()}` : '';

  return (
    <div className="profil-formulaire">
      <h3 className="section-titre">Bulletins de paie</h3>
      <div className="section-vide-illustree">
        <div className="section-vide-icone">
          <svg width="80" height="80" viewBox="0 0 80 80">
            <rect x="20" y="10" width="40" height="55" rx="4" fill="#e0e0e0" />
            <line x1="30" y1="25" x2="50" y2="25" stroke="#bbb" strokeWidth="2" />
            <line x1="30" y1="33" x2="50" y2="33" stroke="#bbb" strokeWidth="2" />
            <line x1="30" y1="41" x2="45" y2="41" stroke="#bbb" strokeWidth="2" />
            <circle cx="52" cy="52" r="14" fill="white" stroke="#cc0000" strokeWidth="3" />
            <line x1="44" y1="44" x2="60" y2="60" stroke="#cc0000" strokeWidth="3" />
          </svg>
        </div>
        <h4>{nomComplet} n'a pas encore de bulletins de paie</h4>
        <p className="section-vide-texte">Les Bulletins de paie appara&icirc;tront ici lorsque vous les publierez.</p>
      </div>
    </div>
  );
}

export default BulletinsPaieSection;
