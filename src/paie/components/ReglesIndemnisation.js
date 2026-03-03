import React, { useState } from 'react';
import Icon from '../../dashboard/Icon';
import WizardAccordion from './wizard/WizardAccordion';
import '../Paie.css';
import './wizard/WizardForms.css';

/* ========================================
   DONNEES PAR DEFAUT
   ======================================== */

const DEFAULT_REGLES = [
  {
    id: 1,
    libelle: 'LEGAL (Hors Alsace Moselle)',
    debut_validite: '',
    fin_validite: '',
    origine: 'Légal',
    type_arret: 'MAP,ATJ,MA,ATV',
  },
  {
    id: 2,
    libelle: 'LEGAL Alsace Moselle',
    debut_validite: '',
    fin_validite: '',
    origine: 'Légal',
    type_arret: 'MAP,ATJ,MA,ATV',
  },
];

const TYPES_ABSENCE = [
  { id: 'accident_trajet', label: 'Accident de Trajet', carence: 0, periode: '12 mois glissant' },
  { id: 'accident_travail', label: 'Accident de Travail', carence: 0, periode: '12 mois glissant' },
  { id: 'maladie', label: 'Maladie', carence: 0, periode: '12 mois glissant' },
  { id: 'maladie_pro', label: 'Maladie Professionnelle', carence: 0, periode: '12 mois glissant' },
];

const PERIODES_OPTIONS = [
  '12 mois glissant',
  '24 mois glissant',
  '36 mois glissant',
];

const ZONES_GEOGRAPHIQUES = [
  'Toutes',
  'Alsace Moselle',
  'Hors Alsace Moselle',
];

const POPULATIONS = [
  'Tous les salariés',
  'Cadres',
  'Non cadres',
  'Employés',
  'Ouvriers',
];

const DEFAULT_DROIT_ROW = {
  min: 0,
  max: 99,
  tranche1_jrs: 0,
  tranche1_taux: '0,00',
  tranche2_jrs: 0,
  tranche2_taux: '0,00',
  tranche3_jrs: 0,
  tranche3_taux: '0,00',
  tranche4_jrs: 0,
  tranche4_taux: '0,00',
};

/* ========================================
   COMPOSANT PRINCIPAL
   ======================================== */

function ReglesIndemnisation() {
  const [regles, setRegles] = useState(DEFAULT_REGLES);
  const [showModal, setShowModal] = useState(false);
  const [sortAsc, setSortAsc] = useState(true);
  const [pageSize, setPageSize] = useState(10);

  /* Filtres tableau principal */
  const [filterLibelle, setFilterLibelle] = useState('');
  const [filterDebut, setFilterDebut] = useState('');
  const [filterFin, setFilterFin] = useState('');
  const [filterOrigine, setFilterOrigine] = useState('');
  const [filterType, setFilterType] = useState('');

  /* Etat du formulaire modal */
  const [formLibelle, setFormLibelle] = useState('');
  const [formDateDebut, setFormDateDebut] = useState('');
  const [formDateFin, setFormDateFin] = useState('');
  const [formTouched, setFormTouched] = useState(false);

  /* Section 1 : Types d'absence */
  const [absenceRows, setAbsenceRows] = useState(
    TYPES_ABSENCE.map(t => ({ ...t, checked: false }))
  );

  /* Section 2 : Specificites */
  const [zoneGeo, setZoneGeo] = useState('Toutes');

  /* Section 3 : Droit a indemnisation */
  const [droitRows, setDroitRows] = useState([{ ...DEFAULT_DROIT_ROW }]);

  /* Section 4 : Affectation */
  const [population, setPopulation] = useState('Tous les salariés');

  /* ---- Logique de filtrage ---- */
  const filtered = regles.filter(r => {
    if (filterLibelle && !r.libelle.toLowerCase().includes(filterLibelle.toLowerCase())) return false;
    if (filterDebut && r.debut_validite && !r.debut_validite.includes(filterDebut)) return false;
    if (filterFin && r.fin_validite && !r.fin_validite.includes(filterFin)) return false;
    if (filterOrigine && !r.origine.toLowerCase().includes(filterOrigine.toLowerCase())) return false;
    if (filterType && !r.type_arret.toLowerCase().includes(filterType.toLowerCase())) return false;
    return true;
  });

  const sorted = [...filtered].sort((a, b) => {
    const cmp = a.libelle.localeCompare(b.libelle);
    return sortAsc ? cmp : -cmp;
  });

  /* ---- Erreurs formulaire ---- */
  const formErrors = [];
  if (formTouched && !formLibelle.trim()) {
    formErrors.push('Le libellé est obligatoire.');
  }

  /* ---- Handlers ---- */
  const handleOpenModal = () => {
    setFormLibelle('');
    setFormDateDebut('');
    setFormDateFin('');
    setFormTouched(false);
    setAbsenceRows(TYPES_ABSENCE.map(t => ({ ...t, checked: false })));
    setZoneGeo('Toutes');
    setDroitRows([{ ...DEFAULT_DROIT_ROW }]);
    setPopulation('Tous les salariés');
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
  };

  const handleSave = () => {
    setFormTouched(true);
    if (!formLibelle.trim()) return;
    const newRegle = {
      id: Date.now(),
      libelle: formLibelle,
      debut_validite: formDateDebut,
      fin_validite: formDateFin,
      origine: 'Personnalisé',
      type_arret: absenceRows.filter(a => a.checked).map(a => a.label).join(', ') || '—',
    };
    setRegles([...regles, newRegle]);
    setShowModal(false);
  };

  const handleDuplicate = (regle) => {
    const dup = { ...regle, id: Date.now(), libelle: regle.libelle + ' (copie)' };
    setRegles([...regles, dup]);
  };

  const handleAddDroitRow = () => {
    setDroitRows([...droitRows, { ...DEFAULT_DROIT_ROW }]);
  };

  const handleDeleteDroitRow = (idx) => {
    if (droitRows.length <= 1) return;
    setDroitRows(droitRows.filter((_, i) => i !== idx));
  };

  const updateDroitRow = (idx, key, value) => {
    const updated = droitRows.map((row, i) => i === idx ? { ...row, [key]: value } : row);
    setDroitRows(updated);
  };

  const updateAbsenceRow = (idx, key, value) => {
    const updated = absenceRows.map((row, i) => i === idx ? { ...row, [key]: value } : row);
    setAbsenceRows(updated);
  };

  /* ========================================
     RENDU
     ======================================== */

  return (
    <div style={{ padding: 24 }}>
      {/* Titre */}
      <h2 style={{ fontSize: 18, fontWeight: 700, color: '#1a2b3c', margin: '0 0 16px' }}>
        Règles d'indemnisation
      </h2>

      {/* Banniere info */}
      <div className="wizard-alert info" style={{ marginBottom: 12 }}>
        <span className="wizard-alert-icon">
          <Icon name="info" size="sm" />
        </span>
        <span>
          Par défaut, l'indemnisation d'arrêt de travail est calculée selon la règle légale.
          Si votre entreprise applique des règles différentes, vous pouvez les paramétrer en
          cliquant sur le bouton Ajouter une règle.
        </span>
      </div>

      {/* Banniere warning */}
      <div className="wizard-alert warning" style={{ marginBottom: 16 }}>
        <span className="wizard-alert-icon">
          <Icon name="warning" size="sm" />
        </span>
        <span>
          La modification du paramétrage d'une règle (taux, carence, nombre de jours) n'a
          aucune répercussion sur les bulletins déjà validés.
        </span>
      </div>

      {/* Bouton ajouter */}
      <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: 12 }}>
        <button
          onClick={handleOpenModal}
          style={{
            background: '#00815d',
            color: '#fff',
            border: 'none',
            borderRadius: 4,
            padding: '8px 16px',
            fontSize: 13,
            fontWeight: 600,
            cursor: 'pointer',
          }}
        >
          + Ajouter une règle
        </button>
      </div>

      {/* Tableau principal */}
      <table className="wizard-table" style={{ width: '100%' }}>
        <thead>
          <tr>
            <th
              style={{ cursor: 'pointer', userSelect: 'none' }}
              onClick={() => setSortAsc(!sortAsc)}
            >
              Libellé {sortAsc ? '▲' : '▼'}
            </th>
            <th>Début validité</th>
            <th>Fin validité</th>
            <th>Origine</th>
            <th>Type d'arrêt</th>
            <th style={{ width: 40 }}></th>
            <th style={{ width: 40 }}></th>
          </tr>
          {/* Ligne de filtres */}
          <tr>
            <th style={{ padding: '4px 8px', background: '#fff' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                <input
                  type="text"
                  value={filterLibelle}
                  onChange={e => setFilterLibelle(e.target.value)}
                  placeholder=""
                  style={{
                    width: '100%',
                    fontSize: 12,
                    border: '1px solid #e2e8f0',
                    borderRadius: 3,
                    padding: '3px 6px',
                  }}
                />
                <Icon name="search" size="sm" style={{ color: '#9ca3af', flexShrink: 0 }} />
              </div>
            </th>
            <th style={{ padding: '4px 8px', background: '#fff' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                <input
                  type="text"
                  value={filterDebut}
                  onChange={e => setFilterDebut(e.target.value)}
                  placeholder=""
                  style={{
                    width: '100%',
                    fontSize: 12,
                    border: '1px solid #e2e8f0',
                    borderRadius: 3,
                    padding: '3px 6px',
                  }}
                />
                <Icon name="search" size="sm" style={{ color: '#9ca3af', flexShrink: 0 }} />
              </div>
            </th>
            <th style={{ padding: '4px 8px', background: '#fff' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                <input
                  type="text"
                  value={filterFin}
                  onChange={e => setFilterFin(e.target.value)}
                  placeholder=""
                  style={{
                    width: '100%',
                    fontSize: 12,
                    border: '1px solid #e2e8f0',
                    borderRadius: 3,
                    padding: '3px 6px',
                  }}
                />
                <Icon name="search" size="sm" style={{ color: '#9ca3af', flexShrink: 0 }} />
              </div>
            </th>
            <th style={{ padding: '4px 8px', background: '#fff' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                <input
                  type="text"
                  value={filterOrigine}
                  onChange={e => setFilterOrigine(e.target.value)}
                  placeholder=""
                  style={{
                    width: '100%',
                    fontSize: 12,
                    border: '1px solid #e2e8f0',
                    borderRadius: 3,
                    padding: '3px 6px',
                  }}
                />
                <Icon name="search" size="sm" style={{ color: '#9ca3af', flexShrink: 0 }} />
              </div>
            </th>
            <th style={{ padding: '4px 8px', background: '#fff' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                <input
                  type="text"
                  value={filterType}
                  onChange={e => setFilterType(e.target.value)}
                  placeholder=""
                  style={{
                    width: '100%',
                    fontSize: 12,
                    border: '1px solid #e2e8f0',
                    borderRadius: 3,
                    padding: '3px 6px',
                  }}
                />
                <Icon name="search" size="sm" style={{ color: '#9ca3af', flexShrink: 0 }} />
              </div>
            </th>
            <th style={{ background: '#fff' }}></th>
            <th style={{ background: '#fff' }}></th>
          </tr>
        </thead>
        <tbody>
          {sorted.length === 0 ? (
            <tr>
              <td colSpan={7} style={{ textAlign: 'center', padding: 30, color: '#999', fontSize: 13 }}>
                Aucune donnée
              </td>
            </tr>
          ) : (
            sorted.map(r => (
              <tr key={r.id}>
                <td style={{ fontSize: 13 }}>{r.libelle}</td>
                <td style={{ fontSize: 13 }}>{r.debut_validite || ''}</td>
                <td style={{ fontSize: 13 }}>{r.fin_validite || ''}</td>
                <td style={{ fontSize: 13 }}>{r.origine}</td>
                <td style={{ fontSize: 13 }}>{r.type_arret}</td>
                <td style={{ textAlign: 'center' }}>
                  <button
                    title="Voir"
                    style={{
                      background: 'none',
                      border: 'none',
                      cursor: 'pointer',
                      color: '#64748b',
                      padding: 4,
                    }}
                  >
                    <Icon name="eye" size="sm" />
                  </button>
                </td>
                <td style={{ textAlign: 'center' }}>
                  <button
                    title="Dupliquer"
                    onClick={() => handleDuplicate(r)}
                    style={{
                      background: 'none',
                      border: 'none',
                      cursor: 'pointer',
                      color: '#64748b',
                      padding: 4,
                    }}
                  >
                    <Icon name="copy" size="sm" />
                  </button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>

      {/* Pagination */}
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginTop: 12,
        fontSize: 12,
        color: '#64748b',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <span>Voir</span>
          <select
            value={pageSize}
            onChange={e => setPageSize(Number(e.target.value))}
            style={{ fontSize: 12, padding: '2px 6px' }}
          >
            <option value={10}>10</option>
            <option value={25}>25</option>
            <option value={50}>50</option>
          </select>
          <span>éléments</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          <span>Page 1 sur 1</span>
          <span>{sorted.length} élément{sorted.length > 1 ? 's' : ''}</span>
        </div>
      </div>

      {/* ========================================
         MODAL DE CREATION
         ======================================== */}
      {showModal && (
        <div
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: 'rgba(0,0,0,0.4)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 1000,
          }}
        >
          <div
            style={{
              background: '#fff',
              borderRadius: 8,
              width: '95%',
              maxWidth: 900,
              maxHeight: '90vh',
              display: 'flex',
              flexDirection: 'column',
            }}
          >
            {/* Header modal */}
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                padding: '16px 24px',
                borderBottom: '1px solid #e2e8f0',
              }}
            >
              <h3 style={{ margin: 0, fontSize: 16, fontWeight: 600, color: '#1a2b3c' }}>
                Création d'une nouvelle règle d'indemnisation
              </h3>
              <button
                onClick={handleCloseModal}
                style={{
                  background: 'none',
                  border: 'none',
                  fontSize: 18,
                  cursor: 'pointer',
                  color: '#64748b',
                  padding: 4,
                }}
              >
                &#10005;
              </button>
            </div>

            {/* Body modal (scrollable) */}
            <div style={{ flex: 1, overflowY: 'auto', padding: 24 }}>
              {/* Champs du haut */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 16, marginBottom: 20 }}>
                <div className="wizard-form-group">
                  <label style={{ fontSize: 12, fontWeight: 600 }}>
                    Libellé <span className="required">*</span>
                  </label>
                  <div style={{ position: 'relative' }}>
                    <input
                      type="text"
                      value={formLibelle}
                      onChange={e => { setFormLibelle(e.target.value); setFormTouched(true); }}
                      onBlur={() => setFormTouched(true)}
                      placeholder=""
                      style={{
                        width: '100%',
                        fontSize: 13,
                        padding: '8px 10px',
                        border: `1px solid ${formTouched && !formLibelle.trim() ? '#ef4444' : '#d1d5db'}`,
                        borderRadius: 6,
                        boxSizing: 'border-box',
                      }}
                    />
                    {formTouched && !formLibelle.trim() && (
                      <span style={{ position: 'absolute', right: 8, top: '50%', transform: 'translateY(-50%)' }}>
                        <Icon name="warning" size="sm" style={{ color: '#ef4444' }} />
                      </span>
                    )}
                  </div>
                  {formTouched && !formLibelle.trim() && (
                    <span style={{ fontSize: 11, color: '#ef4444', marginTop: 2 }}>
                      Le libellé est obligatoire.
                    </span>
                  )}
                </div>
                <div className="wizard-form-group">
                  <label style={{ fontSize: 12, fontWeight: 600 }}>Date de début</label>
                  <input
                    type="date"
                    value={formDateDebut}
                    onChange={e => setFormDateDebut(e.target.value)}
                    style={{ fontSize: 13, padding: '8px 10px', border: '1px solid #d1d5db', borderRadius: 6 }}
                  />
                </div>
                <div className="wizard-form-group">
                  <label style={{ fontSize: 12, fontWeight: 600 }}>Date de fin</label>
                  <input
                    type="date"
                    value={formDateFin}
                    onChange={e => setFormDateFin(e.target.value)}
                    style={{ fontSize: 13, padding: '8px 10px', border: '1px solid #d1d5db', borderRadius: 6 }}
                  />
                </div>
              </div>

              {/* ---- Accordion 1 : Types d'absence ---- */}
              <WizardAccordion title="Types d'absence">
                <table className="wizard-table" style={{ width: '100%' }}>
                  <thead>
                    <tr>
                      <th style={{ width: 40 }}></th>
                      <th>Types d'absence</th>
                      <th style={{ width: 80 }}>Carence</th>
                      <th style={{ width: 180 }}>Période d'indemnisation</th>
                    </tr>
                  </thead>
                  <tbody>
                    {absenceRows.map((row, idx) => (
                      <tr key={row.id}>
                        <td style={{ textAlign: 'center' }}>
                          <input
                            type="checkbox"
                            checked={row.checked}
                            onChange={e => updateAbsenceRow(idx, 'checked', e.target.checked)}
                          />
                        </td>
                        <td style={{ fontSize: 13 }}>{row.label}</td>
                        <td>
                          <input
                            type="number"
                            min={0}
                            value={row.carence}
                            onChange={e => updateAbsenceRow(idx, 'carence', Number(e.target.value))}
                            style={{
                              width: '100%',
                              fontSize: 12,
                              padding: '3px 6px',
                              border: '1px solid #d1d5db',
                              borderRadius: 4,
                              boxSizing: 'border-box',
                            }}
                          />
                        </td>
                        <td>
                          <select
                            value={row.periode}
                            onChange={e => updateAbsenceRow(idx, 'periode', e.target.value)}
                            style={{
                              width: '100%',
                              fontSize: 12,
                              padding: '3px 6px',
                              border: '1px solid #d1d5db',
                              borderRadius: 4,
                            }}
                          >
                            {PERIODES_OPTIONS.map(p => (
                              <option key={p} value={p}>{p}</option>
                            ))}
                          </select>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                {/* Pagination types d'absence */}
                <div style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  marginTop: 8,
                  fontSize: 11,
                  color: '#64748b',
                }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                    <span>Voir</span>
                    <select style={{ fontSize: 11, padding: '1px 4px' }}>
                      <option>10</option>
                    </select>
                    <span>éléments</span>
                  </div>
                  <span>Page 1 sur 1 — {absenceRows.length} éléments</span>
                </div>
              </WizardAccordion>

              {/* ---- Accordion 2 : Specificites ---- */}
              <WizardAccordion title="Spécificités">
                <div className="wizard-form-group" style={{ maxWidth: 300 }}>
                  <label style={{ fontSize: 12, fontWeight: 600, marginBottom: 4 }}>
                    Zone géographique
                  </label>
                  <select
                    value={zoneGeo}
                    onChange={e => setZoneGeo(e.target.value)}
                    style={{
                      fontSize: 13,
                      padding: '8px 10px',
                      border: '1px solid #d1d5db',
                      borderRadius: 6,
                    }}
                  >
                    {ZONES_GEOGRAPHIQUES.map(z => (
                      <option key={z} value={z}>{z}</option>
                    ))}
                  </select>
                </div>
              </WizardAccordion>

              {/* ---- Accordion 3 : Droit a l'indemnisation ---- */}
              <WizardAccordion title="Droit à l'indemnisation (durée/taux)">
                <div style={{ marginBottom: 10 }}>
                  <button
                    className="btn-add-small"
                    onClick={handleAddDroitRow}
                  >
                    + Ajouter une ligne
                  </button>
                </div>
                <div style={{ overflowX: 'auto' }}>
                  <table className="wizard-table" style={{ width: '100%', minWidth: 700 }}>
                    <thead>
                      <tr>
                        <th colSpan={2} style={{ textAlign: 'center', borderRight: '1px solid #e2e8f0' }}>
                          Ancienneté
                        </th>
                        <th colSpan={2} style={{ textAlign: 'center', borderRight: '1px solid #e2e8f0' }}>
                          Tranche 1
                        </th>
                        <th colSpan={2} style={{ textAlign: 'center', borderRight: '1px solid #e2e8f0' }}>
                          Tranche 2
                        </th>
                        <th colSpan={2} style={{ textAlign: 'center', borderRight: '1px solid #e2e8f0' }}>
                          Tranche 3
                        </th>
                        <th colSpan={2} style={{ textAlign: 'center' }}>
                          Tranche 4
                        </th>
                        <th style={{ width: 36 }}></th>
                      </tr>
                      <tr>
                        <th style={{ textAlign: 'center', fontSize: 11 }}>Min</th>
                        <th style={{ textAlign: 'center', fontSize: 11, borderRight: '1px solid #e2e8f0' }}>Max</th>
                        <th style={{ textAlign: 'center', fontSize: 11 }}>Nb jrs</th>
                        <th style={{ textAlign: 'center', fontSize: 11, borderRight: '1px solid #e2e8f0' }}>Taux</th>
                        <th style={{ textAlign: 'center', fontSize: 11 }}>Nb jrs</th>
                        <th style={{ textAlign: 'center', fontSize: 11, borderRight: '1px solid #e2e8f0' }}>Taux</th>
                        <th style={{ textAlign: 'center', fontSize: 11 }}>Nb jrs</th>
                        <th style={{ textAlign: 'center', fontSize: 11, borderRight: '1px solid #e2e8f0' }}>Taux</th>
                        <th style={{ textAlign: 'center', fontSize: 11 }}>Nb jrs</th>
                        <th style={{ textAlign: 'center', fontSize: 11 }}>Taux</th>
                        <th></th>
                      </tr>
                    </thead>
                    <tbody>
                      {droitRows.map((row, idx) => (
                        <tr key={idx}>
                          <td style={{ textAlign: 'center' }}>
                            <input
                              type="number"
                              min={0}
                              value={row.min}
                              onChange={e => updateDroitRow(idx, 'min', Number(e.target.value))}
                              style={droitInputStyle}
                            />
                          </td>
                          <td style={{ textAlign: 'center', borderRight: '1px solid #f1f5f9' }}>
                            <input
                              type="number"
                              min={0}
                              value={row.max}
                              onChange={e => updateDroitRow(idx, 'max', Number(e.target.value))}
                              style={droitInputStyle}
                            />
                          </td>
                          <td style={{ textAlign: 'center' }}>
                            <input
                              type="number"
                              min={0}
                              value={row.tranche1_jrs}
                              onChange={e => updateDroitRow(idx, 'tranche1_jrs', Number(e.target.value))}
                              style={droitInputStyle}
                            />
                          </td>
                          <td style={{ textAlign: 'center', borderRight: '1px solid #f1f5f9' }}>
                            <input
                              type="text"
                              value={row.tranche1_taux}
                              onChange={e => updateDroitRow(idx, 'tranche1_taux', e.target.value)}
                              style={droitInputStyle}
                            />
                          </td>
                          <td style={{ textAlign: 'center' }}>
                            <input
                              type="number"
                              min={0}
                              value={row.tranche2_jrs}
                              onChange={e => updateDroitRow(idx, 'tranche2_jrs', Number(e.target.value))}
                              style={droitInputStyle}
                            />
                          </td>
                          <td style={{ textAlign: 'center', borderRight: '1px solid #f1f5f9' }}>
                            <input
                              type="text"
                              value={row.tranche2_taux}
                              onChange={e => updateDroitRow(idx, 'tranche2_taux', e.target.value)}
                              style={droitInputStyle}
                            />
                          </td>
                          <td style={{ textAlign: 'center' }}>
                            <input
                              type="number"
                              min={0}
                              value={row.tranche3_jrs}
                              onChange={e => updateDroitRow(idx, 'tranche3_jrs', Number(e.target.value))}
                              style={droitInputStyle}
                            />
                          </td>
                          <td style={{ textAlign: 'center', borderRight: '1px solid #f1f5f9' }}>
                            <input
                              type="text"
                              value={row.tranche3_taux}
                              onChange={e => updateDroitRow(idx, 'tranche3_taux', e.target.value)}
                              style={droitInputStyle}
                            />
                          </td>
                          <td style={{ textAlign: 'center' }}>
                            <input
                              type="number"
                              min={0}
                              value={row.tranche4_jrs}
                              onChange={e => updateDroitRow(idx, 'tranche4_jrs', Number(e.target.value))}
                              style={droitInputStyle}
                            />
                          </td>
                          <td style={{ textAlign: 'center' }}>
                            <input
                              type="text"
                              value={row.tranche4_taux}
                              onChange={e => updateDroitRow(idx, 'tranche4_taux', e.target.value)}
                              style={droitInputStyle}
                            />
                          </td>
                          <td style={{ textAlign: 'center' }}>
                            <button
                              title="Supprimer"
                              onClick={() => handleDeleteDroitRow(idx)}
                              style={{
                                background: 'none',
                                border: 'none',
                                cursor: droitRows.length <= 1 ? 'default' : 'pointer',
                                padding: 4,
                                opacity: droitRows.length <= 1 ? 0.3 : 1,
                              }}
                            >
                              <Icon name="trash" size="sm" style={{ color: '#ef4444' }} />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </WizardAccordion>

              {/* ---- Accordion 4 : Affectation ---- */}
              <WizardAccordion title="Affectation">
                <div className="wizard-alert info" style={{ marginBottom: 12 }}>
                  <span className="wizard-alert-icon">
                    <Icon name="info" size="sm" />
                  </span>
                  <span>
                    La règle va s'appliquer à tous les salariés par défaut. Vous pouvez
                    choisir de l'appliquer à une population.
                  </span>
                </div>
                <div className="wizard-form-group" style={{ maxWidth: 300 }}>
                  <select
                    value={population}
                    onChange={e => setPopulation(e.target.value)}
                    style={{
                      fontSize: 13,
                      padding: '8px 10px',
                      border: '1px solid #d1d5db',
                      borderRadius: 6,
                    }}
                  >
                    {POPULATIONS.map(p => (
                      <option key={p} value={p}>{p}</option>
                    ))}
                  </select>
                </div>
              </WizardAccordion>
            </div>

            {/* Footer modal */}
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                padding: '12px 24px',
                borderTop: '1px solid #e2e8f0',
              }}
            >
              <div>
                {formTouched && formErrors.length > 0 && (
                  <span style={{ fontSize: 12, color: '#ef4444', fontWeight: 600 }}>
                    <Icon name="warning" size="sm" style={{ color: '#ef4444', marginRight: 4 }} />
                    Il y a {formErrors.length} erreur(s)
                  </span>
                )}
              </div>
              <div style={{ display: 'flex', gap: 8 }}>
                <button
                  onClick={handleSave}
                  disabled={formTouched && formErrors.length > 0}
                  style={{
                    background: formTouched && formErrors.length > 0 ? '#e2e8f0' : '#00815d',
                    color: formTouched && formErrors.length > 0 ? '#94a3b8' : '#fff',
                    border: 'none',
                    borderRadius: 4,
                    padding: '8px 20px',
                    fontSize: 13,
                    fontWeight: 600,
                    cursor: formTouched && formErrors.length > 0 ? 'default' : 'pointer',
                  }}
                >
                  Enregistrer
                </button>
                <button
                  onClick={handleCloseModal}
                  style={{
                    background: '#fff',
                    color: '#334155',
                    border: '1px solid #d1d5db',
                    borderRadius: 4,
                    padding: '8px 20px',
                    fontSize: 13,
                    cursor: 'pointer',
                  }}
                >
                  Annuler
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

/* Style reutilise pour les inputs du tableau de droits */
const droitInputStyle = {
  width: 56,
  fontSize: 12,
  padding: '3px 4px',
  border: '1px solid #d1d5db',
  borderRadius: 4,
  textAlign: 'center',
};

export default ReglesIndemnisation;
