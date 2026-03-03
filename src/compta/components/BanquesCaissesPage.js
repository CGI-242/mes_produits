import React, { useState } from 'react';
import Icon from '../../dashboard/Icon';
import DrawerPanel from './DrawerPanel';
import { SAMPLE_BANQUES_CAISSES } from '../comptaData';

function BanquesCaissesPage({ banques: externalBanques, onSaveBanque, onDeleteBanque, onOpenConnexionBancaire }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [showDrawer, setShowDrawer] = useState(false);
  const [selectedItem, setSelectedItem] = useState(null);
  const [form, setForm] = useState({
    type: 'bancaire',
    intitule: '',
    journal: 'BQ',
    compteGeneral: '512110',
    iban: '',
    banque: '',
    bic: '',
    devise: 'EUR',
    inactif: false,
  });

  // Utiliser les banques externes si fournies, sinon les données d'exemple
  const items = externalBanques || SAMPLE_BANQUES_CAISSES;

  const handleOpenDrawer = (item) => {
    setSelectedItem(item);
    setForm({
      type: item ? item.type : 'bancaire',
      intitule: item ? item.intitule : '',
      journal: 'BQ',
      compteGeneral: item ? item.compteGeneral : '512110',
      iban: '',
      banque: '',
      bic: '',
      devise: item ? item.devise : 'EUR',
      inactif: false,
    });
    setShowDrawer(true);
  };

  const handleCloseDrawer = () => {
    setShowDrawer(false);
    setSelectedItem(null);
  };

  const handleChange = (field, value) => {
    setForm(prev => ({ ...prev, [field]: value }));
  };

  const handleSave = () => {
    if (onSaveBanque && !selectedItem) {
      onSaveBanque(form);
    }
    handleCloseDrawer();
  };

  const handleDelete = (id) => {
    if (onDeleteBanque) {
      onDeleteBanque(id);
    }
  };

  const filteredItems = items.filter(item =>
    (item.intitule || '').toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="compta-page">
      {/* En-tete */}
      <div className="compta-page-header">
        <div className="compta-page-header-left">
          <h1 className="compta-page-title">Banques / Caisses</h1>
        </div>
      </div>

      <div className="compta-page-toolbar">
        <button className="compta-btn-create" onClick={() => handleOpenDrawer(null)}>
          + Cr&eacute;er
        </button>
        <button
          className="compta-btn-outline-primary"
          style={{ opacity: 0.5, cursor: 'default', display: 'inline-flex', alignItems: 'center', gap: 6 }}
          disabled
        >
          <Icon name="refresh" size="sm" /> Tout synchroniser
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
        </div>
      </div>

      {/* Grille de cartes */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 20, padding: '20px 0' }}>
        {filteredItems.map(item => (
          <div
            key={item.id}
            style={{
              background: '#fff',
              border: '1px solid #e0e0e0',
              borderRadius: 8,
              boxShadow: '0 1px 4px rgba(0,0,0,0.06)',
              width: 300,
              display: 'flex',
              flexDirection: 'column',
              overflow: 'hidden',
            }}
          >
            {/* Contenu carte */}
            <div style={{ padding: 20 }}>
              <div style={{ marginBottom: 12 }}>
                <Icon
                  name={item.icon || (item.type === 'bancaire' ? 'building' : 'wallet')}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    width: 40,
                    height: 40,
                    borderRadius: '50%',
                    backgroundColor: item.type === 'bancaire' ? '#e6f4ef' : '#f3e8f9',
                    color: item.iconColor || (item.type === 'bancaire' ? '#00815d' : '#9b59b6'),
                    fontSize: 18,
                  }}
                />
              </div>
              <h3 style={{ margin: '0 0 8px', fontSize: 16, fontWeight: 600, color: '#333' }}>
                {item.intitule}
              </h3>
              <div style={{ fontSize: 24, fontWeight: 700, color: '#222', marginBottom: 12 }}>
                {item.solde || '0,00'} {item.devise || 'EUR'}
              </div>
              <div style={{ fontSize: 13, color: '#666', marginBottom: 4 }}>
                Compte g&eacute;n&eacute;ral : {item.compteGeneral || '-'}
              </div>
              <div style={{ fontSize: 13, color: '#666' }}>
                Derni&egrave;re mise &agrave; jour :
              </div>
            </div>

            {/* Barre d'actions */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 8,
                padding: '10px 16px',
                backgroundColor: '#f9f9f9',
                borderTop: '1px solid #e0e0e0',
                marginTop: 'auto',
              }}
            >
              {item.type === 'bancaire' && (
                <button
                  className="compta-btn-secondary"
                  style={{
                    color: '#00815d',
                    background: 'none',
                    border: 'none',
                    cursor: 'pointer',
                    fontSize: 13,
                    fontWeight: 500,
                    padding: '4px 8px',
                  }}
                  onClick={() => onOpenConnexionBancaire && onOpenConnexionBancaire()}
                >
                  Connecter
                </button>
              )}
              <button
                className="compta-btn-secondary"
                style={{
                  color: '#00815d',
                  background: 'none',
                  border: 'none',
                  cursor: 'pointer',
                  fontSize: 13,
                  fontWeight: 500,
                  padding: '4px 8px',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 4,
                }}
                onClick={() => handleOpenDrawer(item)}
              >
                <Icon name="edit" color="green" size="sm" /> Modifier
              </button>
              <button
                className="compta-btn-secondary"
                style={{
                  color: '#e74c3c',
                  background: 'none',
                  border: 'none',
                  cursor: 'pointer',
                  fontSize: 13,
                  fontWeight: 500,
                  padding: '4px 8px',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 4,
                }}
                onClick={() => handleDelete(item.id)}
              >
                <Icon name="trash" color="red" size="sm" /> Supprimer
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Footer */}
      <div className="compta-table-footer">
        &Eacute;l&eacute;ments : {filteredItems.length}
      </div>

      {/* Drawer d'edition */}
      <DrawerPanel
        open={showDrawer}
        onClose={handleCloseDrawer}
        title="Banques / Caisses"
        footer={
          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10 }}>
            <button className="compta-btn-secondary" onClick={handleCloseDrawer}>
              Annuler
            </button>
            <button className="compta-btn-primary" onClick={handleSave}>
              Enregistrer
            </button>
          </div>
        }
      >
        <div className="compta-form-group">
          <label className="compta-label">Type *</label>
          <select
            className="compta-input"
            value={form.type}
            onChange={(e) => handleChange('type', e.target.value)}
          >
            <option value="bancaire">Compte bancaire</option>
            <option value="caisse">Caisse</option>
          </select>
        </div>

        <div className="compta-form-group">
          <label className="compta-label">Intitul&eacute; *</label>
          <input
            type="text"
            className="compta-input"
            value={form.intitule}
            onChange={(e) => handleChange('intitule', e.target.value)}
          />
        </div>

        <div className="compta-form-group">
          <label className="compta-label">Journal</label>
          <select
            className="compta-input"
            value={form.journal}
            onChange={(e) => handleChange('journal', e.target.value)}
          >
            <option value="BQ">BQ</option>
          </select>
        </div>

        <div className="compta-form-group">
          <label className="compta-label">Compte g&eacute;n&eacute;ral</label>
          <select
            className="compta-input"
            value={form.compteGeneral}
            onChange={(e) => handleChange('compteGeneral', e.target.value)}
          >
            <option value="512110">512110 - Banque en Monnaie locale - 1</option>
          </select>
        </div>

        <div className="compta-form-group">
          <label className="compta-label">IBAN</label>
          <input
            type="text"
            className="compta-input"
            value={form.iban}
            onChange={(e) => handleChange('iban', e.target.value)}
          />
        </div>

        <div className="compta-form-group">
          <label className="compta-label">Banque</label>
          <input
            type="text"
            className="compta-input"
            value={form.banque}
            onChange={(e) => handleChange('banque', e.target.value)}
          />
        </div>

        <div className="compta-form-group">
          <label className="compta-label">BIC/SWIFT</label>
          <input
            type="text"
            className="compta-input"
            value={form.bic}
            onChange={(e) => handleChange('bic', e.target.value)}
          />
        </div>

        <div className="compta-form-group">
          <label className="compta-label">Devise</label>
          <input
            type="text"
            className="compta-input"
            value={form.devise}
            readOnly
            style={{ backgroundColor: '#f5f5f5' }}
          />
        </div>

        <div className="compta-form-group">
          <label className="compta-label">Inactif</label>
          <div
            onClick={() => handleChange('inactif', !form.inactif)}
            style={{
              width: 44,
              height: 24,
              borderRadius: 12,
              backgroundColor: form.inactif ? '#00815d' : '#ccc',
              position: 'relative',
              cursor: 'pointer',
              transition: 'background-color 0.2s',
            }}
          >
            <div
              style={{
                width: 20,
                height: 20,
                borderRadius: '50%',
                backgroundColor: '#fff',
                position: 'absolute',
                top: 2,
                left: form.inactif ? 22 : 2,
                transition: 'left 0.2s',
                boxShadow: '0 1px 3px rgba(0,0,0,0.2)',
              }}
            />
          </div>
        </div>
      </DrawerPanel>
    </div>
  );
}

export default BanquesCaissesPage;
