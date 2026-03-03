import React from 'react';
import ToggleSwitch from './ToggleSwitch';

const DEFAULT_TAUX = [
  { element: 'Taux Bonus / Malus - Cas général', aide: '', valeur: '0,000', unite: '%' },
  { element: 'Taux Bonus / Malus - Salariés adhérents à une caisse de congés payés', aide: '', valeur: '0,000', unite: '%' },
];

function ChomageSection({ chomage, onChange }) {
  const taux = chomage.taux && chomage.taux.length > 0 ? chomage.taux : DEFAULT_TAUX;

  const handleTauxChange = (idx, value) => {
    const updated = [...taux];
    updated[idx] = { ...updated[idx], valeur: value };
    onChange({ ...chomage, taux: updated });
  };

  return (
    <div>
      <ToggleSwitch
        label="Appliquer le Bonus/Malus"
        checked={chomage.appliquer}
        onChange={v => onChange({ ...chomage, appliquer: v })}
        info
      />

      <table className="wizard-table" style={{ marginTop: 16 }}>
        <thead>
          <tr>
            <th>Élément</th>
            <th style={{ width: 50 }}>Aide</th>
            <th style={{ width: 100 }}>Valeur</th>
            <th style={{ width: 50 }}>Unité</th>
          </tr>
        </thead>
        <tbody>
          {taux.map((t, i) => (
            <tr key={i}>
              <td>{t.element}</td>
              <td>{t.aide}</td>
              <td>
                <input
                  type="text"
                  value={t.valeur}
                  onChange={e => handleTauxChange(i, e.target.value)}
                  style={{
                    width: '100%',
                    padding: '6px 8px',
                    border: '1px solid #d1d5db',
                    borderRadius: 4,
                    fontSize: 13,
                    textAlign: 'right',
                    background: '#fff',
                  }}
                />
              </td>
              <td>{t.unite}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default ChomageSection;
