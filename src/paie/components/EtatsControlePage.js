import React, { useState } from 'react';
import Icon from '../../dashboard/Icon';

const ETATS_LIST = [
  'État des charges',
  'Livre de paie',
  'État mensuel de la Réduction Générale de Cotisations Patronales (RGCP)',
  'État mensuel de la Réduction Générale Dégressive Unique (RGDU)',
  'Fiche individuelle',
  'Etat des HS & HC',
];

const MOIS_OPTIONS = [
  'Janvier', 'Février', 'Mars', 'Avril', 'Mai', 'Juin',
  'Juillet', 'Août', 'Septembre', 'Octobre', 'Novembre', 'Décembre',
];

const PERIODES_OPTIONS = ['Mensuelle', 'Trimestrielle', 'Annuelle'];

/* ------------------------------------------------------------------ */
/*  Toggle switch                                                      */
/* ------------------------------------------------------------------ */
function Toggle({ value, onChange, labelOff = 'Non', labelOn = 'Oui' }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
      <span style={{ fontSize: 13, color: !value ? '#374151' : '#9ca3af' }}>{labelOff}</span>
      <div
        onClick={() => onChange(!value)}
        style={{
          width: 40,
          height: 22,
          borderRadius: 11,
          background: value ? '#00815d' : '#d1d5db',
          position: 'relative',
          cursor: 'pointer',
          transition: 'background 0.2s',
        }}
      >
        <div
          style={{
            width: 18,
            height: 18,
            borderRadius: '50%',
            background: '#fff',
            position: 'absolute',
            top: 2,
            left: value ? 20 : 2,
            transition: 'left 0.2s',
            boxShadow: '0 1px 3px rgba(0,0,0,0.2)',
          }}
        />
      </div>
      <span style={{ fontSize: 13, color: value ? '#374151' : '#9ca3af' }}>{labelOn}</span>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Composant principal                                                */
/* ------------------------------------------------------------------ */
export default function EtatsControlePage() {
  const [showFilters, setShowFilters] = useState(true);
  const [expandedFilter, setExpandedFilter] = useState(['etats', 'filtres']);
  const [selectedEtats, setSelectedEtats] = useState([]);
  const [typePeriode, setTypePeriode] = useState('Mensuelle');
  const [mois, setMois] = useState('Janvier');
  const [detailSalarie, setDetailSalarie] = useState(true);
  const [trierParNom, setTrierParNom] = useState(false);
  const [exclureSortis, setExclureSortis] = useState(false);
  const [sousTotal, setSousTotal] = useState(false);
  const [selectSalaries, setSelectSalaries] = useState(false);
  const [filtrePerso, setFiltrePerso] = useState('');
  const [profil, setProfil] = useState('Tous les profils');
  const [organisme, setOrganisme] = useState('Tous les organismes');

  /* ---------- helpers ---------- */
  const toggleAccordion = (key) => {
    setExpandedFilter((prev) =>
      prev.includes(key) ? prev.filter((k) => k !== key) : [...prev, key]
    );
  };

  const toggleEtat = (etat) => {
    setSelectedEtats((prev) =>
      prev.includes(etat) ? prev.filter((e) => e !== etat) : [...prev, etat]
    );
  };

  /* ---------- styles ---------- */
  const pillBase = {
    display: 'inline-flex',
    alignItems: 'center',
    gap: 6,
    padding: '8px 18px',
    fontSize: 13,
    fontWeight: 600,
    borderRadius: 20,
    cursor: 'pointer',
    whiteSpace: 'nowrap',
    border: '1px solid #00815d',
  };

  const pillFilled = {
    ...pillBase,
    background: '#00815d',
    color: '#fff',
  };

  const pillOutline = {
    ...pillBase,
    background: '#fff',
    color: '#00815d',
  };

  const inputStyle = {
    border: '1px solid #d1d5db',
    borderRadius: 4,
    padding: '8px 12px',
    fontSize: 13,
    width: '100%',
    boxSizing: 'border-box',
  };

  const labelStyle = {
    fontSize: 13,
    fontWeight: 500,
    color: '#374151',
    marginBottom: 6,
    display: 'block',
  };

  const sectionTitle = {
    fontSize: 14,
    fontWeight: 600,
    color: '#1a3c34',
    margin: '0 0 12px',
  };

  /* ================================================================ */
  /*  RENDU                                                            */
  /* ================================================================ */
  return (
    <div style={{ padding: 24, fontFamily: "'Segoe UI', Roboto, sans-serif", position: 'relative' }}>
      {/* ---- En-tete ---- */}
      <h2 style={{ fontSize: 20, fontWeight: 700, margin: '0 0 8px', color: '#1a3c34' }}>
        États de contrôle : Éditions avec critères
      </h2>
      <hr style={{ border: 'none', borderTop: '1px solid #e2e5ea', margin: '12px 0 20px' }} />

      {/* ---- Toolbar ---- */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginBottom: 24 }}>
        {/* Filtres - actif */}
        <button
          style={pillFilled}
          onClick={() => setShowFilters(true)}
        >
          <Icon name="list" style={{ fontSize: 14 }} />
          Filtres
        </button>

        {/* Export Excel */}
        <button style={pillOutline}>
          <Icon name="download" style={{ fontSize: 14 }} />
          Export Excel
        </button>

        {/* Export pdf */}
        <button style={pillOutline}>
          <Icon name="document" style={{ fontSize: 14 }} />
          Export pdf
        </button>

        {/* Telecharger */}
        <button style={pillOutline}>
          <Icon name="download" style={{ fontSize: 14 }} />
          Télécharger
        </button>

        {/* Envoyer par email */}
        <button style={pillOutline}>
          <Icon name="mail" style={{ fontSize: 14 }} />
          Envoyer par email
        </button>

        {/* Imprimer - filled */}
        <button style={pillFilled}>
          <Icon name="print" style={{ fontSize: 14 }} />
          Imprimer
        </button>
      </div>

      {/* ---- Contenu principal (zone de visualisation) ---- */}
      <div
        style={{
          minHeight: 300,
          border: '1px solid #e2e5ea',
          borderRadius: 8,
          background: '#f9fafb',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: '#9ca3af',
          fontSize: 14,
        }}
      >
        Sélectionnez des états et appliquez les filtres pour afficher un aperçu.
      </div>

      {/* ================================================================ */}
      {/*  DRAWER FILTRES                                                   */}
      {/* ================================================================ */}
      {showFilters && (
        <>
          {/* Overlay fond */}
          <div
            onClick={() => setShowFilters(false)}
            style={{
              position: 'fixed',
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              background: 'rgba(0,0,0,0.25)',
              zIndex: 999,
            }}
          />

          {/* Panneau */}
          <div
            style={{
              position: 'fixed',
              top: 0,
              right: 0,
              bottom: 0,
              width: 450,
              background: '#fff',
              boxShadow: '-4px 0 24px rgba(0,0,0,0.15)',
              zIndex: 1000,
              display: 'flex',
              flexDirection: 'column',
            }}
          >
            {/* ---- Header drawer ---- */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '20px 24px 16px',
                borderBottom: '1px solid #e2e5ea',
              }}
            >
              <h3 style={{ margin: 0, fontSize: 18, fontWeight: 700, color: '#1a3c34' }}>
                Filtres
              </h3>
              <button
                onClick={() => setShowFilters(false)}
                style={{
                  background: 'none',
                  border: 'none',
                  fontSize: 22,
                  color: '#6b7280',
                  cursor: 'pointer',
                  lineHeight: 1,
                  padding: 4,
                }}
              >
                &#10005;
              </button>
            </div>

            {/* ---- Corps scrollable ---- */}
            <div style={{ flex: 1, overflowY: 'auto', padding: '16px 24px' }}>

              {/* ========== Accordeon "Etats" ========== */}
              <div style={{ marginBottom: 16 }}>
                <div
                  onClick={() => toggleAccordion('etats')}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '12px 0',
                    cursor: 'pointer',
                    userSelect: 'none',
                    borderBottom: '1px solid #e2e5ea',
                  }}
                >
                  <span style={{ fontSize: 15, fontWeight: 600, color: '#1a3c34' }}>États</span>
                  <span style={{ fontSize: 14, color: '#00815d' }}>
                    {expandedFilter.includes('etats') ? '\u25B2' : '\u25BC'}
                  </span>
                </div>

                {expandedFilter.includes('etats') && (
                  <div style={{ padding: '16px 0' }}>
                    <p style={sectionTitle}>États de paie</p>
                    {ETATS_LIST.map((etat) => (
                      <label
                        key={etat}
                        style={{
                          display: 'flex',
                          alignItems: 'flex-start',
                          gap: 10,
                          marginBottom: 12,
                          cursor: 'pointer',
                          fontSize: 13,
                          color: '#374151',
                          lineHeight: 1.4,
                        }}
                      >
                        <input
                          type="checkbox"
                          checked={selectedEtats.includes(etat)}
                          onChange={() => toggleEtat(etat)}
                          style={{ accentColor: '#00815d', marginTop: 2, flexShrink: 0 }}
                        />
                        {etat}
                      </label>
                    ))}
                  </div>
                )}
              </div>

              {/* ========== Accordeon "Filtres Etats" ========== */}
              <div style={{ marginBottom: 16 }}>
                <div
                  onClick={() => toggleAccordion('filtres')}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '12px 0',
                    cursor: 'pointer',
                    userSelect: 'none',
                    borderBottom: '1px solid #e2e5ea',
                  }}
                >
                  <span style={{ fontSize: 15, fontWeight: 600, color: '#1a3c34' }}>Filtres États</span>
                  <span style={{ fontSize: 14, color: '#00815d' }}>
                    {expandedFilter.includes('filtres') ? '\u25B2' : '\u25BC'}
                  </span>
                </div>

                {expandedFilter.includes('filtres') && (
                  <div style={{ padding: '16px 0' }}>
                    {/* Type de periode */}
                    <div style={{ marginBottom: 16 }}>
                      <label style={labelStyle}>Sélectionnez le type de période</label>
                      <select
                        value={typePeriode}
                        onChange={(e) => setTypePeriode(e.target.value)}
                        style={inputStyle}
                      >
                        {PERIODES_OPTIONS.map((p) => (
                          <option key={p} value={p}>{p}</option>
                        ))}
                      </select>
                    </div>

                    {/* Mois */}
                    <div style={{ marginBottom: 16 }}>
                      <label style={labelStyle}>Sélectionnez le mois</label>
                      <select
                        value={mois}
                        onChange={(e) => setMois(e.target.value)}
                        style={inputStyle}
                      >
                        {MOIS_OPTIONS.map((m) => (
                          <option key={m} value={m}>{m}</option>
                        ))}
                      </select>
                    </div>

                    {/* Filtre personnalise */}
                    <div style={{ marginBottom: 16 }}>
                      <label style={labelStyle}>Sélectionnez le filtre personnalisé</label>
                      <select
                        value={filtrePerso}
                        onChange={(e) => setFiltrePerso(e.target.value)}
                        style={inputStyle}
                      >
                        <option value="">Sélectionnez...</option>
                      </select>
                    </div>

                    {/* Selection salaries toggle */}
                    <div style={{ marginBottom: 16 }}>
                      <label style={labelStyle}>Sélectionnez les salariés</label>
                      <Toggle value={selectSalaries} onChange={setSelectSalaries} />
                    </div>

                    {/* Detail par salarie + Trier par nom */}
                    <div style={{ display: 'flex', alignItems: 'center', gap: 24, marginBottom: 16 }}>
                      <label
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: 8,
                          fontSize: 13,
                          color: '#374151',
                          cursor: 'pointer',
                        }}
                      >
                        <input
                          type="checkbox"
                          checked={detailSalarie}
                          onChange={(e) => setDetailSalarie(e.target.checked)}
                          style={{ accentColor: '#00815d' }}
                        />
                        Détail par salarié
                      </label>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                        <span style={{ fontSize: 13, color: '#374151' }}>Trier par nom</span>
                        <Toggle value={trierParNom} onChange={setTrierParNom} />
                      </div>
                    </div>

                    {/* Exclure les salaries sortis */}
                    <div style={{ marginBottom: 16 }}>
                      <label
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: 8,
                          fontSize: 13,
                          color: '#374151',
                          cursor: 'pointer',
                        }}
                      >
                        <input
                          type="checkbox"
                          checked={exclureSortis}
                          onChange={(e) => setExclureSortis(e.target.checked)}
                          style={{ accentColor: '#00815d' }}
                        />
                        Exclure les salariés sortis
                      </label>
                    </div>

                    {/* Profils */}
                    <div style={{ marginBottom: 16 }}>
                      <select
                        value={profil}
                        onChange={(e) => setProfil(e.target.value)}
                        style={inputStyle}
                      >
                        <option value="Tous les profils">Tous les profils</option>
                      </select>
                    </div>

                    {/* Sous-total profils */}
                    <div style={{ marginBottom: 16 }}>
                      <label
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: 8,
                          fontSize: 13,
                          color: '#374151',
                          cursor: 'pointer',
                        }}
                      >
                        <input
                          type="checkbox"
                          checked={sousTotal}
                          onChange={(e) => setSousTotal(e.target.checked)}
                          style={{ accentColor: '#00815d' }}
                        />
                        Sous-total profils
                      </label>
                    </div>

                    {/* Organismes */}
                    <div style={{ marginBottom: 16 }}>
                      <select
                        value={organisme}
                        onChange={(e) => setOrganisme(e.target.value)}
                        style={inputStyle}
                      >
                        <option value="Tous les organismes">Tous les organismes</option>
                      </select>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* ---- Footer drawer ---- */}
            <div
              style={{
                display: 'flex',
                gap: 10,
                padding: '16px 24px',
                borderTop: '1px solid #e2e5ea',
                flexWrap: 'wrap',
              }}
            >
              {/* Apercu Etats - disabled */}
              <button
                disabled
                style={{
                  padding: '8px 18px',
                  fontSize: 13,
                  fontWeight: 600,
                  borderRadius: 20,
                  color: '#9ca3af',
                  background: '#f3f4f6',
                  border: '1px solid #d1d5db',
                  cursor: 'not-allowed',
                }}
              >
                Aperçu États
              </button>

              {/* Reinitialiser */}
              <button
                onClick={() => {
                  setSelectedEtats([]);
                  setTypePeriode('Mensuelle');
                  setMois('Janvier');
                  setDetailSalarie(true);
                  setTrierParNom(false);
                  setExclureSortis(false);
                  setSousTotal(false);
                  setSelectSalaries(false);
                  setFiltrePerso('');
                  setProfil('Tous les profils');
                  setOrganisme('Tous les organismes');
                }}
                style={{
                  padding: '8px 18px',
                  fontSize: 13,
                  fontWeight: 600,
                  borderRadius: 20,
                  color: '#00815d',
                  background: '#fff',
                  border: '1px solid #00815d',
                  cursor: 'pointer',
                }}
              >
                Réinitialiser
              </button>

              {/* Sauvegarder Filtre */}
              <button
                style={{
                  padding: '8px 18px',
                  fontSize: 13,
                  fontWeight: 600,
                  borderRadius: 20,
                  color: '#00815d',
                  background: '#fff',
                  border: '1px solid #00815d',
                  cursor: 'pointer',
                }}
              >
                Sauvegarder Filtre
              </button>

              {/* Fermer */}
              <button
                onClick={() => setShowFilters(false)}
                style={{
                  padding: '8px 18px',
                  fontSize: 13,
                  fontWeight: 600,
                  borderRadius: 20,
                  color: '#00815d',
                  background: '#fff',
                  border: '1px solid #00815d',
                  cursor: 'pointer',
                }}
              >
                Fermer
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
