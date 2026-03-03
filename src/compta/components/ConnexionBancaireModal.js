import React, { useState } from 'react';
import Icon from '../../dashboard/Icon';
import { BANQUES_CONNEXION } from '../comptaData';

const LOGO_COLORS = {
  CIC: '#e74c3c',
  SG: '#e74c3c',
  CM: '#c0392b',
  BNP: '#27ae60',
  Q: '#2c3e50',
  LCL: '#2980b9',
  BP: '#3498db',
  CA: '#27ae60',
  LBP: '#f39c12',
};

function ConnexionBancaireModal({ onClose }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [pays, setPays] = useState('France');

  const filteredBanques = BANQUES_CONNEXION.filter(b =>
    b.nom.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="compta-overlay" onClick={onClose}>
      <div
        className="compta-overlay-content"
        onClick={(e) => e.stopPropagation()}
        style={{
          backgroundColor: '#fff',
          borderRadius: 10,
          maxWidth: 800,
          width: '90%',
          maxHeight: '90vh',
          overflowY: 'auto',
          padding: 32,
          position: 'relative',
          boxShadow: '0 8px 32px rgba(0,0,0,0.18)',
        }}
      >
        {/* Bouton fermer */}
        <button
          className="compta-overlay-close"
          onClick={onClose}
          style={{
            position: 'absolute',
            top: 16,
            right: 16,
            background: 'none',
            border: 'none',
            fontSize: 24,
            cursor: 'pointer',
            color: '#666',
            lineHeight: 1,
          }}
        >
          &times;
        </button>

        {/* Description */}
        <p style={{ fontSize: 14, color: '#555', lineHeight: 1.6, marginBottom: 12 }}>
          R&eacute;duisez les t&acirc;ches fastidieuses de saisie de donn&eacute;es en connectant
          Sage &agrave; votre service bancaire en ligne. Chaque jour, nous v&eacute;rifierons
          automatiquement s'il y a de nouvelles op&eacute;rations et nous les
          t&eacute;l&eacute;chargerons d&egrave;s que possible.
        </p>
        <a
          href="#"
          style={{ color: '#00815d', fontSize: 14, textDecoration: 'none', fontWeight: 500 }}
          onClick={(e) => e.preventDefault()}
        >
          En savoir plus sur les connexions bancaires.
        </a>

        <div style={{ marginTop: 16, marginBottom: 20, fontSize: 14, color: '#555' }}>
          Compte g&eacute;n&eacute;ral : 512110
        </div>

        {/* Recherche */}
        <div style={{ display: 'flex', gap: 12, marginBottom: 24 }}>
          <div className="compta-form-group" style={{ flex: 1, margin: 0 }}>
            <div style={{ position: 'relative' }}>
              <Icon
                name="search"
                size="sm"
                style={{
                  position: 'absolute',
                  left: 10,
                  top: '50%',
                  transform: 'translateY(-50%)',
                  color: '#999',
                }}
              />
              <input
                type="text"
                className="compta-input"
                placeholder="Cherchez votre banque"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                style={{ paddingLeft: 34 }}
              />
            </div>
          </div>
          <div className="compta-form-group" style={{ width: 160, margin: 0 }}>
            <select
              className="compta-input"
              value={pays}
              onChange={(e) => setPays(e.target.value)}
            >
              <option value="France">France</option>
            </select>
          </div>
        </div>

        {/* Titre grille */}
        <p style={{ fontSize: 14, color: '#555', marginBottom: 16 }}>
          Ou choisissez parmi une de ces banques
        </p>

        {/* Grille de banques */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: 12,
          }}
        >
          {filteredBanques.map(banque => {
            const bgColor = LOGO_COLORS[banque.logo] || '#999';
            return (
              <div
                key={banque.id}
                style={{
                  backgroundColor: '#fff',
                  border: '1px solid #e0e0e0',
                  borderRadius: 8,
                  padding: 16,
                  display: 'flex',
                  alignItems: 'center',
                  gap: 12,
                  cursor: 'pointer',
                  transition: 'box-shadow 0.15s',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.boxShadow = '0 2px 8px rgba(0,0,0,0.1)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.boxShadow = 'none';
                }}
              >
                {/* Logo cercle */}
                <div
                  style={{
                    width: 40,
                    height: 40,
                    borderRadius: '50%',
                    backgroundColor: bgColor,
                    color: '#fff',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: 13,
                    fontWeight: 700,
                    flexShrink: 0,
                    letterSpacing: 0.5,
                  }}
                >
                  {banque.logo}
                </div>
                {/* Nom */}
                <span style={{ fontSize: 13, color: '#333', fontWeight: 500 }}>
                  {banque.nom}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default ConnexionBancaireModal;
