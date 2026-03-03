import React from 'react';
import useSettings from '../../hooks/useSettings';

const DEFAUT = {
  langue: 'Français',
  fuseau: '(GMT+01:00) Paris',
  formatDate: '16/02/2026',
  formatHeure: '24',
  decimales: '2',
};

function SettingsGeneral({ cabinetId }) {
  const { data, setData, loading, saving, save } = useSettings('general', cabinetId, DEFAUT);

  const handleChange = (champ, valeur) => {
    setData(prev => ({ ...prev, [champ]: valeur }));
  };

  if (loading) return <div>Chargement...</div>;

  return (
    <div>
      <h2>Général</h2>

      <h3>Logo d'en-tête</h3>
      <p className="settings-description">
        Le logo qui s'affiche dans le coin supérieur gauche de Product. Pour de meilleurs résultats, assurez-vous d'utiliser une image au format PNG ou GIF avec un arrière-plan transparent.
      </p>
      <button className="settings-upload-btn">+ Télécharger un logo</button>

      <h3>Logo sur la page de connexion et les e-mails</h3>
      <p className="settings-description">
        Le logo qui s'affiche sur la page de connexion et sur tous les courriels envoyés depuis le système. Par défaut, il s'agit du logo Product.
      </p>
      <div className="settings-upload-area">
        <span className="settings-link">Télécharger la page de connexion et le logo de l'e-mail</span>
      </div>

      <div className="settings-form-group">
        <label>Pays</label>
        <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
          <input className="settings-input locked" value="France" readOnly style={{ maxWidth: '180px' }} />
          <button className="settings-import-btn">Importer les paramètres du pays</button>
        </div>
      </div>

      <div className="settings-form-group">
        <label>Langue système par défaut <span className="help-icon">?</span></label>
        <select className="settings-select" value={data.langue} onChange={e => handleChange('langue', e.target.value)}>
          <option>Français</option>
          <option>English</option>
          <option>Español</option>
        </select>
      </div>

      <div className="settings-form-group">
        <label>Fuseau horaire</label>
        <select className="settings-select" value={data.fuseau} onChange={e => handleChange('fuseau', e.target.value)}>
          <option>(GMT+01:00) Paris</option>
          <option>(GMT+00:00) Londres</option>
          <option>(GMT+02:00) Bruxelles</option>
        </select>
      </div>

      <div className="settings-form-group">
        <label>Format de date</label>
        <select className="settings-select" value={data.formatDate} onChange={e => handleChange('formatDate', e.target.value)}>
          <option>16/02/2026</option>
          <option>02/16/2026</option>
          <option>2026-02-16</option>
        </select>
      </div>

      <div className="settings-form-group">
        <label>Format de l'heure</label>
        <div className="settings-radio-group">
          <label><input type="radio" name="formatHeure" value="12" checked={data.formatHeure === '12'} onChange={e => handleChange('formatHeure', e.target.value)} /> 12 heures (15:00)</label>
          <label><input type="radio" name="formatHeure" value="24" checked={data.formatHeure === '24'} onChange={e => handleChange('formatHeure', e.target.value)} /> 24 heures (15:00)</label>
        </div>
      </div>

      <div className="settings-form-group">
        <label>Nombre de chiffres affichés après la virgule</label>
        <div className="settings-radio-group">
          <label><input type="radio" name="decimales" value="0" checked={data.decimales === '0'} onChange={e => handleChange('decimales', e.target.value)} /> Aucun</label>
          <label><input type="radio" name="decimales" value="1" checked={data.decimales === '1'} onChange={e => handleChange('decimales', e.target.value)} /> 1 (1,2)</label>
          <label><input type="radio" name="decimales" value="2" checked={data.decimales === '2'} onChange={e => handleChange('decimales', e.target.value)} /> 2 (1,23)</label>
          <label><input type="radio" name="decimales" value="3" checked={data.decimales === '3'} onChange={e => handleChange('decimales', e.target.value)} /> 3 (1,235)</label>
          <label><input type="radio" name="decimales" value="4" checked={data.decimales === '4'} onChange={e => handleChange('decimales', e.target.value)} /> 4 (1,2345)</label>
        </div>
      </div>

      <button className="settings-save-btn" onClick={() => save()} disabled={saving}>
        {saving ? 'Enregistrement...' : 'Enregistrer'}
      </button>
    </div>
  );
}

export default SettingsGeneral;
