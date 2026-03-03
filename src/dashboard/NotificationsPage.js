import React, { useState } from 'react';
import './NotificationsPage.css';

function NotificationsPage({ notifications, onMarkAllRead, onRetour }) {
  const [filtreAfficher, setFiltreAfficher] = useState('tout');
  const [filtrePlage, setFiltrePlage] = useState('tout');
  const [filtreApplique, setFiltreApplique] = useState(false);

  const notifs = notifications || [];

  const notifsFiltrees = notifs.filter(n => {
    if (filtreApplique && filtreAfficher === 'non-lues') return !n.read;
    if (filtreApplique && filtreAfficher === 'lues') return n.read;
    return true;
  });

  return (
    <div className="notif-page">
      {/* Breadcrumb */}
      <div className="notif-breadcrumb">
        <span className="notif-breadcrumb-lien" onClick={onRetour}>Accueil</span>
        <span className="notif-breadcrumb-sep">/</span>
        <span>Notifications</span>
      </div>

      <h1 className="notif-page-titre">Notifications</h1>

      <div className="notif-page-actions">
        <span className="notif-mark-lues" onClick={onMarkAllRead}>Marquer toutes comme lues</span>
        <button className="notif-btn-preferences">
          <span className="cicon cicon-gear"></span> Pr&eacute;f&eacute;rences
        </button>
      </div>

      <div className="notif-page-layout">
        {/* Filtres */}
        <aside className="notif-filtres">
          <h3>Filtres</h3>
          <p className="notif-filtres-desc">
            Choisissez vos options de filtrage qui seront mises &agrave; jour en cas de changement.
          </p>

          <div className="notif-filtre-champ">
            <label>Afficher</label>
            <select
              className="notif-filtre-select"
              value={filtreAfficher}
              onChange={(e) => setFiltreAfficher(e.target.value)}
            >
              <option value="tout">Tout</option>
              <option value="non-lues">Non lues</option>
              <option value="lues">Lues</option>
            </select>
          </div>

          <div className="notif-filtre-champ">
            <label>Plage de dates</label>
            <select
              className="notif-filtre-select"
              value={filtrePlage}
              onChange={(e) => setFiltrePlage(e.target.value)}
            >
              <option value="tout">Tout</option>
              <option value="7j">7 derniers jours</option>
              <option value="30j">30 derniers jours</option>
              <option value="90j">90 derniers jours</option>
            </select>
          </div>

          <button
            className="notif-btn-filtre"
            onClick={() => setFiltreApplique(true)}
          >
            Appliquez le filtre
          </button>
        </aside>

        {/* Contenu */}
        <div className="notif-page-contenu">
          {notifsFiltrees.length === 0 ? (
            <div className="notif-page-vide">
              <div className="notif-page-vide-icone">
                <span className="notif-check-icon">&#9989;</span>
              </div>
              <p>Vous &ecirc;tes &agrave; jour</p>
            </div>
          ) : (
            <div className="notif-page-liste">
              {notifsFiltrees.map(n => (
                <div key={n.id} className={`notif-page-item ${n.read ? '' : 'notif-page-item-unread'}`}>
                  <div className="notif-page-item-point"></div>
                  <div className="notif-page-item-contenu">
                    <p>{n.message}</p>
                    {n.date && <span className="notif-page-item-date">{n.date}</span>}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default NotificationsPage;
