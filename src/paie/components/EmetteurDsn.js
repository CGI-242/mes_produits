import React, { useState } from 'react';
import Icon from '../../dashboard/Icon';

function EmetteurDsn() {
  const [typeEmetteur, setTypeEmetteur] = useState('etablissement');
  const [coordonnees, setCoordonnees] = useState({
    emetteur: '', siret: '', numero_voie: '', complement: '',
    code_postal: '', ville: '', distribution_etranger: '', pays: 'FRANCE'
  });
  const [responsable, setResponsable] = useState({
    contact: '', civilite: '', nom: '', prenom: '',
    qualite: '', email: '', telephone: '', fax: ''
  });

  const updateCoord = (key, val) => setCoordonnees(prev => ({ ...prev, [key]: val }));
  const updateResp = (key, val) => setResponsable(prev => ({ ...prev, [key]: val }));

  const labelStyle = { display: 'block', fontSize: 12, color: '#6b7280', marginBottom: 4 };
  const inputStyle = {
    width: '100%', padding: '8px 10px', fontSize: 13, border: '1px solid #d1d5db',
    borderRadius: 4, background: '#fff'
  };
  const warningInputStyle = {
    ...inputStyle, borderColor: '#f59e0b', background: '#fffbeb'
  };
  const warningIconStyle = {
    position: 'absolute', right: 10, top: '50%', transform: 'translateY(-50%)',
    color: '#f59e0b'
  };

  return (
    <div style={{ padding: 24 }}>
      <h2 style={{ fontSize: 20, fontWeight: 700, margin: '0 0 20px' }}>Emetteur</h2>

      <hr style={{ border: 'none', borderTop: '1px solid #e2e5ea', margin: '0 0 24px' }} />

      {/* Radio buttons */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 40, marginBottom: 32 }}>
        <label style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 14, cursor: 'pointer' }}>
          <input type="radio" name="typeEmetteur" value="etablissement"
            checked={typeEmetteur === 'etablissement'}
            onChange={() => setTypeEmetteur('etablissement')}
            style={{ accentColor: '#1a3c34' }}
          />
          L'établissement principal
        </label>
        <label style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 14, cursor: 'pointer' }}>
          <input type="radio" name="typeEmetteur" value="tiers"
            checked={typeEmetteur === 'tiers'}
            onChange={() => setTypeEmetteur('tiers')}
            style={{ accentColor: '#1a3c34' }}
          />
          Un tiers déclarant
        </label>
      </div>

      {/* Two columns */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 40 }}>
        {/* Left - Coordonnées */}
        <div>
          <h3 style={{ fontSize: 16, fontWeight: 600, marginBottom: 20 }}>Coordonnées</h3>

          <div style={{ marginBottom: 16 }}>
            <label style={labelStyle}>Emetteur</label>
            <input type="text" value={coordonnees.emetteur} onChange={e => updateCoord('emetteur', e.target.value)} style={inputStyle} />
          </div>
          <div style={{ marginBottom: 16 }}>
            <label style={labelStyle}>SIRET</label>
            <input type="text" value={coordonnees.siret} onChange={e => updateCoord('siret', e.target.value)} style={inputStyle} />
          </div>
          <div style={{ marginBottom: 16 }}>
            <label style={labelStyle}>Numéro et voie</label>
            <input type="text" value={coordonnees.numero_voie} onChange={e => updateCoord('numero_voie', e.target.value)} style={inputStyle} />
          </div>
          <div style={{ marginBottom: 16 }}>
            <label style={labelStyle}>Complément</label>
            <input type="text" value={coordonnees.complement} onChange={e => updateCoord('complement', e.target.value)} style={inputStyle} />
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 16 }}>
            <div>
              <label style={labelStyle}>Code postal</label>
              <input type="text" value={coordonnees.code_postal} onChange={e => updateCoord('code_postal', e.target.value)} style={inputStyle} />
            </div>
            <div>
              <label style={labelStyle}>Ville</label>
              <input type="text" value={coordonnees.ville} onChange={e => updateCoord('ville', e.target.value)} style={inputStyle} />
            </div>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
            <div>
              <label style={labelStyle}>Distribution à l'étranger</label>
              <input type="text" value={coordonnees.distribution_etranger} onChange={e => updateCoord('distribution_etranger', e.target.value)} style={inputStyle} />
            </div>
            <div>
              <label style={labelStyle}>Pays</label>
              <select value={coordonnees.pays} onChange={e => updateCoord('pays', e.target.value)}
                style={{ ...inputStyle, cursor: 'pointer' }}>
                <option value="FRANCE">FRANCE</option>
              </select>
            </div>
          </div>
        </div>

        {/* Right - Responsable */}
        <div>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 20 }}>
            <h3 style={{ fontSize: 16, fontWeight: 600, margin: 0 }}>Responsable</h3>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <span style={{ fontSize: 12, color: '#6b7280' }}>Sélection du contact</span>
              <select value={responsable.contact} onChange={e => updateResp('contact', e.target.value)}
                style={{ padding: '5px 8px', fontSize: 13, border: '1px solid #d1d5db', borderRadius: 3, minWidth: 160 }}>
                <option value="">Sélectionnez...</option>
              </select>
            </div>
          </div>

          <div style={{ marginBottom: 16 }}>
            <label style={labelStyle}>Civilité</label>
            <div style={{ position: 'relative' }}>
              <select value={responsable.civilite} onChange={e => updateResp('civilite', e.target.value)}
                style={warningInputStyle}>
                <option value="">Sélectionnez...</option>
                <option value="M">M.</option>
                <option value="Mme">Mme</option>
              </select>
              <Icon name="warning" size="sm" style={warningIconStyle} />
            </div>
          </div>
          <div style={{ marginBottom: 16 }}>
            <label style={labelStyle}>Nom</label>
            <div style={{ position: 'relative' }}>
              <input type="text" value={responsable.nom} onChange={e => updateResp('nom', e.target.value)} style={warningInputStyle} />
              <Icon name="warning" size="sm" style={warningIconStyle} />
            </div>
          </div>
          <div style={{ marginBottom: 16 }}>
            <label style={labelStyle}>Prénom</label>
            <div style={{ position: 'relative' }}>
              <input type="text" value={responsable.prenom} onChange={e => updateResp('prenom', e.target.value)} style={warningInputStyle} />
              <Icon name="warning" size="sm" style={warningIconStyle} />
            </div>
          </div>
          <div style={{ marginBottom: 16 }}>
            <label style={labelStyle}>Qualité</label>
            <select value={responsable.qualite} onChange={e => updateResp('qualite', e.target.value)}
              style={{ ...inputStyle, cursor: 'pointer' }}>
              <option value="">Sélectionnez...</option>
            </select>
          </div>
          <div style={{ marginBottom: 16 }}>
            <label style={labelStyle}>Email</label>
            <div style={{ position: 'relative' }}>
              <input type="email" value={responsable.email} onChange={e => updateResp('email', e.target.value)} style={warningInputStyle} />
              <Icon name="warning" size="sm" style={warningIconStyle} />
            </div>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
            <div>
              <label style={labelStyle}>Téléphone</label>
              <div style={{ position: 'relative' }}>
                <input type="text" value={responsable.telephone} onChange={e => updateResp('telephone', e.target.value)} style={warningInputStyle} />
                <Icon name="warning" size="sm" style={warningIconStyle} />
              </div>
            </div>
            <div>
              <label style={labelStyle}>Fax</label>
              <input type="text" value={responsable.fax} onChange={e => updateResp('fax', e.target.value)} style={inputStyle} />
            </div>
          </div>
        </div>
      </div>

      {/* Buttons */}
      <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 12, marginTop: 32 }}>
        <button style={{
          padding: '10px 24px', fontSize: 14, fontWeight: 600,
          color: '#fff', background: '#00815d', border: 'none',
          borderRadius: 20, cursor: 'pointer'
        }}>
          Enregistrer
        </button>
        <button style={{
          padding: '10px 24px', fontSize: 14, fontWeight: 500,
          color: '#374151', background: '#fff', border: '1px solid #d1d5db',
          borderRadius: 20, cursor: 'pointer'
        }}>
          Annuler
        </button>
      </div>
    </div>
  );
}

export default EmetteurDsn;
