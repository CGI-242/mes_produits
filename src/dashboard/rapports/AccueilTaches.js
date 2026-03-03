import React, { useState } from 'react';

function AccueilTaches({ employes, tachesAccueil = [] }) {
  const [onglet, setOnglet] = useState('actif');
  const liste = employes || [];

  const getEmployeNom = (employeId) => {
    const emp = liste.find(e => e.id === employeId);
    if (!emp) return 'Inconnu';
    return `${emp.prenom || ''} ${(emp.nom || '').toUpperCase()}`;
  };

  const tachesActives = tachesAccueil;
  const tachesProchaines = [];
  const tachesTerminees = [];

  const affichees = onglet === 'actif' ? tachesActives : onglet === 'prochain' ? tachesProchaines : tachesTerminees;

  return (
    <div className="rapport-contenu">
      <h2 className="rapport-titre">Accueil et int&eacute;gration</h2>

      <div className="profil-champ" style={{ maxWidth: 400 }}>
        <label><strong>Employ&eacute; en cours d'int&eacute;gration</strong></label>
        <select className="rapport-filtre-select" style={{ width: '100%' }}>
          <option value="">S&eacute;lectionner un employ&eacute;</option>
          {liste.map(e => (
            <option key={e.id} value={e.id}>{e.prenom} {(e.nom || '').toUpperCase()}</option>
          ))}
        </select>
      </div>

      <div className="rapport-filtres" style={{ marginTop: 16 }}>
        <select className="rapport-filtre-btn">
          <option>Toutes les &eacute;quipes</option>
        </select>
        <select className="rapport-filtre-btn">
          <option>Tous les emplacements</option>
        </select>
      </div>

      <div className="rapport-onglets">
        <button className={`rapport-onglet ${onglet === 'actif' ? 'rapport-onglet-actif' : ''}`} onClick={() => setOnglet('actif')}>
          Actif ({tachesActives.length})
        </button>
        <button className={`rapport-onglet ${onglet === 'prochain' ? 'rapport-onglet-actif' : ''}`} onClick={() => setOnglet('prochain')}>
          Prochain ({tachesProchaines.length})
        </button>
        <button className={`rapport-onglet ${onglet === 'termine' ? 'rapport-onglet-actif' : ''}`} onClick={() => setOnglet('termine')}>
          Termin&eacute; ({tachesTerminees.length})
        </button>
      </div>

      {affichees.length === 0 ? (
        <p className="rapport-texte-vide">Il n'y a pas de t&acirc;ches</p>
      ) : (
        <div className="rapport-tableau-wrap">
          <table className="rapport-tableau">
            <thead>
              <tr>
                <th>T&acirc;che</th>
                <th>Employ&eacute;</th>
                <th>Assign&eacute; &agrave;</th>
                <th>Dur&eacute;e</th>
              </tr>
            </thead>
            <tbody>
              {affichees.map(t => (
                <tr key={t.id}>
                  <td>{t.titre}</td>
                  <td>{getEmployeNom(t.employeId)}</td>
                  <td>{t.assigne_a === 'employe' ? 'Employ\u00e9' : t.assigne_a === 'manager' ? 'Responsable' : 'Mentor'}</td>
                  <td>{t.duree} jours</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default AccueilTaches;
