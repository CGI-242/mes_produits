import React, { useState } from 'react';
import Icon from '../../dashboard/Icon';

function ContactDrawer({ onClose, onSave }) {
  const [civilite, setCivilite] = useState('');
  const [contactPrincipal, setContactPrincipal] = useState(true);
  const [prenom, setPrenom] = useState('');
  const [nom, setNom] = useState('');
  const [fonction, setFonction] = useState('');
  const [departement, setDepartement] = useState('');
  const [telephones, setTelephones] = useState([]);
  const [emails, setEmails] = useState([]);
  const [sites, setSites] = useState([]);

  const addTelephone = () => setTelephones([...telephones, { principal: false, type: '', numero: '' }]);
  const addEmail = () => setEmails([...emails, { principal: false, type: '', email: '' }]);
  const addSite = () => setSites([...sites, { nom: '', lien: '' }]);

  const removeTelephone = (i) => setTelephones(telephones.filter((_, idx) => idx !== i));
  const removeEmail = (i) => setEmails(emails.filter((_, idx) => idx !== i));
  const removeSite = (i) => setSites(sites.filter((_, idx) => idx !== i));

  const handleSave = () => {
    if (onSave) onSave({
      civilite, contactPrincipal, prenom, nom, fonction, departement,
      telephones, emails, sites,
    });
  };

  return (
    <div className="tiers-contact-drawer-overlay" onClick={onClose}>
      <div className="tiers-contact-drawer" onClick={(e) => e.stopPropagation()}>
        <div className="tiers-contact-drawer-header">
          <h2>Informations sur le contact</h2>
          <button className="compta-overlay-close" onClick={onClose}>
            <Icon name="close" />
          </button>
        </div>

        <div className="tiers-contact-drawer-body">
          <div className="compta-form-row" style={{ gap: 16 }}>
            <div className="compta-form-group" style={{ flex: 1 }}>
              <label className="compta-label">Civilité</label>
              <select className="compta-input" value={civilite}
                onChange={(e) => setCivilite(e.target.value)}>
                <option value="">Sélectionner...</option>
                <option value="M.">M.</option>
                <option value="Mme">Mme</option>
              </select>
            </div>
            <div className="compta-form-group" style={{ flex: 0 }}>
              <label className="compta-label">Contact principal</label>
              <button type="button" className={`tiers-toggle ${contactPrincipal ? 'on' : ''}`}
                onClick={() => setContactPrincipal(!contactPrincipal)}>
                {contactPrincipal ? 'ON' : 'OFF'}
              </button>
            </div>
          </div>

          <div className="compta-form-row" style={{ gap: 16 }}>
            <div className="compta-form-group" style={{ flex: 1 }}>
              <label className="compta-label">Prénom</label>
              <input type="text" className="compta-input" value={prenom}
                onChange={(e) => setPrenom(e.target.value)} />
            </div>
            <div className="compta-form-group" style={{ flex: 1 }}>
              <label className="compta-label">Nom de famille</label>
              <input type="text" className="compta-input" value={nom}
                onChange={(e) => setNom(e.target.value)} />
            </div>
          </div>

          <div className="compta-form-row" style={{ gap: 16 }}>
            <div className="compta-form-group" style={{ flex: 1 }}>
              <label className="compta-label">Fonction</label>
              <input type="text" className="compta-input" value={fonction}
                onChange={(e) => setFonction(e.target.value)} />
            </div>
            <div className="compta-form-group" style={{ flex: 1 }}>
              <label className="compta-label">Département / Service</label>
              <select className="compta-input" value={departement}
                onChange={(e) => setDepartement(e.target.value)}>
                <option value="">Sélectionner...</option>
                <option value="Direction">Direction</option>
                <option value="Commercial">Commercial</option>
                <option value="Comptabilité">Comptabilité</option>
                <option value="RH">RH</option>
              </select>
            </div>
          </div>

          {/* Téléphone */}
          <div className="tiers-contact-section">
            <label className="compta-label">Téléphone</label>
            <button className="compta-btn-create compta-btn-sm" onClick={addTelephone}>+ Ajouter</button>
            <table className="compta-table" style={{ marginTop: 8 }}>
              <thead>
                <tr>
                  <th>Principal</th>
                  <th>Type</th>
                  <th>Numéro</th>
                  <th>Supprimer</th>
                </tr>
              </thead>
              <tbody>
                {telephones.length === 0 ? (
                  <tr><td colSpan={4} style={{ textAlign: 'center', padding: 12, color: 'var(--couleur-texte-secondaire)' }}>Aucun élément à afficher.</td></tr>
                ) : (
                  telephones.map((t, i) => (
                    <tr key={i}>
                      <td><input type="checkbox" checked={t.principal}
                        onChange={(e) => {
                          const updated = [...telephones];
                          updated[i] = { ...updated[i], principal: e.target.checked };
                          setTelephones(updated);
                        }} /></td>
                      <td><select className="compta-input" value={t.type}
                        onChange={(e) => {
                          const updated = [...telephones];
                          updated[i] = { ...updated[i], type: e.target.value };
                          setTelephones(updated);
                        }}>
                        <option value="">Type</option>
                        <option value="Mobile">Mobile</option>
                        <option value="Fixe">Fixe</option>
                      </select></td>
                      <td><input type="text" className="compta-input" value={t.numero}
                        onChange={(e) => {
                          const updated = [...telephones];
                          updated[i] = { ...updated[i], numero: e.target.value };
                          setTelephones(updated);
                        }} /></td>
                      <td><button className="tiers-action-link red" onClick={() => removeTelephone(i)}>
                        <Icon name="trash" size="sm" />
                      </button></td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          {/* E-mail */}
          <div className="tiers-contact-section">
            <label className="compta-label">E-mail</label>
            <button className="compta-btn-create compta-btn-sm" onClick={addEmail}>+ Ajouter</button>
            <table className="compta-table" style={{ marginTop: 8 }}>
              <thead>
                <tr>
                  <th>Principal</th>
                  <th>Type</th>
                  <th>E-mail</th>
                  <th>Supprimer</th>
                </tr>
              </thead>
              <tbody>
                {emails.length === 0 ? (
                  <tr><td colSpan={4} style={{ textAlign: 'center', padding: 12, color: 'var(--couleur-texte-secondaire)' }}>Aucun élément à afficher.</td></tr>
                ) : (
                  emails.map((e, i) => (
                    <tr key={i}>
                      <td><input type="checkbox" checked={e.principal}
                        onChange={(ev) => {
                          const updated = [...emails];
                          updated[i] = { ...updated[i], principal: ev.target.checked };
                          setEmails(updated);
                        }} /></td>
                      <td><select className="compta-input" value={e.type}
                        onChange={(ev) => {
                          const updated = [...emails];
                          updated[i] = { ...updated[i], type: ev.target.value };
                          setEmails(updated);
                        }}>
                        <option value="">Type</option>
                        <option value="Pro">Pro</option>
                        <option value="Perso">Perso</option>
                      </select></td>
                      <td><input type="email" className="compta-input" value={e.email}
                        onChange={(ev) => {
                          const updated = [...emails];
                          updated[i] = { ...updated[i], email: ev.target.value };
                          setEmails(updated);
                        }} /></td>
                      <td><button className="tiers-action-link red" onClick={() => removeEmail(i)}>
                        <Icon name="trash" size="sm" />
                      </button></td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          {/* Site Internet / Réseau social */}
          <div className="tiers-contact-section">
            <label className="compta-label">Site Internet / Réseau social</label>
            <button className="compta-btn-create compta-btn-sm" onClick={addSite}>+ Ajouter</button>
            <table className="compta-table" style={{ marginTop: 8 }}>
              <thead>
                <tr>
                  <th>Nom</th>
                  <th>Lien</th>
                  <th>Supprimer</th>
                </tr>
              </thead>
              <tbody>
                {sites.length === 0 ? (
                  <tr><td colSpan={3} style={{ textAlign: 'center', padding: 12, color: 'var(--couleur-texte-secondaire)' }}>Aucun élément à afficher.</td></tr>
                ) : (
                  sites.map((s, i) => (
                    <tr key={i}>
                      <td><input type="text" className="compta-input" value={s.nom}
                        onChange={(e) => {
                          const updated = [...sites];
                          updated[i] = { ...updated[i], nom: e.target.value };
                          setSites(updated);
                        }} /></td>
                      <td><input type="url" className="compta-input" value={s.lien}
                        onChange={(e) => {
                          const updated = [...sites];
                          updated[i] = { ...updated[i], lien: e.target.value };
                          setSites(updated);
                        }} /></td>
                      <td><button className="tiers-action-link red" onClick={() => removeSite(i)}>
                        <Icon name="trash" size="sm" />
                      </button></td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

        <div className="tiers-contact-drawer-footer">
          <button className="compta-btn-secondary" onClick={onClose}>Annuler</button>
          <button className="compta-btn-primary" onClick={handleSave}>Enregistrer</button>
        </div>
      </div>
    </div>
  );
}

export default ContactDrawer;
