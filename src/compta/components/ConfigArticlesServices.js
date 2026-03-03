import React, { useState } from 'react';
import Icon from '../../dashboard/Icon';
import { UNITES_MESURE } from '../comptaData';

function ConfigArticlesServices({ onClose, onSave }) {
  const [unites, setUnites] = useState(
    UNITES_MESURE.map((u, i) => ({ ...u, id: i }))
  );
  const [uniteArticles, setUniteArticles] = useState('');
  const [uniteServices, setUniteServices] = useState('');

  const toggleActive = (id) => {
    setUnites(prev => prev.map(u => u.id === id ? { ...u, active: !u.active } : u));
  };

  const handleSave = () => {
    if (onSave) onSave({ unites, uniteArticles, uniteServices });
  };

  return (
    <div className="compta-overlay">
      <div className="compta-overlay-content compta-config-overlay">
        <div className="compta-overlay-header">
          <div>
            <h2>Articles et services</h2>
            <p className="compta-overlay-subtitle">
              Gérez les groupes de taxes et les unités de mesure de vos articles et services.
            </p>
          </div>
          <button className="compta-overlay-close" onClick={onClose}>
            <Icon name="close" />
          </button>
        </div>

        <div className="compta-overlay-body">
          <div className="compta-config-form-section">
            <h3 className="compta-config-form-title">Unités de mesure</h3>

            <div className="compta-config-form-card">
              <h4 className="compta-config-form-subtitle">Gestion des unités</h4>
              <p className="compta-config-form-desc">
                Catégorisez et gérez les unités de mesure de vos articles et services.
              </p>

              <div className="compta-table-wrapper" style={{ marginTop: 12 }}>
                <table className="compta-table">
                  <thead>
                    <tr>
                      <th>Nom de l'unité</th>
                      <th>Abréviation</th>
                      <th>Catégorie</th>
                      <th>Décimales</th>
                      <th>Active</th>
                    </tr>
                  </thead>
                  <tbody>
                    {unites.map(u => (
                      <tr key={u.id}>
                        <td>{u.nom}</td>
                        <td>{u.abreviation}</td>
                        <td>{u.categorie}</td>
                        <td style={{ textAlign: 'center' }}>{u.decimales}</td>
                        <td>
                          <input
                            type="checkbox"
                            checked={u.active}
                            onChange={() => toggleActive(u.id)}
                            style={{ accentColor: 'var(--couleur-primaire)' }}
                          />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          <div className="compta-config-form-section">
            <h3 className="compta-config-form-title">Sélection des unités par défaut</h3>
            <p className="compta-config-form-desc">
              Sélectionnez les unités de mesure par défaut que vous utilisez lors de la création d'un nouvel article ou service.
            </p>

            <div className="compta-config-form-card">
              <div className="compta-form-group">
                <label className="compta-label">Articles</label>
                <select
                  className="compta-input"
                  value={uniteArticles}
                  onChange={(e) => setUniteArticles(e.target.value)}
                >
                  <option value="">Unité</option>
                  {unites.filter(u => u.active && (u.categorie === 'Articles' || u.categorie === 'Articles et services')).map(u => (
                    <option key={u.id} value={u.nom}>{u.nom} ({u.abreviation || 'N/A'})</option>
                  ))}
                </select>
              </div>

              <div className="compta-form-group">
                <label className="compta-label">Services</label>
                <select
                  className="compta-input"
                  value={uniteServices}
                  onChange={(e) => setUniteServices(e.target.value)}
                >
                  <option value="">Unité</option>
                  {unites.filter(u => u.active && (u.categorie === 'Services' || u.categorie === 'Articles et services')).map(u => (
                    <option key={u.id} value={u.nom}>{u.nom} ({u.abreviation || 'N/A'})</option>
                  ))}
                </select>
              </div>
            </div>
          </div>
        </div>

        <div className="compta-overlay-footer">
          <button className="compta-btn-secondary" onClick={onClose}>Annuler</button>
          <button className="compta-btn-primary" onClick={handleSave}>Enregistrer</button>
        </div>
      </div>
    </div>
  );
}

export default ConfigArticlesServices;
