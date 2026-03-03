import React, { useState } from 'react';
import Icon from '../../dashboard/Icon';
import { EMAIL_TEMPLATES } from '../comptaData';

const DEFAULT_MESSAGES = {
  'new-quote': {
    objet: 'Joindre votre devis',
    message: 'Bonjour,\n\nVous trouverez ci-joint votre devis. Si vous avez des questions ou souhaitez apporter des modifications, n\'hésitez pas à nous contacter.\n\nDans l\'attente de vos nouvelles, nous demeurons à votre disposition.',
  },
  'send-quote-reminders': {
    objet: 'Votre devis récent',
    message: 'Bonjour,\n\nNous vous contactons au sujet du devis que nous vous avons récemment envoyé.\nVeuillez nous indiquer s\'il répond à vos attentes ou si vous souhaitez y apporter des modifications.\nSi vous avez des questions ou si vous avez besoin d\'informations supplémentaires, n\'hésitez pas à nous contacter.\n\nNous vous remercions pour votre attention.',
  },
  'new-order': {
    objet: 'Joindre votre commande',
    message: 'Bonjour,\n\nVous trouverez ci-joint votre commande. Si vous avez des questions ou besoin d\'autres informations, n\'hésitez pas à nous contacter.',
  },
  'new-delivery-note': {
    objet: 'Joindre votre bon de livraison',
    message: 'Bonjour,\n\nVous trouverez ci-joint le bon de livraison correspondant à votre dernière commande. Si vous avez des questions ou besoin d\'autres informations, n\'hésitez pas à nous contacter.',
  },
  'new-invoice': {
    objet: 'Joindre votre facture',
    message: 'Bonjour,\n\nVous trouverez ci-joint votre facture. Si vous avez des questions ou besoin d\'autres informations, n\'hésitez pas à nous contacter.\n\nMerci encore de votre confiance.',
  },
  'recurring-invoices-templates': {
    objet: 'Votre facture récurrente',
    message: 'Bonjour,\n\nVeuillez trouver ci-joint votre facture récurrente. N\'hésitez pas à nous contacter pour toute question.',
  },
  'send-invoice-reminders': {
    objet: 'Rappel de paiement',
    message: 'Bonjour,\n\nNous vous rappelons qu\'un paiement est en attente. Merci de bien vouloir procéder au règlement dans les meilleurs délais.\n\nN\'hésitez pas à nous contacter en cas de question.',
  },
  'send-invoice-reminders-2': {
    objet: 'Rappel de facture à venir',
    message: 'Bonjour,\n\nNous souhaitons vous informer qu\'une facture sera bientôt émise. Veuillez vous assurer que toutes les informations sont à jour.\n\nCordialement.',
  },
};

const MAX_CHARS = 2000;

function ModelesEmail({ onClose, onSave }) {
  const [templates, setTemplates] = useState(
    EMAIL_TEMPLATES.map(t => ({
      ...t,
      objet: DEFAULT_MESSAGES[t.id]?.objet || '',
      message: DEFAULT_MESSAGES[t.id]?.message || '',
      recevoirCopie: false,
      envoyerCopie: false,
      isDefault: true,
    }))
  );
  const [selectedId, setSelectedId] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('');

  const selectedTemplate = templates.find(t => t.id === selectedId);

  const filteredTemplates = templates.filter(t => {
    const matchSearch = !searchTerm ||
      t.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      t.description.toLowerCase().includes(searchTerm.toLowerCase());
    return matchSearch;
  });

  const updateTemplate = (field, value) => {
    setTemplates(prev => prev.map(t =>
      t.id === selectedId ? { ...t, [field]: value } : t
    ));
  };

  const charsRestants = selectedTemplate
    ? MAX_CHARS - (selectedTemplate.message || '').length
    : MAX_CHARS;

  const handleSave = () => {
    if (onSave) onSave(templates);
  };

  return (
    <div className="compta-overlay">
      <div className="compta-overlay-content compta-email-overlay">
        <div className="compta-email-layout">
          {/* Panneau gauche - liste */}
          <div className="compta-email-list-panel">
            <div className="compta-email-list-header">
              <div className="compta-email-list-title-row">
                <h2 className="compta-email-list-title">
                  Modèles d'e-mail
                  <Icon name="chevron-down" size="sm" color="green" />
                </h2>
                <button className="compta-overlay-close" onClick={onClose}>
                  <Icon name="close" />
                </button>
              </div>

              <button className="compta-btn-create compta-email-add-btn">
                + Ajouter un modèle
              </button>

              <select
                className="compta-input"
                value={filterType}
                onChange={(e) => setFilterType(e.target.value)}
                style={{ marginTop: 12 }}
              >
                <option value="">Sélectionner...</option>
                <option value="vente">Documents de vente</option>
                <option value="rappel">Rappels</option>
              </select>

              <div className="compta-email-search">
                <Icon name="search" size="sm" />
                <input
                  type="text"
                  placeholder="Rechercher..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
            </div>

            <div className="compta-email-list-items">
              {filteredTemplates.map(t => (
                <button
                  key={t.id}
                  className={`compta-email-list-item ${selectedId === t.id ? 'active' : ''}`}
                  onClick={() => setSelectedId(t.id)}
                >
                  <strong>{t.name}</strong>
                  <span>{t.description}</span>
                </button>
              ))}
            </div>

            <div className="compta-email-list-footer">
              {filteredTemplates.length} éléments
            </div>
          </div>

          {/* Panneau droit - détail */}
          <div className="compta-email-detail-panel">
            {selectedTemplate ? (
              <>
                <div className="compta-email-detail-header">
                  <div>
                    <h2 className="compta-email-detail-title">{selectedTemplate.name}</h2>
                    <p className="compta-email-detail-desc">
                      Créez des modèles d'e-mail pour vos documents de vente et rappels.
                    </p>
                  </div>
                  <div className="compta-email-detail-actions">
                    <button className="compta-btn-outline-primary">
                      <Icon name="edit" size="sm" /> Renommer le modèle
                    </button>
                    <button className="compta-btn-icon" style={{ color: '#e53e3e' }}>
                      <Icon name="trash" /> Supprimer
                    </button>
                  </div>
                </div>

                <div className="compta-email-detail-body">
                  <div className="compta-email-detail-cols">
                    {/* Colonne gauche : destinataires + modèle par défaut */}
                    <div className="compta-email-col-left">
                      <h3 className="compta-email-section-title">Destinataires de l'e-mail</h3>

                      <label className="compta-checkbox-row">
                        <input
                          type="checkbox"
                          checked={selectedTemplate.recevoirCopie}
                          onChange={(e) => updateTemplate('recevoirCopie', e.target.checked)}
                        />
                        Recevoir une copie de l'e-mail
                      </label>

                      <label className="compta-checkbox-row">
                        <input
                          type="checkbox"
                          checked={selectedTemplate.envoyerCopie}
                          onChange={(e) => updateTemplate('envoyerCopie', e.target.checked)}
                        />
                        Envoyer une copie à d'autres destinataires
                      </label>

                      {selectedTemplate.envoyerCopie && (
                        <p className="compta-email-hint">
                          Ajoutez jusqu'à 4 destinataires. Séparez chaque adresse e-mail par un point-virgule.
                        </p>
                      )}

                      <div style={{ marginTop: 24 }}>
                        <h3 className="compta-email-section-title">Modèle par défaut</h3>
                        <div className="compta-email-default-badge">
                          <Icon name="check" size="sm" color="green" />
                          <div>
                            <strong style={{ color: 'var(--couleur-primaire)' }}>
                              Ce modèle est le modèle par défaut pour ce type d'e-mail.
                            </strong>
                            <p>Pour le modifier, définissez un autre modèle comme modèle par défaut.</p>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Colonne droite : message */}
                    <div className="compta-email-col-right">
                      <h3 className="compta-email-section-title">Message e-mail par défaut</h3>

                      <div className="compta-form-group">
                        <label className="compta-label">Objet</label>
                        <input
                          type="text"
                          className="compta-input"
                          value={selectedTemplate.objet}
                          onChange={(e) => updateTemplate('objet', e.target.value)}
                        />
                      </div>

                      <div className="compta-form-group">
                        <label className="compta-label">Message</label>
                        <div className="compta-email-editor">
                          <div className="compta-email-toolbar">
                            <button type="button" className="compta-email-toolbar-btn"><strong>B</strong></button>
                            <button type="button" className="compta-email-toolbar-btn"><em>I</em></button>
                            <button type="button" className="compta-email-toolbar-btn">
                              <Icon name="list" size="sm" />
                            </button>
                            <button type="button" className="compta-email-toolbar-btn">
                              <Icon name="list" size="sm" />
                            </button>
                          </div>
                          <textarea
                            className="compta-email-textarea"
                            value={selectedTemplate.message}
                            onChange={(e) => {
                              if (e.target.value.length <= MAX_CHARS) {
                                updateTemplate('message', e.target.value);
                              }
                            }}
                            rows={10}
                          />
                        </div>
                        <p className="compta-email-char-count">
                          {charsRestants.toLocaleString('fr-FR')} caractères restants
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="compta-email-detail-footer">
                  <button className="compta-btn-secondary" onClick={onClose}>Annuler</button>
                  <button className="compta-btn-outline-primary">Enregistrer comme nouveau modèle</button>
                  <button className="compta-btn-primary" onClick={handleSave}>Enregistrer</button>
                </div>
              </>
            ) : (
              <div className="compta-email-placeholder">
                <div className="compta-email-placeholder-circle">
                  <div className="compta-email-placeholder-inner" />
                </div>
                <p>SÉLECTIONNER UN ÉLÉMENT DANS LA LISTE</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default ModelesEmail;
