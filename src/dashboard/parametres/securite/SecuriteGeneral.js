import React from 'react';
import useSettings from '../../../hooks/useSettings';

function SecuriteGeneral({ cabinetId }) {
  const { data, setData, loading, saving, save } = useSettings('securite', cabinetId, {
    deconnexionAuto: true,
    seuilInactivite: '240 minutes',
  });

  if (loading) {
    return <div>Chargement...</div>;
  }

  return (
    <div>
      <h2>Sécurité</h2>
      <div className="settings-checkbox-group">
        <label>
          <input
            type="checkbox"
            checked={data.deconnexionAuto}
            onChange={e => setData({ ...data, deconnexionAuto: e.target.checked })}
          />
          {' '}Déconnexion automatique de Sage HR après une période d'inactivité
        </label>
      </div>
      <div className="settings-form-group">
        <label>Seuil d'inactivité</label>
        <select
          className="settings-select"
          value={data.seuilInactivite}
          onChange={e => setData({ ...data, seuilInactivite: e.target.value })}
        >
          <option>30 minutes</option>
          <option>60 minutes</option>
          <option>120 minutes</option>
          <option>240 minutes</option>
          <option>480 minutes</option>
        </select>
      </div>
      <button className="settings-save-btn" onClick={() => save()} disabled={saving}>
        {saving ? 'Enregistrement...' : 'Enregistrer'}
      </button>
    </div>
  );
}

export default SecuriteGeneral;
