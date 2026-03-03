import React, { useState, useMemo, useRef, useEffect } from 'react';
import './WizardForms.css';
import conventionsIdcc from '../../data/conventions-collectives-idcc.json';
import codesNafApe from '../../data/codes-naf-ape.json';

const CONVENTIONS_CONGO = [
  { value: '', label: 'Sélectionnez...' },
  { value: 'UNICONGO_GENERAL', label: 'Convention collective générale UNICONGO' },
  { value: 'UNICONGO_PETROLE', label: 'Convention sectorielle - Pétrole' },
  { value: 'UNICONGO_MINES', label: 'Convention sectorielle - Mines' },
  { value: 'UNICONGO_BTP', label: 'Convention sectorielle - BTP' },
  { value: 'UNICONGO_BANQUE', label: 'Convention sectorielle - Banques et assurances' },
  { value: 'UNICONGO_COMMERCE', label: 'Convention sectorielle - Commerce' },
  { value: 'UNICONGO_BOIS', label: 'Convention sectorielle - Industries du bois' },
  { value: 'UNICONGO_TRANSPORT', label: 'Convention sectorielle - Transports' },
];

// Composant champ de recherche avec dropdown
function SearchSelect({ value, onSelect, items, placeholder, renderItem, labelFor }) {
  const [search, setSearch] = useState('');
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const handleClick = (e) => { if (ref.current && !ref.current.contains(e.target)) setOpen(false); };
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  const filtered = useMemo(() => {
    if (!search.trim()) return items.slice(0, 30);
    const q = search.toLowerCase();
    return items.filter(it => renderItem(it).toLowerCase().includes(q)).slice(0, 30);
  }, [search, items, renderItem]);

  const displayValue = value ? (labelFor(value) || value) : '';

  return (
    <div ref={ref} style={{ position: 'relative' }}>
      <input
        type="text"
        value={open ? search : displayValue}
        onChange={e => { setSearch(e.target.value); if (!open) setOpen(true); }}
        onFocus={() => { setOpen(true); setSearch(''); }}
        placeholder={placeholder}
        autoComplete="off"
      />
      {open && (
        <div style={{
          position: 'absolute', top: '100%', left: 0, right: 0, zIndex: 200,
          background: '#fff', border: '1px solid #d1d5db', borderRadius: 6,
          maxHeight: 220, overflowY: 'auto', boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
          marginTop: 2,
        }}>
          {filtered.length === 0 ? (
            <div style={{ padding: '10px 12px', fontSize: 13, color: '#9ca3af' }}>Aucun résultat</div>
          ) : filtered.map((item, i) => (
            <div
              key={i}
              onClick={() => { onSelect(item); setOpen(false); setSearch(''); }}
              style={{
                padding: '8px 12px', fontSize: 13, color: '#374151', cursor: 'pointer',
                background: 'transparent', borderBottom: '1px solid #f3f4f6',
              }}
              onMouseEnter={e => e.currentTarget.style.background = '#f0fdf4'}
              onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
            >
              {renderItem(item)}
            </div>
          ))}
          {filtered.length === 30 && (
            <div style={{ padding: '6px 12px', fontSize: 11, color: '#9ca3af', textAlign: 'center' }}>
              Affinez votre recherche pour voir plus de résultats
            </div>
          )}
        </div>
      )}
    </div>
  );
}

function EtabIdentite({ data, onChange, pays }) {
  const isCongo = pays === 'congo';
  const idLabel = isCongo ? 'NUI' : 'SIRET';
  const idPlaceholder = isCongo ? 'Numéro Unique d\'Identification' : '14 chiffres';

  const conventionLabel = useMemo(() => {
    if (isCongo) return null;
    return (val) => {
      const found = conventionsIdcc.find(c => c.idcc === val);
      return found ? `IDCC ${found.idcc} — ${found.libelle}` : '';
    };
  }, [isCongo]);

  const apeLabel = useMemo(() => {
    return (val) => {
      const found = codesNafApe.codes.find(c => c.code === val);
      return found ? `${found.code} — ${found.libelle}` : '';
    };
  }, []);

  return (
    <div className="wizard-form-section">
      <h4>Identité de l'établissement</h4>

      <div className="wizard-form-row">
        <div className="wizard-form-group">
          <label>Raison sociale <span className="required">*</span></label>
          <input
            type="text"
            value={data.raison_sociale}
            onChange={e => onChange('raison_sociale', e.target.value)}
            placeholder="Raison sociale de l'établissement"
          />
        </div>
      </div>

      <div className="wizard-form-row">
        <div className="wizard-form-group">
          <label>{idLabel} <span className="required">*</span></label>
          <input
            type="text"
            value={data.siret}
            onChange={e => onChange('siret', e.target.value)}
            placeholder={idPlaceholder}
            maxLength={isCongo ? 20 : 14}
          />
        </div>
        <div className="wizard-form-group">
          <label>Forme juridique</label>
          <input
            type="text"
            value={data.forme_juridique}
            onChange={e => onChange('forme_juridique', e.target.value)}
            placeholder="SARL, SAS, SA..."
          />
        </div>
      </div>

      <div className="wizard-form-row">
        <div className="wizard-form-group">
          <label>Activité</label>
          <input
            type="text"
            value={data.activite}
            onChange={e => onChange('activite', e.target.value)}
            placeholder="Activité principale"
          />
        </div>
      </div>

      <div className="wizard-form-row">
        <div className="wizard-form-group">
          <label>Convention collective <span className="required">*</span></label>
          {isCongo ? (
            <select
              value={data.convention_collective}
              onChange={e => onChange('convention_collective', e.target.value)}
            >
              {CONVENTIONS_CONGO.map(c => (
                <option key={c.value} value={c.value}>{c.label}</option>
              ))}
            </select>
          ) : (
            <SearchSelect
              value={data.convention_collective}
              onSelect={item => onChange('convention_collective', item.idcc)}
              items={conventionsIdcc}
              placeholder="Rechercher par IDCC ou nom..."
              renderItem={item => `IDCC ${item.idcc} — ${item.libelle}`}
              labelFor={conventionLabel}
            />
          )}
        </div>
        {!isCongo && (
          <div className="wizard-form-group">
            <label>Code APE/NAF <span className="required">*</span></label>
            <SearchSelect
              value={data.ape}
              onSelect={item => onChange('ape', item.code)}
              items={codesNafApe.codes}
              placeholder="Rechercher par code ou activité..."
              renderItem={item => `${item.code} — ${item.libelle}`}
              labelFor={apeLabel}
            />
          </div>
        )}
      </div>
    </div>
  );
}

export default EtabIdentite;
