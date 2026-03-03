import React, { useState } from 'react';
import Icon from '../../dashboard/Icon';

const TABS = [
  { id: 'identification', label: 'Identification' },
  { id: 'contacts', label: 'Contacts' },
  { id: 'conditions-paiement', label: 'Conditions de paiement' },
  { id: 'adresses', label: 'Adresses' },
  { id: 'conditions-vente', label: 'Conditions de vente' },
];

function ClientForm({ onClose, onSave, onOpenContact }) {
  const [activeTab, setActiveTab] = useState('identification');
  const [typeClient, setTypeClient] = useState('entreprise');
  const [recherche, setRecherche] = useState('');
  const [codeTiers, setCodeTiers] = useState('');
  const [raisonSociale, setRaisonSociale] = useState('');
  const [nomCommercial, setNomCommercial] = useState('');
  const [pays, setPays] = useState('FR - FR');
  const [siret, setSiret] = useState('');
  const [tvaIntra, setTvaIntra] = useState('');
  const [langue, setLangue] = useState('Français');
  const [codeNaf, setCodeNaf] = useState('');
  const [domaineActivite, setDomaineActivite] = useState('');
  const [commentaires, setCommentaires] = useState('');
  const [piedFacture, setPiedFacture] = useState('');
  const [enSommeil, setEnSommeil] = useState(false);
  const [typeAdresse, setTypeAdresse] = useState('fr.siren');
  const [adresseFacturation, setAdresseFacturation] = useState('');
  const [compte, setCompte] = useState('411000 – Clients');
  const [compteAcompte, setCompteAcompte] = useState('419100 – Clients – Avances et acomptes reçus sur commandes');
  const [contacts, setContacts] = useState([]);
  const [conditionPaiement, setConditionPaiement] = useState('Paiement comptant');
  const [modePaiement, setModePaiement] = useState('');

  const handleSave = () => {
    if (!raisonSociale.trim()) return;
    if (onSave) onSave({
      typeClient, codeTiers, raisonSociale, nomCommercial, pays, siret,
      tvaIntra, langue, codeNaf, domaineActivite, commentaires, piedFacture,
      enSommeil, typeAdresse, adresseFacturation, compte, compteAcompte, contacts,
    });
  };

  return (
    <div className="compta-overlay">
      <div className="compta-overlay-content tiers-form-overlay">
        <button className="tiers-form-close" onClick={onClose}>
          <Icon name="close" />
        </button>

        {/* Banner facturation */}
        <div className="tiers-form-banner">
          <Icon name="alert-triangle" size="sm" />
          <div>
            <strong>L'information Type de client est obligatoire pour la facturation électronique.</strong>
            <p>Afin de vous assurer que les dossiers de vos clients sont conformes aux exigences de la facturation électronique, sélectionnez un Type de client parmi Entreprise ou Particulier.</p>
          </div>
        </div>

        {/* Soldes */}
        <div className="tiers-form-soldes">
          <div className="tiers-solde-card">
            <span className="tiers-solde-amount">0,00 €</span>
            <span className="tiers-solde-label">Solde comptable</span>
          </div>
          <div className="tiers-solde-card">
            <span className="tiers-solde-amount">0,00 €</span>
            <span className="tiers-solde-label">Règlements en attente échus</span>
          </div>
        </div>

        {/* Onglets */}
        <div className="tiers-form-tabs">
          {TABS.map(tab => (
            <button
              key={tab.id}
              className={`tiers-form-tab ${activeTab === tab.id ? 'active' : ''}`}
              onClick={() => setActiveTab(tab.id)}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="tiers-form-body">
          {activeTab === 'identification' && (
            <div className="tiers-form-cols">
              <div className="tiers-form-col-left">
                <h3 className="tiers-form-section-title">Information de l'entreprise</h3>

                <div className="tiers-form-field-group">
                  <label className="compta-label">Type de client</label>
                  <label className="tiers-radio-option">
                    <input type="radio" name="typeClient" value="entreprise"
                      checked={typeClient === 'entreprise'} onChange={(e) => setTypeClient(e.target.value)} />
                    <div>
                      <strong>Entreprise</strong>
                      <span>Sociétés, auto-entrepreneur et autres entreprises</span>
                    </div>
                  </label>
                  <label className="tiers-radio-option">
                    <input type="radio" name="typeClient" value="particulier"
                      checked={typeClient === 'particulier'} onChange={(e) => setTypeClient(e.target.value)} />
                    <div>
                      <strong>Particulier</strong>
                      <span>Consommateurs privés</span>
                    </div>
                  </label>
                </div>

                <h4 className="tiers-form-subsection">Recherche d'une entreprise</h4>
                <p className="tiers-form-hint">Saisir un nom d'entreprise ou un SIRET/SIREN</p>
                <div className="tiers-search-row">
                  <input type="text" className="compta-input" value={recherche}
                    onChange={(e) => setRecherche(e.target.value)} />
                  <button className="compta-btn-outline-primary">Rechercher</button>
                </div>

                <div className="compta-form-group">
                  <label className="compta-label">Code de tiers</label>
                  <input type="text" className="compta-input" value={codeTiers}
                    onChange={(e) => setCodeTiers(e.target.value)} />
                </div>
                <div className="compta-form-group">
                  <label className="compta-label">Raison sociale <span className="required">*</span></label>
                  <input type="text" className="compta-input" value={raisonSociale}
                    onChange={(e) => setRaisonSociale(e.target.value)} required />
                </div>
                <div className="compta-form-group">
                  <label className="compta-label">Nom commercial</label>
                  <input type="text" className="compta-input" value={nomCommercial}
                    onChange={(e) => setNomCommercial(e.target.value)} />
                </div>
                <div className="compta-form-group">
                  <label className="compta-label">Pays</label>
                  <select className="compta-input" value={pays} onChange={(e) => setPays(e.target.value)}>
                    <option value="FR - FR">FR - FR</option>
                    <option value="BE - BE">BE - BE</option>
                    <option value="CH - CH">CH - CH</option>
                  </select>
                </div>
                <div className="compta-form-group">
                  <label className="compta-label">SIRET/SIREN ou Numéro d'identification</label>
                  <input type="text" className="compta-input" value={siret}
                    onChange={(e) => setSiret(e.target.value)} />
                </div>
                <div className="compta-form-group">
                  <label className="compta-label">N° de TVA intracommunautaire</label>
                  <input type="text" className="compta-input" value={tvaIntra}
                    onChange={(e) => setTvaIntra(e.target.value)} />
                </div>
                <div className="compta-form-group">
                  <label className="compta-label">Langue</label>
                  <p className="tiers-form-hint">S'applique aux titres de sections et aux en-têtes de colonnes dans les PDF des documents de vente.</p>
                  <select className="compta-input" value={langue} onChange={(e) => setLangue(e.target.value)}>
                    <option value="Français">Français</option>
                    <option value="English">English</option>
                  </select>
                </div>
                <div className="compta-form-group">
                  <label className="compta-label">Code NAF / APE</label>
                  <input type="text" className="compta-input" value={codeNaf}
                    onChange={(e) => setCodeNaf(e.target.value)} />
                </div>
                <div className="compta-form-group">
                  <label className="compta-label">Domaine d'activité</label>
                  <select className="compta-input" value={domaineActivite}
                    onChange={(e) => setDomaineActivite(e.target.value)}>
                    <option value="">Sélectionner...</option>
                    <option value="Commerce">Commerce</option>
                    <option value="Industrie">Industrie</option>
                    <option value="Services">Services</option>
                  </select>
                </div>

                <h3 className="tiers-form-section-title" style={{ marginTop: 24 }}>Informations complémentaires</h3>
                <div className="compta-form-group">
                  <label className="compta-label">Commentaires</label>
                  <textarea className="compta-input compta-textarea" rows={4} value={commentaires}
                    onChange={(e) => setCommentaires(e.target.value)} />
                </div>

                <div className="compta-form-group">
                  <label className="compta-label">Informations de pied de facture</label>
                  <p className="tiers-form-hint">Ajoutez des mentions légales ou d'autres informations que vous souhaitez afficher en pied de facture pour ce client.</p>
                  <div className="tiers-rich-editor">
                    <textarea className="compta-input compta-textarea" rows={3} value={piedFacture}
                      onChange={(e) => setPiedFacture(e.target.value)} />
                    <div className="tiers-rich-toolbar">
                      <button type="button"><strong>B</strong></button>
                      <button type="button"><em>I</em></button>
                      <button type="button"><u>U</u></button>
                      <button type="button"><s>S</s></button>
                      <button type="button"><Icon name="list" size="sm" /></button>
                      <button type="button"><Icon name="list" size="sm" /></button>
                    </div>
                  </div>
                </div>

                <div className="tiers-toggle-row">
                  <label className="compta-label">En sommeil</label>
                  <button
                    type="button"
                    className={`tiers-toggle ${enSommeil ? 'on' : ''}`}
                    onClick={() => setEnSommeil(!enSommeil)}
                  >
                    {enSommeil ? 'ON' : 'OFF'}
                  </button>
                </div>
              </div>

              <div className="tiers-form-col-right">
                <h3 className="tiers-form-section-title">Adresse de facturation électronique</h3>
                <p className="tiers-form-hint">Saisissez l'adresse et le type de facturation électronique de votre client pour répondre aux exigences de la facturation électronique.</p>

                <div className="compta-form-group">
                  <label className="compta-label">Type d'adresse</label>
                  <select className="compta-input" value={typeAdresse}
                    onChange={(e) => setTypeAdresse(e.target.value)}>
                    <option value="fr.siren">fr.siren</option>
                    <option value="fr.siret">fr.siret</option>
                  </select>
                </div>
                <div className="compta-form-group">
                  <label className="compta-label">Adresse</label>
                  <input type="text" className="compta-input" value={adresseFacturation}
                    onChange={(e) => setAdresseFacturation(e.target.value)} />
                </div>

                <h3 className="tiers-form-section-title" style={{ marginTop: 24 }}>Adresse et coordonnées</h3>
                <div className="compta-form-group">
                  <label className="compta-label">Adresse principale</label>
                  <div className="tiers-address-card">
                    <div className="tiers-address-content" />
                    <button type="button" className="tiers-address-edit">
                      <Icon name="edit" size="sm" color="green" /> Modifier
                    </button>
                  </div>
                </div>

                <div className="compta-form-group">
                  <label className="compta-label">Contact principal</label>
                  <div className="tiers-address-card">
                    <div className="tiers-address-content" />
                    <button type="button" className="tiers-address-edit">
                      <Icon name="edit" size="sm" color="green" /> Modifier
                    </button>
                  </div>
                </div>

                <h3 className="tiers-form-section-title" style={{ marginTop: 24 }}>Informations comptables</h3>
                <div className="compta-form-group">
                  <label className="compta-label">Compte</label>
                  <select className="compta-input" value={compte}
                    onChange={(e) => setCompte(e.target.value)}>
                    <option value="411000 – Clients">411000 – Clients</option>
                  </select>
                </div>
                <div className="compta-form-group">
                  <label className="compta-label">Compte d'acompte</label>
                  <select className="compta-input" value={compteAcompte}
                    onChange={(e) => setCompteAcompte(e.target.value)}>
                    <option value="419100 – Clients – Avances et acomptes reçus sur commandes">
                      419100 – Clients – Avances et acomptes reçus sur commandes
                    </option>
                  </select>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'contacts' && (
            <div className="tiers-tab-content">
              <button className="compta-btn-create" onClick={onOpenContact}>+ Ajouter</button>
              {contacts.length === 0 ? (
                <div className="tiers-empty-tab" />
              ) : (
                contacts.map((c, i) => (
                  <div key={i} className="tiers-contact-card">
                    <label className="compta-checkbox-row">
                      <input type="checkbox" checked={c.principal} readOnly />
                      Contact principal
                    </label>
                    <div className="tiers-contact-card-actions">
                      <button className="tiers-action-link green"><Icon name="edit" size="sm" /> Modifier</button>
                      <button className="tiers-action-link red"><Icon name="trash" size="sm" /> Supprimer</button>
                    </div>
                  </div>
                ))
              )}
            </div>
          )}

          {activeTab === 'conditions-paiement' && (
            <div className="tiers-tab-content">
              <div className="compta-form-row" style={{ gap: 16 }}>
                <div className="compta-form-group" style={{ flex: 1 }}>
                  <label className="compta-label">Condition de paiement</label>
                  <select className="compta-input" value={conditionPaiement}
                    onChange={(e) => setConditionPaiement(e.target.value)}>
                    <option>Paiement comptant</option>
                    <option>30 jours</option>
                    <option>60 jours</option>
                  </select>
                </div>
                <div className="compta-form-group" style={{ flex: 1 }}>
                  <label className="compta-label">Mode de paiement</label>
                  <select className="compta-input" value={modePaiement}
                    onChange={(e) => setModePaiement(e.target.value)}>
                    <option value="">Sélectionner...</option>
                    <option>Virement</option>
                    <option>Chèque</option>
                    <option>Prélèvement</option>
                  </select>
                </div>
                <div className="compta-form-group" style={{ flex: 1 }}>
                  <label className="compta-label">Jours de paiement du client</label>
                  <select className="compta-input">
                    <option value="">Sélectionner...</option>
                  </select>
                </div>
              </div>
              <button className="compta-btn-create" style={{ marginTop: 12 }}>+ Ajouter</button>
              <div className="tiers-echeance-card">
                <p><strong>1ère échéance</strong></p>
                <p><strong>Montant restant</strong></p>
                <p>Paiement dû après 0 jours</p>
                <div className="tiers-contact-card-actions">
                  <button className="tiers-action-link green"><Icon name="edit" size="sm" /> Modifier</button>
                  <button className="tiers-action-link red"><Icon name="trash" size="sm" /> Supprimer</button>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'adresses' && (
            <div className="tiers-tab-content">
              <div className="tiers-tab-placeholder">
                <p>Gérez les adresses de livraison et de facturation de ce client.</p>
              </div>
            </div>
          )}

          {activeTab === 'conditions-vente' && (
            <div className="tiers-tab-content">
              <div className="tiers-tab-placeholder">
                <p>Configurez les conditions de vente spécifiques à ce client.</p>
              </div>
            </div>
          )}
        </div>

        <div className="tiers-form-footer">
          <button className="compta-btn-secondary" onClick={onClose}>Annuler</button>
          <button className="compta-btn-primary" onClick={handleSave} disabled={!raisonSociale.trim()}>
            Enregistrer
          </button>
        </div>
      </div>
    </div>
  );
}

export default ClientForm;
