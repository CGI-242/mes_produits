import React, { useState } from 'react';

const PERIODICITES_RECURRENCE = [
  { value: 'tous-les-mois', label: 'Tous les mois' },
  { value: 'tous-les-2-mois', label: 'Tous les 2 mois' },
  { value: 'tous-les-3-mois', label: 'Tous les 3 mois' },
  { value: 'tous-les-6-mois', label: 'Tous les 6 mois' },
  { value: 'tous-les-ans', label: 'Tous les ans' },
];

const FIN_OPTIONS = [
  { value: 'jamais', label: 'Jamais' },
  { value: 'date', label: 'Date de fin' },
];

function PlanificationFacture({ onSave }) {
  const today = new Date().toISOString().split('T')[0];
  const [dateDebut, setDateDebut] = useState(today);
  const [finType, setFinType] = useState('jamais');
  const [dateFin, setDateFin] = useState('');
  const [periodicite, setPeriodicite] = useState('tous-les-mois');

  const getPeriodiciteLabel = () => {
    const p = PERIODICITES_RECURRENCE.find(x => x.value === periodicite);
    return p ? p.label.toLowerCase() : '';
  };

  const formatDateFr = (dateStr) => {
    if (!dateStr) return '';
    const d = new Date(dateStr);
    return d.toLocaleDateString('fr-FR', { day: '2-digit', month: '2-digit', year: 'numeric' });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (onSave) onSave({ dateDebut, finType, dateFin, periodicite });
  };

  return (
    <form className="compta-drawer-form" onSubmit={handleSubmit}>
      <p className="compta-drawer-intro" style={{ marginBottom: 20 }}>
        Définissez la période et la fréquence de facturation
      </p>

      <div className="compta-form-row">
        <div className="compta-form-group compta-form-half">
          <label className="compta-label">
            Date de début <span style={{ color: '#e53e3e' }}>*</span>
          </label>
          <input
            type="date"
            className="compta-input"
            value={dateDebut}
            onChange={(e) => setDateDebut(e.target.value)}
            required
          />
        </div>
        <div className="compta-form-group compta-form-half">
          <label className="compta-label">Fin</label>
          <select
            className="compta-input"
            value={finType}
            onChange={(e) => setFinType(e.target.value)}
          >
            {FIN_OPTIONS.map(o => (
              <option key={o.value} value={o.value}>{o.label}</option>
            ))}
          </select>
        </div>
      </div>

      {finType === 'date' && (
        <div className="compta-form-group">
          <label className="compta-label">Date de fin</label>
          <input
            type="date"
            className="compta-input"
            value={dateFin}
            onChange={(e) => setDateFin(e.target.value)}
            min={dateDebut}
          />
        </div>
      )}

      <div className="compta-form-group">
        <label className="compta-label">
          Périodicité <span style={{ color: '#e53e3e' }}>*</span>
        </label>
        <select
          className="compta-input"
          value={periodicite}
          onChange={(e) => setPeriodicite(e.target.value)}
          required
        >
          {PERIODICITES_RECURRENCE.map(p => (
            <option key={p.value} value={p.value}>{p.label}</option>
          ))}
        </select>
      </div>

      <div className="compta-planif-info">
        <div className="compta-planif-info-header">
          <span className="compta-planif-info-icon">i</span>
          <strong>Planification</strong>
        </div>
        <p>
          La planification des factures a lieu <strong>{getPeriodiciteLabel()}</strong>.
          Elle commence le <strong>{formatDateFr(dateDebut)}</strong>
          {finType === 'jamais'
            ? " et n'a pas de date de fin."
            : dateFin
              ? ` et se termine le ${formatDateFr(dateFin)}.`
              : " et n'a pas de date de fin."
          }
        </p>
      </div>

      <div className="compta-drawer-actions">
        <button type="button" className="compta-btn-secondary" onClick={() => onSave && onSave(null)}>
          Annuler
        </button>
        <button type="submit" className="compta-btn-primary">
          Enregistrer
        </button>
      </div>
    </form>
  );
}

export default PlanificationFacture;
