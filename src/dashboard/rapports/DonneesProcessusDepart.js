import React, { useState } from 'react';

function DonneesProcessusDepart() {
  const [onglet, setOnglet] = useState('actif');

  return (
    <div className="rapport-contenu">
      <h2 className="rapport-titre">Processus de d&eacute;part</h2>
      <div className="rapport-onglets">
        <button className={`rapport-onglet ${onglet === 'actif' ? 'rapport-onglet-actif' : ''}`} onClick={() => setOnglet('actif')}>
          Actif (0)
        </button>
        <button className={`rapport-onglet ${onglet === 'prochain' ? 'rapport-onglet-actif' : ''}`} onClick={() => setOnglet('prochain')}>
          Prochain (0)
        </button>
        <button className={`rapport-onglet ${onglet === 'termine' ? 'rapport-onglet-actif' : ''}`} onClick={() => setOnglet('termine')}>
          Termin&eacute; (0)
        </button>
      </div>
      <p className="rapport-texte-vide">Il n'y a pas de t&acirc;ches</p>
    </div>
  );
}

export default DonneesProcessusDepart;
