import React from 'react';
import useSettings from '../../hooks/useSettings';

const defaultSujets = [
  { id: 1, titre: "Actualités de l'entreprise", color: '#8e44ad', count: 0 },
  { id: 2, titre: 'Évènements', color: '#2980b9', count: 0 },
  { id: 3, titre: 'Nouveaux participants', color: '#27ae60', count: 0 },
  { id: 4, titre: 'Votre action est requise', color: '#e67e22', count: 0 },
  { id: 5, titre: 'Dernières informations', color: '#c0392b', count: 0 },
  { id: 6, titre: 'Publications sans sujet', color: '#999', count: 0 },
];

function SettingsAnnoncesGeneral({ cabinetId }) {
  const { data, setData, loading, saving, save } = useSettings('annonces-general', cabinetId, {
    afficherAnnonces: true,
    newsletter: false,
    frequence: 'hebdomadaire',
  });

  if (loading) return <p>Chargement...</p>;

  return (
    <div>
      <h2>Annonces</h2>
      <div className="settings-checkbox-group">
        <label>
          <input type="checkbox" checked={data.afficherAnnonces} onChange={e => setData({ ...data, afficherAnnonces: e.target.checked })} />
          Afficher les annonces <span className="help-icon" title="Activer ou désactiver les annonces">?</span>
        </label>
      </div>

      <h3>Réactions</h3>
      <p className="settings-description">Sélectionner les émojis à utiliser comme réactions aux annonces</p>
      <div className="settings-reactions">
        {['👍', '😊', '👏', '😟', '🎉'].map((emoji, i) => (
          <div className="settings-reaction-item" key={i}>
            {emoji}
            <button className="remove-reaction">&times;</button>
          </div>
        ))}
      </div>

      <h3>Newsletter</h3>
      <div className="settings-inline">
        <label>
          <input type="checkbox" checked={data.newsletter} onChange={e => setData({ ...data, newsletter: e.target.checked })} style={{ accentColor: '#00815d' }} />
        </label>
        <span>Envoyer un bulletin d'information</span>
        <select className="settings-select" value={data.frequence} onChange={e => setData({ ...data, frequence: e.target.value })}>
          <option value="hebdomadaire">hebdomadaire</option>
          <option value="mensuel">mensuel</option>
          <option value="quotidien">quotidien</option>
        </select>
        <span>par e-mail aux employés <span className="help-icon" title="Info">?</span></span>
      </div>

      <br />
      <button className="settings-save-btn" onClick={() => save()} disabled={saving}>
        {saving ? 'Enregistrement...' : 'Enregistrer'}
      </button>
    </div>
  );
}

function SettingsAnnoncesSujets({ cabinetId }) {
  const { data: sujets, setData: setSujets, loading, saving, save } = useSettings('annonces-sujets', cabinetId, defaultSujets);

  if (loading) return <p>Chargement...</p>;

  return (
    <div>
      <h2>Sujets</h2>
      <p className="settings-description">
        Modifiez ici les sujets de vos annonces. Les sujets apparaîtront dans votre flux une fois que des annonces leur seront associées.
      </p>
      <button className="settings-add-btn">+ Ajouter un nouveau</button>
      <table className="settings-table">
        <thead>
          <tr>
            <th>Titre</th>
            <th>Nombre d'utilisations</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {sujets.map(s => (
            <tr key={s.id}>
              <td><span className="color-dot" style={{ backgroundColor: s.color }}></span>{s.titre}</td>
              <td>{s.count}</td>
              <td>
                {s.titre !== 'Publications sans sujet' && (
                  <>
                    <button className="action-btn"><span className="cicon cicon-pencil"></span></button>
                    <button className="action-btn delete"><span className="cicon cicon-trash"></span></button>
                    <button className="action-btn"><span style={{ fontSize: '14px' }}>↕</span></button>
                  </>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <br />
      <button className="settings-save-btn" onClick={() => save()} disabled={saving}>
        {saving ? 'Enregistrement...' : 'Enregistrer'}
      </button>
    </div>
  );
}

function SettingsAnnonces({ subSection, cabinetId }) {
  if (subSection === 'sujets') return <SettingsAnnoncesSujets cabinetId={cabinetId} />;
  return <SettingsAnnoncesGeneral cabinetId={cabinetId} />;
}

export default SettingsAnnonces;
