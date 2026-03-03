import React, { useState } from 'react';

function AutorisationsEmployes() {
  const [chefEquipe, setChefEquipe] = useState(false);
  const [voirEmails, setVoirEmails] = useState(false);
  const [afficherResponsable, setAfficherResponsable] = useState(true);
  const [afficherDateDebut, setAfficherDateDebut] = useState(false);
  const [nationalite, setNationalite] = useState(true);
  const [photoProfil, setPhotoProfil] = useState(true);
  const [accesPaie, setAccesPaie] = useState(false);
  const [limitePaie, setLimitePaie] = useState('7 jours');

  return (
    <div>
      <h2>Autorisations d'un employé</h2>

      <h3>Accès à l'aperçu</h3>
      <div className="settings-checkbox-group">
        <label><input type="checkbox" checked={chefEquipe} onChange={e => setChefEquipe(e.target.checked)} /> Afficher les chefs d'équipe à tous les employés</label>
        <label><input type="checkbox" checked={voirEmails} onChange={e => setVoirEmails(e.target.checked)} /> Permettre aux employés de voir les e-mails d'autres employés</label>
      </div>
      <p className="settings-description">Les responsables ont accès uniquement aux adresses e-mail de leurs collaborateurs directs et des membres de leur équipe.</p>

      <h3>Cartes d'information</h3>
      <p className="settings-description">Les cartes d'information apparaissent sur la page de l'annuaire des entreprises.</p>
      <div className="settings-checkbox-group">
        <label><input type="checkbox" checked={afficherResponsable} onChange={e => setAfficherResponsable(e.target.checked)} /> Afficher le nom du responsable direct dans la carte d'informations</label>
        <label><input type="checkbox" checked={afficherDateDebut} onChange={e => setAfficherDateDebut(e.target.checked)} /> Afficher la date de début d'emploi dans la carte d'information</label>
      </div>

      <h3>Modifier l'accès</h3>
      <p className="settings-section-label">Permettre aux employés de modifier :</p>
      <div className="settings-checkbox-group">
        <label><input type="checkbox" /> E-mail professionnel</label>
        <label><input type="checkbox" /> Situation d'emploi</label>
        <label><input type="checkbox" checked={nationalite} onChange={e => setNationalite(e.target.checked)} /> Nationalité</label>
        <label><input type="checkbox" checked={photoProfil} onChange={e => setPhotoProfil(e.target.checked)} /> Photo de profil</label>
        <label><input type="checkbox" /> Date de naissance</label>
        <label><input type="checkbox" /> Option visibilité de la date de naissance</label>
      </div>

      <h3>Accès aux bulletins de paie</h3>
      <div className="settings-checkbox-group">
        <label><input type="checkbox" checked={accesPaie} onChange={e => setAccesPaie(e.target.checked)} /> Permettre aux employés d'accéder à leurs fiches de paie après la cessation d'activité</label>
      </div>
      <div className="settings-form-group">
        <label>Définir une limite de temps d'accès au bulletin de paie</label>
        <select className="settings-select" value={limitePaie} onChange={e => setLimitePaie(e.target.value)}>
          <option>7 jours</option>
          <option>30 jours</option>
          <option>90 jours</option>
          <option>Illimité</option>
        </select>
      </div>

      <button className="settings-save-btn">Enregistrer</button>
    </div>
  );
}

export default AutorisationsEmployes;
