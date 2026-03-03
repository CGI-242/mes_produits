import React, { useState } from 'react';
import Icon from '../../dashboard/Icon';

const MOTIFS_ARRET = [
  { value: '', label: 'Sélectionnez...' },
  { value: 'maladie', label: 'Maladie' },
  { value: 'accident_travail', label: 'Accident du travail' },
  { value: 'accident_trajet', label: 'Accident de trajet' },
  { value: 'maladie_pro', label: 'Maladie professionnelle' },
  { value: 'maternite', label: 'Maternité' },
  { value: 'paternite', label: 'Paternité' },
];

const MOTIFS_REPRISE = [
  { value: '01', label: '01 - Reprise normale' },
  { value: '02', label: '02 - Reprise à temps partiel thérapeutique' },
  { value: '03', label: '03 - Reprise avec aménagement de poste' },
];

function ArretsTravail({ salaries = [] }) {
  const [arrets, setArrets] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({
    salarie: '',
    dernier_jour: '',
    motif: 'maladie',
    date_debut: '',
    fin_prevue: '',
    date_imputation: '',
    date_accident: '',
    debut_subrogation: '',
    fin_subrogation: '',
    date_reprise: '',
    motif_reprise: '01',
    reprise_anticipee: false,
  });

  const setField = (key, val) => setForm({ ...form, [key]: val });

  const errors = [];
  if (!form.salarie) errors.push('Le salarié est obligatoire.');
  if (!form.fin_prevue) errors.push('La fin prévue est obligatoire.');
  if (!form.date_reprise) errors.push('La date de reprise est obligatoire.');

  const handleSave = () => {
    if (errors.length > 0) return;
    setArrets([...arrets, { ...form }]);
    setShowForm(false);
  };

  return (
    <div style={{ padding: 24 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <h2 style={{ fontSize: 18, fontWeight: 600, margin: 0 }}>Arrêts de travail</h2>
          <Icon name="info" size="sm" style={{ cursor: 'pointer' }} />
        </div>
        <button onClick={() => setShowForm(true)} style={{ background: '#00815d', color: '#fff', border: 'none', borderRadius: 4, padding: '8px 16px', fontSize: 13, cursor: 'pointer' }}>
          + Ajouter un arrêt
        </button>
      </div>

      <table className="wizard-table" style={{ width: '100%' }}>
        <thead>
          <tr>
            <th style={{ width: 60 }}>Code</th>
            <th>Salarié</th>
            <th>Établissement</th>
            <th>Motif de l'arrêt</th>
            <th style={{ width: 90 }}>Prolongation</th>
            <th>Date de début</th>
            <th>Date de fin prévue</th>
            <th style={{ width: 100 }}>Reprise anticipée</th>
          </tr>
        </thead>
        <tbody>
          {arrets.length === 0 ? (
            <tr>
              <td colSpan={8} style={{ textAlign: 'center', padding: 30, color: '#999', fontSize: 13 }}>Aucune donnée</td>
            </tr>
          ) : (
            arrets.map((a, i) => {
              const sal = salaries[parseInt(a.salarie)] || {};
              return (
                <tr key={i}>
                  <td style={{ fontSize: 13 }}>{sal.code || ''}</td>
                  <td style={{ fontSize: 13 }}>{sal.nom} {sal.prenom}</td>
                  <td style={{ fontSize: 13 }}>{sal.etablissement_nom || ''}</td>
                  <td style={{ fontSize: 13 }}>{MOTIFS_ARRET.find(m => m.value === a.motif)?.label || ''}</td>
                  <td style={{ fontSize: 13 }}>—</td>
                  <td style={{ fontSize: 13 }}>{a.date_debut}</td>
                  <td style={{ fontSize: 13 }}>{a.fin_prevue}</td>
                  <td style={{ fontSize: 13 }}>{a.reprise_anticipee ? 'Oui' : 'Non'}</td>
                </tr>
              );
            })
          )}
        </tbody>
      </table>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 12, fontSize: 12, color: '#64748b' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <span>Voir</span>
          <select style={{ fontSize: 12, padding: '2px 6px' }}><option>10</option></select>
          <span>éléments</span>
        </div>
        <span>Page {arrets.length > 0 ? 1 : 0} sur {arrets.length > 0 ? 1 : 0} — {arrets.length} éléments</span>
      </div>

      {/* Modal création arrêt */}
      {showForm && (
        <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.4)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000 }}>
          <div style={{ background: '#fff', borderRadius: 8, width: '90%', maxWidth: 600, maxHeight: '85vh', overflow: 'auto', padding: 24 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
              <h3 style={{ margin: 0, fontSize: 16, fontWeight: 600 }}>Création d'un arrêt de travail</h3>
              <button onClick={() => setShowForm(false)} style={{ background: 'none', border: 'none', fontSize: 18, cursor: 'pointer' }}>&#10005;</button>
            </div>

            {/* Salarié */}
            <div className="wizard-form-group" style={{ marginBottom: 16 }}>
              <label style={{ fontSize: 13, fontWeight: 500 }}>Salarié *</label>
              <select value={form.salarie} onChange={e => setField('salarie', e.target.value)} style={{ fontSize: 13, borderColor: !form.salarie ? '#ef4444' : '#d1d5db' }}>
                <option value="">Sélectionnez...</option>
                {salaries.map((s, i) => (
                  <option key={i} value={String(i)}>{String(i + 1).padStart(4, '0')} - {s.nom} {s.prenom}</option>
                ))}
              </select>
              {!form.salarie && <span style={{ fontSize: 12, color: '#ef4444' }}>Le salarié est obligatoire.</span>}
            </div>

            {/* Arrêt de travail */}
            <div style={{ border: '1px solid #e2e8f0', borderRadius: 6, padding: 16, marginBottom: 16 }}>
              <h4 style={{ fontSize: 14, fontWeight: 600, marginBottom: 12 }}>Arrêt de travail</h4>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px 16px' }}>
                <div className="wizard-form-group">
                  <label style={{ fontSize: 12 }}>Dernier jour travaillé *</label>
                  <input type="date" value={form.dernier_jour} onChange={e => setField('dernier_jour', e.target.value)} style={{ fontSize: 13 }} />
                </div>
                <div className="wizard-form-group">
                  <label style={{ fontSize: 12 }}>Motif de l'arrêt *</label>
                  <select value={form.motif} onChange={e => setField('motif', e.target.value)} style={{ fontSize: 13 }}>
                    {MOTIFS_ARRET.filter(m => m.value).map(m => (
                      <option key={m.value} value={m.value}>{m.label}</option>
                    ))}
                  </select>
                </div>
                <div className="wizard-form-group">
                  <label style={{ fontSize: 12 }}>Date de début *</label>
                  <input type="date" value={form.date_debut} onChange={e => setField('date_debut', e.target.value)} style={{ fontSize: 13 }} />
                </div>
                <div className="wizard-form-group">
                  <label style={{ fontSize: 12 }}>Fin prévue *</label>
                  <input type="date" value={form.fin_prevue} onChange={e => setField('fin_prevue', e.target.value)} style={{ fontSize: 13, borderColor: !form.fin_prevue ? '#ef4444' : '#d1d5db' }} />
                </div>
                <div className="wizard-form-group">
                  <label style={{ fontSize: 12 }}>Date d'imputation *</label>
                  <input type="date" value={form.date_imputation} onChange={e => setField('date_imputation', e.target.value)} style={{ fontSize: 13 }} />
                </div>
                <div className="wizard-form-group">
                  <label style={{ fontSize: 12 }}>Date de l'accident</label>
                  <input type="date" value={form.date_accident} onChange={e => setField('date_accident', e.target.value)} style={{ fontSize: 13 }} />
                </div>
              </div>

              <h4 style={{ fontSize: 13, fontWeight: 600, marginTop: 16, marginBottom: 8 }}>Subrogation</h4>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px 16px' }}>
                <div className="wizard-form-group">
                  <label style={{ fontSize: 12 }}>Début de subrogation</label>
                  <input type="date" value={form.debut_subrogation} onChange={e => setField('debut_subrogation', e.target.value)} style={{ fontSize: 13 }} />
                </div>
                <div className="wizard-form-group">
                  <label style={{ fontSize: 12 }}>Fin de subrogation</label>
                  <input type="date" value={form.fin_subrogation} onChange={e => setField('fin_subrogation', e.target.value)} style={{ fontSize: 13 }} />
                </div>
              </div>

              <h4 style={{ fontSize: 13, fontWeight: 600, marginTop: 16, marginBottom: 8 }}>Reprise</h4>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px 16px' }}>
                <div className="wizard-form-group">
                  <label style={{ fontSize: 12 }}>Date de reprise *</label>
                  <input type="date" value={form.date_reprise} onChange={e => setField('date_reprise', e.target.value)} style={{ fontSize: 13, borderColor: !form.date_reprise ? '#ef4444' : '#d1d5db' }} />
                </div>
                <div className="wizard-form-group">
                  <label style={{ fontSize: 12 }}>Motif de reprise *</label>
                  <select value={form.motif_reprise} onChange={e => setField('motif_reprise', e.target.value)} style={{ fontSize: 13 }}>
                    {MOTIFS_REPRISE.map(m => (
                      <option key={m.value} value={m.value}>{m.label}</option>
                    ))}
                  </select>
                </div>
              </div>
              <div style={{ marginTop: 8, display: 'flex', alignItems: 'center', gap: 8 }}>
                <button
                  type="button"
                  onClick={() => setField('reprise_anticipee', !form.reprise_anticipee)}
                  style={{ padding: '3px 10px', borderRadius: 4, border: 'none', fontSize: 11, fontWeight: 600, cursor: 'pointer', background: form.reprise_anticipee ? '#00815d' : '#e2e8f0', color: form.reprise_anticipee ? '#fff' : '#64748b' }}
                >
                  {form.reprise_anticipee ? 'OUI' : 'NON'}
                </button>
                <span style={{ fontSize: 13 }}>Reprise anticipée</span>
              </div>
            </div>

            {/* Indemnisation employeur */}
            <div style={{ border: '1px solid #e2e8f0', borderRadius: 6, padding: 16, marginBottom: 16 }}>
              <h4 style={{ fontSize: 14, fontWeight: 600, marginBottom: 8 }}>Indemnisation employeur sur la période d'arrêt</h4>
              <div style={{ background: '#e8f4fd', border: '1px solid #b6d4fe', borderRadius: 6, padding: '10px 16px', fontSize: 13, color: '#334155' }}>
                <Icon name="info" size="sm" style={{ color: '#0d6efd', marginRight: 8 }} />
                Il est nécessaire d'enregistrer l'arrêt de travail afin de permettre le calcul de l'indemnisation employeur.
              </div>
            </div>

            {/* Footer */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                {errors.length > 0 && (
                  <span style={{ fontSize: 12, color: '#ef4444' }}>Il y a {errors.length} erreur(s)</span>
                )}
              </div>
              <div style={{ display: 'flex', gap: 8 }}>
                <button onClick={() => setShowForm(false)} style={{ background: '#fff', color: '#334155', border: '1px solid #d1d5db', borderRadius: 4, padding: '8px 16px', fontSize: 13, cursor: 'pointer' }}>Annuler</button>
                <button onClick={handleSave} disabled={errors.length > 0} style={{ background: errors.length > 0 ? '#e2e8f0' : '#00815d', color: errors.length > 0 ? '#94a3b8' : '#fff', border: 'none', borderRadius: 4, padding: '8px 16px', fontSize: 13, cursor: errors.length > 0 ? 'default' : 'pointer' }}>Enregistrer</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default ArretsTravail;
