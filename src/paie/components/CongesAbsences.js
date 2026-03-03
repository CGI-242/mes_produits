import React, { useState } from 'react';
import Icon from '../../dashboard/Icon';

const JOURS = ['Lu', 'Ma', 'Me', 'Je', 'Ve', 'Sa', 'Di'];

function CongesAbsences({ salaries = [] }) {
  const [selectedSalarie, setSelectedSalarie] = useState(salaries.length > 0 ? '0' : '');
  const [mois, setMois] = useState(0); // janvier = 0
  const [annee, setAnnee] = useState(2026);
  const [nature, setNature] = useState('');
  const [dateDebut, setDateDebut] = useState('');
  const [dateFin, setDateFin] = useState('');
  const [jours, setJours] = useState('');
  const [heures, setHeures] = useState('');
  const [dateImputation, setDateImputation] = useState('');
  const [apMidi, setApMidi] = useState(false);
  const [matin, setMatin] = useState(false);
  const [affichage, setAffichage] = useState('mensuel');
  const [voirConges, setVoirConges] = useState('en_cours');

  const moisNoms = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'];

  // Calcul du calendrier
  const premierJour = new Date(annee, mois, 1);
  const dernierJour = new Date(annee, mois + 1, 0);
  const debutSemaine = (premierJour.getDay() + 6) % 7; // Lundi = 0
  const nbJours = dernierJour.getDate();

  const joursCalendrier = [];
  // Jours du mois précédent
  const dernierJourPrec = new Date(annee, mois, 0).getDate();
  for (let i = debutSemaine - 1; i >= 0; i--) {
    joursCalendrier.push({ jour: dernierJourPrec - i, courant: false });
  }
  // Jours du mois courant
  for (let i = 1; i <= nbJours; i++) {
    joursCalendrier.push({ jour: i, courant: true });
  }
  // Compléter la dernière semaine
  let j = 1;
  while (joursCalendrier.length % 7 !== 0) {
    joursCalendrier.push({ jour: j++, courant: false });
  }

  const prevMois = () => {
    if (mois === 0) { setMois(11); setAnnee(annee - 1); }
    else setMois(mois - 1);
  };
  const nextMois = () => {
    if (mois === 11) { setMois(0); setAnnee(annee + 1); }
    else setMois(mois + 1);
  };

  return (
    <div style={{ padding: 24 }}>
      <h2 style={{ fontSize: 18, fontWeight: 600, marginBottom: 16 }}>Congés et absences</h2>

      <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 20 }}>
        <label style={{ fontSize: 13, fontWeight: 500 }}>Salarié :</label>
        <select value={selectedSalarie} onChange={e => setSelectedSalarie(e.target.value)} style={{ fontSize: 13, padding: '6px 10px', borderRadius: 4, border: '1px solid #d1d5db', minWidth: 250 }}>
          <option value="">Sélectionnez...</option>
          {salaries.map((s, i) => (
            <option key={i} value={String(i)}>{String(i + 1).padStart(4, '0')} - {s.nom} {s.prenom}</option>
          ))}
        </select>
        <span style={{ fontSize: 12, color: '#64748b' }}>Filtre : Aucun</span>
        <div style={{ marginLeft: 'auto' }}>
          <button style={{ background: '#00815d', color: '#fff', border: 'none', borderRadius: 4, padding: '6px 14px', fontSize: 13, cursor: 'pointer' }}>Créer</button>
        </div>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 16 }}>
        <label style={{ fontSize: 13 }}>Affichage :</label>
        <select value={affichage} onChange={e => setAffichage(e.target.value)} style={{ fontSize: 13, padding: '4px 8px', borderRadius: 4, border: '1px solid #d1d5db' }}>
          <option value="mensuel">Mensuel</option>
          <option value="annuel">Annuel</option>
        </select>
      </div>

      <div style={{ display: 'flex', gap: 24 }}>
        {/* Calendrier */}
        <div style={{ minWidth: 280 }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }}>
            <button onClick={prevMois} style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: 16 }}>&#9664;</button>
            <span style={{ fontWeight: 600, fontSize: 14 }}>{moisNoms[mois]} {annee}</span>
            <button onClick={nextMois} style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: 16 }}>&#9654;</button>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: 2, textAlign: 'center' }}>
            {JOURS.map(j => (
              <div key={j} style={{ fontSize: 11, fontWeight: 600, color: '#64748b', padding: 4 }}>{j}</div>
            ))}
            {joursCalendrier.map((d, i) => (
              <div key={i} style={{ padding: 6, fontSize: 13, color: d.courant ? '#1e293b' : '#cbd5e1', borderRadius: 4, cursor: 'pointer' }}>
                {d.jour}
              </div>
            ))}
          </div>
        </div>

        {/* Formulaire congé/absence */}
        <div style={{ flex: 1, border: '1px solid #e2e8f0', borderRadius: 8, padding: 16 }}>
          <h3 style={{ fontSize: 14, fontWeight: 600, marginBottom: 12 }}>Congé ou absence</h3>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px 16px' }}>
            <div className="wizard-form-group" style={{ gridColumn: '1 / -1' }}>
              <label style={{ fontSize: 12 }}>Nature</label>
              <select value={nature} onChange={e => setNature(e.target.value)} style={{ fontSize: 13 }}>
                <option value="">Sélectionnez...</option>
                <option value="conge_paye">Congé payé</option>
                <option value="maladie">Maladie</option>
                <option value="rtt">RTT</option>
                <option value="sans_solde">Sans solde</option>
              </select>
            </div>
            <div className="wizard-form-group">
              <label style={{ fontSize: 12 }}>Date début</label>
              <input type="date" value={dateDebut} onChange={e => setDateDebut(e.target.value)} style={{ fontSize: 13 }} />
            </div>
            <div className="wizard-form-group">
              <label style={{ fontSize: 12 }}>Date fin</label>
              <input type="date" value={dateFin} onChange={e => setDateFin(e.target.value)} style={{ fontSize: 13 }} />
            </div>
            <div className="wizard-form-group">
              <label style={{ fontSize: 12 }}>Jours</label>
              <input type="text" value={jours} onChange={e => setJours(e.target.value)} style={{ fontSize: 13 }} />
            </div>
            <div className="wizard-form-group">
              <label style={{ fontSize: 12 }}>Heures</label>
              <input type="text" value={heures} onChange={e => setHeures(e.target.value)} style={{ fontSize: 13 }} />
            </div>
            <div className="wizard-form-group" style={{ gridColumn: '1 / -1' }}>
              <label style={{ fontSize: 12 }}>Date d'imputation</label>
              <input type="date" value={dateImputation} onChange={e => setDateImputation(e.target.value)} style={{ fontSize: 13 }} />
            </div>
            <div style={{ display: 'flex', gap: 16 }}>
              <label style={{ fontSize: 12, display: 'flex', alignItems: 'center', gap: 4 }}>
                <input type="checkbox" checked={apMidi} onChange={e => setApMidi(e.target.checked)} /> Après-midi
              </label>
              <label style={{ fontSize: 12, display: 'flex', alignItems: 'center', gap: 4 }}>
                <input type="checkbox" checked={matin} onChange={e => setMatin(e.target.checked)} /> Matin
              </label>
            </div>
          </div>
        </div>
      </div>

      {/* Tableau récapitulatif */}
      <div style={{ marginTop: 20 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 10 }}>
          <label style={{ fontSize: 13 }}>Voir les congés et absences :</label>
          <select value={voirConges} onChange={e => setVoirConges(e.target.value)} style={{ fontSize: 13, padding: '4px 8px', borderRadius: 4, border: '1px solid #d1d5db' }}>
            <option value="en_cours">En cours</option>
            <option value="tous">Tous</option>
          </select>
        </div>
        <table className="wizard-table" style={{ width: '100%' }}>
          <thead>
            <tr>
              <th>Nature</th>
              <th>Libellé</th>
              <th>Date début</th>
              <th style={{ width: 70 }}>Après-midi</th>
              <th>Date fin</th>
              <th style={{ width: 50 }}>Matin</th>
              <th style={{ width: 60 }}>Jours</th>
              <th style={{ width: 60 }}>Heures</th>
              <th>Date d'imputation</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td colSpan={9} style={{ textAlign: 'center', padding: 20, color: '#999', fontSize: 13 }}>Aucune donnée</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default CongesAbsences;
