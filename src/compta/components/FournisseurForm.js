import React, { useState } from 'react';
import Icon from '../../dashboard/Icon';

const TABS = [
  { id: 'identification', label: 'Identification' },
  { id: 'contacts', label: 'Contacts' },
  { id: 'conditions-paiement', label: 'Conditions de paiement' },
];

function FournisseurForm({ onClose, onSave, onOpenContact }) {
  const [activeTab, setActiveTab] = useState('identification');
  const [recherche, setRecherche] = useState('');
  const [codeTiers, setCodeTiers] = useState('');
  const [raisonSociale, setRaisonSociale] = useState('');
  const [nomCommercial, setNomCommercial] = useState('');
  const [pays, setPays] = useState('FR - FR');
  const [siret, setSiret] = useState('');
  const [tvaIntra, setTvaIntra] = useState('');
  const [codeNaf, setCodeNaf] = useState('');
  const [domaineActivite, setDomaineActivite] = useState('');
  const [commentaires, setCommentaires] = useState('');
  const [enSommeil, setEnSommeil] = useState(false);
  const [compte, setCompte] = useState('401000 – Fournisseurs');
  const [compteAchat, setCompteAchat] = useState('601020 – Achats matières 20%');
  const [tvaEncaissement, setTvaEncaissement] = useState(false);
  const [contacts, setContacts] = useState([]);
  const [conditionPaiement, setConditionPaiement] = useState('Paiement comptant');
  const [modePaiement, setModePaiement] = useState('');

  const handleSave = () => {
    if (!raisonSociale.trim()) return;
    if (onSave) onSave({
      codeTiers, raisonSociale, nomCommercial, pays, siret, tvaIntra,
      codeNaf, domaineActivite, commentaires, enSommeil, compte, compteAchat,
      tvaEncaissement, contacts,
    });
  };

  return (
    <div className="compta-overlay">
      <div className="compta-overlay-content tiers-form-overlay">
        <button className="tiers-form-close" onClick={onClose}>
          <Icon name="close" />
        </button>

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
                <h3 className="tiers-form-section-title">Identité de l'entreprise</h3>

                <h4 className="tiers-form-subsection">Recherche d'une entreprise</h4>
                <p className="tiers-form-hint">Renseignez un nom d'entreprise ou un SIRET/SIREN</p>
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

                <h3 className="tiers-form-section-title" style={{ marginTop: 24 }}>Information complémentaire</h3>
                <div className="compta-form-group">
                  <label className="compta-label">Commentaires</label>
                  <textarea className="compta-input compta-textarea" rows={4} value={commentaires}
                    onChange={(e) => setCommentaires(e.target.value)} />
                </div>

                <div className="tiers-toggle-row">
                  <label className="compta-label">En sommeil</label>
                  <button type="button" className={`tiers-toggle ${enSommeil ? 'on' : ''}`}
                    onClick={() => setEnSommeil(!enSommeil)}>
                    {enSommeil ? 'ON' : 'OFF'}
                  </button>
                </div>
              </div>

              <div className="tiers-form-col-right">
                <h3 className="tiers-form-section-title">Adresse et coordonnées</h3>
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
                    <option value="401000 – Fournisseurs">401000 – Fournisseurs</option>
                  </select>
                </div>
                <div className="compta-form-group">
                  <label className="compta-label">Compte d'achat</label>
                  <select className="compta-input" value={compteAchat}
                    onChange={(e) => setCompteAchat(e.target.value)}>
                    <option value="601020 – Achats matières 20%">601020 – Achats matières 20%</option>
                  </select>
                </div>
                <div className="tiers-toggle-row">
                  <label className="compta-label">TVA sur encaissement</label>
                  <button type="button" className={`tiers-toggle ${tvaEncaissement ? 'on' : ''}`}
                    onClick={() => setTvaEncaissement(!tvaEncaissement)}>
                    {tvaEncaissement ? 'ON' : 'OFF'}
                  </button>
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
                  </select>
                </div>
                <div className="compta-form-group" style={{ flex: 1 }}>
                  <label className="compta-label">Jours de paiement du fournisseur</label>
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

export default FournisseurForm;
