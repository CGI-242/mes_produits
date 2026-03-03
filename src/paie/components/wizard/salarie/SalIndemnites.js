import React, { useState } from 'react';
import WizardAccordion from '../WizardAccordion';
import Icon from '../../../../dashboard/Icon';
import '../WizardForms.css';

const PAGE_SIZE = 10;

const tableHeaderStyle = {
  background: '#1a3c34',
  color: '#fff',
  padding: '8px 12px',
  fontSize: 12,
  fontWeight: 600,
  textAlign: 'left',
  whiteSpace: 'nowrap',
};

function SalIndemnites({ data, onChange }) {
  const [filterType, setFilterType] = useState('');
  const [filterMotif, setFilterMotif] = useState('');
  const [filterDateDebut, setFilterDateDebut] = useState('');
  const [filterDateFin, setFilterDateFin] = useState('');
  const [filterProlongation, setFilterProlongation] = useState('');
  const [annee, setAnnee] = useState('en_cours');

  // Données vides par défaut (le salarié doit être enregistré d'abord)
  const compteurDroits = [];
  const historique = [];

  const totalPagesCompteur = Math.max(0, Math.ceil(compteurDroits.length / PAGE_SIZE));
  const totalPagesHistorique = Math.max(0, Math.ceil(historique.length / PAGE_SIZE));

  return (
    <div className="wizard-form-section">
      <h4>Indemnités arrêt travail</h4>

      {/* Compteur des droits du salarié */}
      <WizardAccordion title={
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
          Compteur des droits du salarié (en jours calendaires)
          <Icon name="info" size="sm" style={{ cursor: 'pointer' }} />
        </span>
      } defaultOpen>
        <div className="wizard-form-row" style={{ marginBottom: 12 }}>
          <div className="wizard-form-group">
            <label>Types d'arrêt</label>
            <input
              type="text"
              value="MAP, ATJ, MA, ATV - LEGAL (Hors Alsace Moselle)"
              readOnly
              style={{ background: '#f9fafb' }}
            />
          </div>
        </div>

        <div className="etab-table-wrapper">
          <table className="etab-table" style={{ fontSize: 12, width: '100%' }}>
            <thead>
              <tr>
                <th style={tableHeaderStyle}>
                  Tranches <span style={{ fontSize: 10 }}>+</span>
                </th>
                <th style={tableHeaderStyle}>Taux %</th>
                <th style={tableHeaderStyle}>Nb jours total indemnisables</th>
                <th style={tableHeaderStyle}>Nb jours déjà consommés</th>
                <th style={tableHeaderStyle}>Nb jours indemnisables restant</th>
              </tr>
            </thead>
            <tbody>
              {compteurDroits.length === 0 ? (
                <tr>
                  <td colSpan={5} style={{ textAlign: 'center', padding: 20, color: '#999', fontSize: 13 }}>
                    Aucune donnée
                  </td>
                </tr>
              ) : null}
            </tbody>
          </table>
        </div>

        <div className="paie-pagination" style={{ whiteSpace: 'nowrap', marginTop: 8 }}>
          <span style={{ whiteSpace: 'nowrap' }}>
            Voir <select className="pagination-select" value={PAGE_SIZE} readOnly><option>{PAGE_SIZE}</option></select> éléments
          </span>
          <span style={{ whiteSpace: 'nowrap' }}>
            Page <input className="pagination-input" type="text" value={totalPagesCompteur > 0 ? 1 : 0} readOnly style={{ width: 30, textAlign: 'center' }} /> sur {totalPagesCompteur}
          </span>
          <span style={{ whiteSpace: 'nowrap' }}>{compteurDroits.length} élément{compteurDroits.length !== 1 ? 's' : ''}</span>
        </div>
      </WizardAccordion>

      {/* Historique détaillé des droits */}
      <WizardAccordion title={
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
          Historique détaillé des droits
          <Icon name="info" size="sm" style={{ cursor: 'pointer' }} />
        </span>
      } defaultOpen>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
          <select
            value={annee}
            onChange={e => setAnnee(e.target.value)}
            style={{ fontSize: 13, padding: '6px 10px', borderRadius: 4, border: '1px solid #d1d5db' }}
          >
            <option value="en_cours">Année en cours</option>
            <option value="2025">2025</option>
            <option value="2024">2024</option>
          </select>
          <button
            type="button"
            style={{
              width: 32,
              height: 32,
              borderRadius: '50%',
              border: '1px solid #00815d',
              background: '#fff',
              color: '#00815d',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
            title="Télécharger"
          >
            <Icon name="download" size="sm" />
          </button>
        </div>

        <div className="etab-table-wrapper">
          <table className="etab-table" style={{ fontSize: 12, width: '100%' }}>
            <thead>
              <tr>
                <th style={tableHeaderStyle}>Type</th>
                <th style={tableHeaderStyle}>Motif d'arrêt</th>
                <th style={tableHeaderStyle}>
                  Date de début <span style={{ fontSize: 10 }}>+</span>
                </th>
                <th style={tableHeaderStyle}>Date de fin</th>
                <th style={tableHeaderStyle}>Prolongation</th>
              </tr>
              <tr className="etab-search-row">
                <th style={{ padding: '4px 6px' }}>
                  <div className="etab-search-cell">
                    <input type="text" value={filterType} onChange={e => setFilterType(e.target.value)} placeholder="" />
                    <span className="etab-search-icon"><Icon name="filter" size="sm" /></span>
                  </div>
                </th>
                <th style={{ padding: '4px 6px' }}>
                  <div className="etab-search-cell">
                    <input type="text" value={filterMotif} onChange={e => setFilterMotif(e.target.value)} placeholder="" />
                    <span className="etab-search-icon"><Icon name="filter" size="sm" /></span>
                  </div>
                </th>
                <th style={{ padding: '4px 6px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                    <input type="date" value={filterDateDebut} onChange={e => setFilterDateDebut(e.target.value)} style={{ fontSize: 11, flex: 1 }} />
                    <span><Icon name="filter" size="sm" /></span>
                  </div>
                </th>
                <th style={{ padding: '4px 6px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                    <input type="date" value={filterDateFin} onChange={e => setFilterDateFin(e.target.value)} style={{ fontSize: 11, flex: 1 }} />
                    <span><Icon name="filter" size="sm" /></span>
                  </div>
                </th>
                <th style={{ padding: '4px 6px' }}>
                  <div className="etab-search-cell">
                    <input type="text" value={filterProlongation} onChange={e => setFilterProlongation(e.target.value)} placeholder="" />
                    <span className="etab-search-icon"><Icon name="filter" size="sm" /></span>
                  </div>
                </th>
              </tr>
            </thead>
            <tbody>
              {historique.length === 0 ? (
                <tr>
                  <td colSpan={5} style={{ textAlign: 'center', padding: 20, color: '#999', fontSize: 13 }}>
                    Aucune donnée
                  </td>
                </tr>
              ) : null}
            </tbody>
          </table>
        </div>

        <div className="paie-pagination" style={{ whiteSpace: 'nowrap', marginTop: 8 }}>
          <span style={{ whiteSpace: 'nowrap' }}>
            Voir <select className="pagination-select" value={PAGE_SIZE} readOnly><option>{PAGE_SIZE}</option></select> éléments
          </span>
          <span style={{ whiteSpace: 'nowrap' }}>
            Page <input className="pagination-input" type="text" value={totalPagesHistorique > 0 ? 1 : 0} readOnly style={{ width: 30, textAlign: 'center' }} /> sur {totalPagesHistorique}
          </span>
          <span style={{ whiteSpace: 'nowrap' }}>{historique.length} élément{historique.length !== 1 ? 's' : ''}</span>
        </div>
      </WizardAccordion>
    </div>
  );
}

export default SalIndemnites;
