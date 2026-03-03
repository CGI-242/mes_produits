import React, { useState } from 'react';
import Icon from '../../dashboard/Icon';
import DocumentPreview from './DocumentPreview';

const SECTIONS = [
  { id: 'logo', label: 'Logo entreprise' },
  { id: 'mise-en-page', label: 'Mise en page' },
  { id: 'style', label: 'Style' },
  { id: 'corps', label: 'Corps' },
  { id: 'pied', label: 'Pied de page' },
];

const CORPS_SUBTABS = [
  { id: 'general', label: 'Général' },
  { id: 'facture', label: 'Facture' },
  { id: 'devis', label: 'Devis' },
  { id: 'avoir', label: 'Avoir' },
];

function PreferencesDocuments({ companyName, onClose, onSave }) {
  const [expandedSections, setExpandedSections] = useState({ logo: true });
  const [corpsSubTab, setCorpsSubTab] = useState('general');

  const [preferences, setPreferences] = useState({
    logoFile: null,
    logoPosition: 'gauche',
    logoSize: 'moyen',
    headerPosition: 'standard',
    addressPosition: 'droite',
    fontFamily: 'Segoe UI',
    fontSize: '10',
    colorPrimary: '#00815d',
    colorSecondary: '#333333',
    backgroundImage: null,
    showNumero: true,
    showDate: true,
    showEcheance: true,
    showReference: false,
    showConditions: true,
    mentionsCorps: '',
    piedDePage1: '',
    piedDePage2: '',
  });

  const toggleSection = (id) => {
    setExpandedSections(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const updatePref = (field, value) => {
    setPreferences(prev => ({ ...prev, [field]: value }));
  };

  return (
    <div className="compta-overlay">
      <div className="compta-overlay-content compta-prefs-layout">
        {/* En-tête */}
        <div className="compta-overlay-header">
          <h2>Préférences des documents</h2>
          <div className="compta-overlay-header-actions">
            <button className="compta-btn-secondary" onClick={onClose}>Annuler</button>
            <button className="compta-btn-primary" onClick={() => onSave(preferences)}>Enregistrer</button>
          </div>
        </div>

        <div className="compta-prefs-body">
          {/* Panneau gauche - Accordéons */}
          <div className="compta-prefs-left">
            {SECTIONS.map(section => (
              <div key={section.id} className="compta-accordion">
                <button
                  className={`compta-accordion-header ${expandedSections[section.id] ? 'expanded' : ''}`}
                  onClick={() => toggleSection(section.id)}
                >
                  <span>{section.label}</span>
                  <Icon name={expandedSections[section.id] ? 'chevron-up' : 'chevron-down'} />
                </button>

                {expandedSections[section.id] && (
                  <div className="compta-accordion-body">
                    {/* Logo entreprise */}
                    {section.id === 'logo' && (
                      <div className="compta-pref-section">
                        <div className="compta-form-group">
                          <label className="compta-label">Logo de l'entreprise</label>
                          <div className="compta-upload-zone">
                            <Icon name="camera" color="gray" size="lg" />
                            <span>Glissez votre logo ici ou cliquez pour parcourir</span>
                            <input
                              type="file"
                              accept="image/*"
                              className="compta-upload-input"
                              onChange={(e) => {
                                if (e.target.files[0]) {
                                  updatePref('logoFile', e.target.files[0]);
                                }
                              }}
                            />
                          </div>
                        </div>
                        <div className="compta-form-group">
                          <label className="compta-label">Taille du logo</label>
                          <div className="compta-radio-group">
                            {['petit', 'moyen', 'grand'].map(size => (
                              <label key={size} className="compta-radio">
                                <input
                                  type="radio"
                                  name="logoSize"
                                  checked={preferences.logoSize === size}
                                  onChange={() => updatePref('logoSize', size)}
                                />
                                <span>{size.charAt(0).toUpperCase() + size.slice(1)}</span>
                              </label>
                            ))}
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Mise en page */}
                    {section.id === 'mise-en-page' && (
                      <div className="compta-pref-section">
                        <div className="compta-form-group">
                          <label className="compta-label">Position du logo</label>
                          <div className="compta-radio-group">
                            {['gauche', 'centre', 'droite'].map(pos => (
                              <label key={pos} className="compta-radio">
                                <input
                                  type="radio"
                                  name="logoPosition"
                                  checked={preferences.logoPosition === pos}
                                  onChange={() => updatePref('logoPosition', pos)}
                                />
                                <span>{pos.charAt(0).toUpperCase() + pos.slice(1)}</span>
                              </label>
                            ))}
                          </div>
                        </div>
                        <div className="compta-form-group">
                          <label className="compta-label">Position en-tête</label>
                          <div className="compta-radio-group">
                            {['standard', 'compact', 'etendu'].map(pos => (
                              <label key={pos} className="compta-radio">
                                <input
                                  type="radio"
                                  name="headerPosition"
                                  checked={preferences.headerPosition === pos}
                                  onChange={() => updatePref('headerPosition', pos)}
                                />
                                <span>{pos.charAt(0).toUpperCase() + pos.slice(1)}</span>
                              </label>
                            ))}
                          </div>
                        </div>
                        <div className="compta-form-group">
                          <label className="compta-label">Position adresse client</label>
                          <div className="compta-radio-group">
                            {['gauche', 'droite'].map(pos => (
                              <label key={pos} className="compta-radio">
                                <input
                                  type="radio"
                                  name="addressPosition"
                                  checked={preferences.addressPosition === pos}
                                  onChange={() => updatePref('addressPosition', pos)}
                                />
                                <span>{pos.charAt(0).toUpperCase() + pos.slice(1)}</span>
                              </label>
                            ))}
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Style */}
                    {section.id === 'style' && (
                      <div className="compta-pref-section">
                        <div className="compta-form-row">
                          <div className="compta-form-group compta-form-half">
                            <label className="compta-label">Police</label>
                            <select
                              className="compta-input"
                              value={preferences.fontFamily}
                              onChange={(e) => updatePref('fontFamily', e.target.value)}
                            >
                              <option value="Segoe UI">Segoe UI</option>
                              <option value="Arial">Arial</option>
                              <option value="Helvetica">Helvetica</option>
                              <option value="Times New Roman">Times New Roman</option>
                              <option value="Georgia">Georgia</option>
                              <option value="Courier New">Courier New</option>
                            </select>
                          </div>
                          <div className="compta-form-group compta-form-half">
                            <label className="compta-label">Taille (px)</label>
                            <input
                              type="number"
                              className="compta-input"
                              value={preferences.fontSize}
                              onChange={(e) => updatePref('fontSize', e.target.value)}
                              min="8"
                              max="16"
                            />
                          </div>
                        </div>
                        <div className="compta-form-row">
                          <div className="compta-form-group compta-form-half">
                            <label className="compta-label">Couleur principale</label>
                            <div className="compta-color-picker">
                              <input
                                type="color"
                                value={preferences.colorPrimary}
                                onChange={(e) => updatePref('colorPrimary', e.target.value)}
                              />
                              <span>{preferences.colorPrimary}</span>
                            </div>
                          </div>
                          <div className="compta-form-group compta-form-half">
                            <label className="compta-label">Couleur secondaire</label>
                            <div className="compta-color-picker">
                              <input
                                type="color"
                                value={preferences.colorSecondary}
                                onChange={(e) => updatePref('colorSecondary', e.target.value)}
                              />
                              <span>{preferences.colorSecondary}</span>
                            </div>
                          </div>
                        </div>
                        <div className="compta-form-group">
                          <label className="compta-label">Image de fond</label>
                          <div className="compta-upload-zone compta-upload-zone-sm">
                            <Icon name="camera" color="gray" />
                            <span>Ajouter une image de fond</span>
                            <input
                              type="file"
                              accept="image/*"
                              className="compta-upload-input"
                              onChange={(e) => {
                                if (e.target.files[0]) {
                                  updatePref('backgroundImage', e.target.files[0]);
                                }
                              }}
                            />
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Corps */}
                    {section.id === 'corps' && (
                      <div className="compta-pref-section">
                        <div className="compta-subtabs">
                          {CORPS_SUBTABS.map(tab => (
                            <button
                              key={tab.id}
                              className={`compta-subtab ${corpsSubTab === tab.id ? 'active' : ''}`}
                              onClick={() => setCorpsSubTab(tab.id)}
                            >
                              {tab.label}
                            </button>
                          ))}
                        </div>
                        <div className="compta-pref-checkboxes">
                          <label className="compta-checkbox-row">
                            <input
                              type="checkbox"
                              checked={preferences.showNumero}
                              onChange={(e) => updatePref('showNumero', e.target.checked)}
                            />
                            <span>Afficher le numéro de document</span>
                          </label>
                          <label className="compta-checkbox-row">
                            <input
                              type="checkbox"
                              checked={preferences.showDate}
                              onChange={(e) => updatePref('showDate', e.target.checked)}
                            />
                            <span>Afficher la date</span>
                          </label>
                          <label className="compta-checkbox-row">
                            <input
                              type="checkbox"
                              checked={preferences.showEcheance}
                              onChange={(e) => updatePref('showEcheance', e.target.checked)}
                            />
                            <span>Afficher la date d'échéance</span>
                          </label>
                          <label className="compta-checkbox-row">
                            <input
                              type="checkbox"
                              checked={preferences.showReference}
                              onChange={(e) => updatePref('showReference', e.target.checked)}
                            />
                            <span>Afficher la référence commande</span>
                          </label>
                          <label className="compta-checkbox-row">
                            <input
                              type="checkbox"
                              checked={preferences.showConditions}
                              onChange={(e) => updatePref('showConditions', e.target.checked)}
                            />
                            <span>Afficher les conditions de paiement</span>
                          </label>
                        </div>
                        <div className="compta-form-group">
                          <label className="compta-label">Mentions supplémentaires</label>
                          <textarea
                            className="compta-textarea"
                            rows={3}
                            value={preferences.mentionsCorps}
                            onChange={(e) => updatePref('mentionsCorps', e.target.value)}
                            placeholder="Texte libre affiché sur le document..."
                          />
                        </div>
                      </div>
                    )}

                    {/* Pied de page */}
                    {section.id === 'pied' && (
                      <div className="compta-pref-section">
                        <div className="compta-form-group">
                          <label className="compta-label">Ligne 1</label>
                          <input
                            type="text"
                            className="compta-input"
                            value={preferences.piedDePage1}
                            onChange={(e) => updatePref('piedDePage1', e.target.value)}
                            placeholder="Ex : SARL au capital de 10 000€ — SIRET 123 456 789 00012"
                          />
                        </div>
                        <div className="compta-form-group">
                          <label className="compta-label">Ligne 2</label>
                          <input
                            type="text"
                            className="compta-input"
                            value={preferences.piedDePage2}
                            onChange={(e) => updatePref('piedDePage2', e.target.value)}
                            placeholder="Ex : TVA intracommunautaire FR12345678900"
                          />
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Panneau droit - Preview */}
          <div className="compta-prefs-right">
            <div className="compta-prefs-preview-header">
              <span>Aperçu du document</span>
            </div>
            <DocumentPreview companyName={companyName} preferences={preferences} />
          </div>
        </div>
      </div>
    </div>
  );
}

export default PreferencesDocuments;
