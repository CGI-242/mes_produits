import React, { useState } from 'react';
import Icon from '../../dashboard/Icon';
import { TYPES_AJUSTEMENT_PRIX, PRIX_LIST_COLUMNS, PRIX_FORM_COLUMNS } from '../comptaData';

const today = new Date().toISOString().split('T')[0];

function PrixPage({ items = [], onSave }) {
  const [showForm, setShowForm] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  // Champs formulaire
  const [code, setCode] = useState('');
  const [description, setDescription] = useState('');
  const [typeAjustement, setTypeAjustement] = useState('');
  const [dateDebut, setDateDebut] = useState(today);
  const [dateFin, setDateFin] = useState('');
  const [actif, setActif] = useState(true);
  const [articles, setArticles] = useState([]);
  const [showSaveDropdown, setShowSaveDropdown] = useState(false);

  const filteredItems = items.filter(item => {
    if (!searchTerm) return true;
    const term = searchTerm.toLowerCase();
    return (item.code || '').toLowerCase().includes(term) ||
           (item.nom || '').toLowerCase().includes(term);
  });

  const resetForm = () => {
    setCode('');
    setDescription('');
    setTypeAjustement('');
    setDateDebut(today);
    setDateFin('');
    setActif(true);
    setArticles([]);
  };

  const handleClose = () => {
    resetForm();
    setShowForm(false);
  };

  const handleSave = () => {
    if (!code || !description || !typeAjustement) return;
    if (onSave) onSave({ code, description, typeAjustement, dateDebut, dateFin, actif, articles });
    handleClose();
  };

  const canSave = code && description && typeAjustement;

  const removeArticle = (index) => {
    setArticles(articles.filter((_, i) => i !== index));
  };

  // --- Mode formulaire ---
  if (showForm) {
    return (
      <div className="compta-page">
        <div className="compta-page-header" style={{ justifyContent: 'space-between' }}>
          <h1 className="compta-page-title">Prix</h1>
          <button className="compta-overlay-close" onClick={handleClose}>
            <Icon name="close" />
          </button>
        </div>

        <div className="ecriture-fields-card">
          <div className="ecriture-fields-row">
            <div className="compta-form-group">
              <label className="compta-label">Code <span className="required">*</span></label>
              <input
                type="text"
                className="compta-input"
                value={code}
                onChange={(e) => setCode(e.target.value)}
              />
            </div>
            <div className="compta-form-group">
              <label className="compta-label">Description <span className="required">*</span></label>
              <input
                type="text"
                className="compta-input"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
              />
            </div>
            <div className="compta-form-group">
              <label className="compta-label">Type d'ajustement du prix <span className="required">*</span></label>
              <select
                className="compta-input"
                value={typeAjustement}
                onChange={(e) => setTypeAjustement(e.target.value)}
              >
                <option value="">Sélectionner...</option>
                {TYPES_AJUSTEMENT_PRIX.map(t => (
                  <option key={t.value} value={t.value}>{t.label}</option>
                ))}
              </select>
            </div>
            <div className="compta-form-group">
              <label className="compta-label">Date de début</label>
              <input
                type="date"
                className="compta-input"
                value={dateDebut}
                onChange={(e) => setDateDebut(e.target.value)}
              />
            </div>
            <div className="compta-form-group">
              <label className="compta-label">Date de fin</label>
              <input
                type="date"
                className="compta-input"
                value={dateFin}
                onChange={(e) => setDateFin(e.target.value)}
              />
            </div>
            <div className="compta-form-group">
              <label className="compta-label">Actif</label>
              <button
                className={`tiers-toggle ${actif ? 'on' : ''}`}
                onClick={() => setActif(!actif)}
              >
                {actif ? 'ON' : 'OFF'}
              </button>
            </div>
          </div>
        </div>

        {/* Section articles */}
        <button className="compta-btn-create" style={{ marginTop: 16, marginBottom: 12 }} onClick={() => setArticles([...articles, { codeArticle: '', nom: '', uniteMesure: '', actif: true, prixFixe: '', margesQuantites: '' }])}>
          + Ajouter
        </button>

        <div className="compta-table-wrapper">
          <table className="compta-table">
            <thead>
              <tr>
                {PRIX_FORM_COLUMNS.map((col, i) => (
                  <th key={i}>{col}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {articles.length === 0 ? (
                <tr>
                  <td colSpan={PRIX_FORM_COLUMNS.length} style={{ textAlign: 'center', padding: 40, color: 'var(--couleur-texte-secondaire)' }}>
                    Aucun élément à afficher.
                  </td>
                </tr>
              ) : (
                articles.map((a, i) => (
                  <tr key={i}>
                    <td><input type="text" className="compta-input" value={a.codeArticle} onChange={(e) => { const updated = [...articles]; updated[i] = { ...a, codeArticle: e.target.value }; setArticles(updated); }} /></td>
                    <td>{a.nom}</td>
                    <td>{a.uniteMesure}</td>
                    <td>
                      <button
                        className={`tiers-toggle ${a.actif ? 'on' : ''}`}
                        onClick={() => { const updated = [...articles]; updated[i] = { ...a, actif: !a.actif }; setArticles(updated); }}
                      >
                        {a.actif ? 'ON' : 'OFF'}
                      </button>
                    </td>
                    <td></td>
                    <td><input type="text" className="compta-input" value={a.prixFixe} onChange={(e) => { const updated = [...articles]; updated[i] = { ...a, prixFixe: e.target.value }; setArticles(updated); }} style={{ textAlign: 'right' }} /></td>
                    <td>{a.margesQuantites}</td>
                    <td><button className="tiers-action-link green"><Icon name="edit" size="sm" /></button></td>
                    <td><button className="tiers-action-link red" onClick={() => removeArticle(i)}><Icon name="trash" size="sm" /></button></td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Footer formulaire */}
        <div className="ecriture-footer">
          <div className="ecriture-footer-actions">
            <button className="compta-btn-secondary" onClick={handleClose}>Annuler</button>
            <div style={{ position: 'relative' }}>
              <button
                className="compta-btn-primary"
                disabled={!canSave}
                onClick={handleSave}
              >
                Enregistrer <span style={{ marginLeft: 6, cursor: 'pointer' }} onClick={(e) => { e.stopPropagation(); setShowSaveDropdown(!showSaveDropdown); }}>&#9662;</span>
              </button>
              {showSaveDropdown && (
                <div className="tiers-actions-dropdown" style={{ bottom: '100%', right: 0 }}>
                  <button className="tiers-actions-dropdown-item" onClick={() => { setShowSaveDropdown(false); handleSave(); }}>
                    Enregistrer et Nouveau
                  </button>
                  <button className="tiers-actions-dropdown-item" onClick={() => { setShowSaveDropdown(false); handleSave(); }}>
                    Enregistrer et Fermer
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    );
  }

  // --- Mode liste ---
  return (
    <div className="compta-page">
      <div className="compta-page-header">
        <h1 className="compta-page-title">Prix</h1>
      </div>

      <div className="compta-page-toolbar">
        <button className="compta-btn-create" onClick={() => setShowForm(true)}>
          + Créer
        </button>
        <div className="compta-page-toolbar-right">
          <div className="compta-search-box">
            <Icon name="search" size="sm" />
            <input
              type="text"
              placeholder="Rechercher..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <button className="compta-btn-outline-primary">
            <Icon name="filter" size="sm" /> Filtre
          </button>
        </div>
      </div>

      <div className="compta-table-wrapper">
        <table className="compta-table">
          <thead>
            <tr>
              {PRIX_LIST_COLUMNS.map((col, i) => (
                <th key={i}>{col}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filteredItems.length === 0 ? (
              <tr>
                <td colSpan={PRIX_LIST_COLUMNS.length} style={{ textAlign: 'center', padding: 60 }}>
                  <div className="compta-empty-state">
                    <div className="compta-empty-icon">
                      <Icon name="search" size="lg" />
                    </div>
                    <h3>Aucun élément à afficher.</h3>
                    <p>La recherche n'a donné aucun résultat. Réessayez.</p>
                  </div>
                </td>
              </tr>
            ) : (
              filteredItems.map((item, i) => (
                <tr key={item.id || i}>
                  <td>{item.code}</td>
                  <td>{item.nom}</td>
                  <td>{item.dateDebut}</td>
                  <td>{item.dateFin}</td>
                  <td>{item.typeAjustement}</td>
                  <td>
                    <span style={{ color: item.actif ? '#00815d' : '#999' }}>
                      {item.actif ? 'Oui' : 'Non'}
                    </span>
                  </td>
                  <td><button className="tiers-action-link green"><Icon name="edit" size="sm" /></button></td>
                  <td><button className="tiers-action-link red"><Icon name="trash" size="sm" /></button></td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <div className="compta-table-footer">
        Éléments : {filteredItems.length}
      </div>
    </div>
  );
}

export default PrixPage;
