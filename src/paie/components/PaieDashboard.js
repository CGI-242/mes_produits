import React, { useState } from 'react';
import EtablissementWizard from './EtablissementWizard';

function PaieDashboard({ etablissements, onAddEtablissement, cabinetId }) {
  const [showWizard, setShowWizard] = useState(false);
  const [searchRS, setSearchRS] = useState('');
  const [searchSIRET, setSearchSIRET] = useState('');

  const handleSaveEtablissement = (data) => {
    onAddEtablissement(data);
    setShowWizard(false);
  };

  const filtered = etablissements.filter(e =>
    e.raison_sociale.toLowerCase().includes(searchRS.toLowerCase()) &&
    (e.siret || '').includes(searchSIRET)
  );

  return (
    <div className="paie-dashboard">
      <div className="paie-dashboard-header">
        <h3>Etablissements</h3>
        <p>
          Vous pouvez créer un établissement à partir d'une DSN ou d'un formulaire
          (<strong>Ajouter un établissement</strong>) ou à partir d'un fichier Excel (<strong>Actions</strong>).
        </p>
        <p>Vous devez créer au moins un établissement pour passer à l'étape suivante.</p>
      </div>

      <div className="paie-dashboard-actions">
        <button className="btn-add-etab" onClick={() => setShowWizard(true)}>
          + Ajouter un établissement
        </button>
        <button className="btn-actions-dropdown">
          Actions &#9662;
        </button>
      </div>

      <div className="etab-table-wrapper">
        <table className="etab-table">
          <thead>
            <tr>
              <th>Raison sociale &#8593;</th>
              <th>SIRET</th>
              <th>Nombre de salariés</th>
            </tr>
            <tr className="etab-search-row">
              <th>
                <div className="etab-search-cell">
                  <input
                    type="text"
                    value={searchRS}
                    onChange={e => setSearchRS(e.target.value)}
                    placeholder=""
                  />
                  <span className="etab-search-icon">&#128269;</span>
                </div>
              </th>
              <th>
                <div className="etab-search-cell">
                  <input
                    type="text"
                    value={searchSIRET}
                    onChange={e => setSearchSIRET(e.target.value)}
                    placeholder=""
                  />
                  <span className="etab-search-icon">&#128269;</span>
                </div>
              </th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {filtered.length === 0 ? (
              <tr>
                <td colSpan={3} className="etab-table-empty">Aucune donnée</td>
              </tr>
            ) : (
              filtered.map((etab) => (
                <tr key={etab.id}>
                  <td>{etab.raison_sociale}</td>
                  <td>{etab.siret}</td>
                  <td>{etab.nb_salaries || 0}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <div className="paie-pagination">
        <span>Voir <select className="pagination-select"><option>25</option></select> éléments</span>
        <span>Page <input className="pagination-input" type="text" value={filtered.length > 0 ? '1' : '0'} readOnly /> sur {filtered.length > 0 ? 1 : 0}</span>
        <span>{filtered.length} élément{filtered.length !== 1 ? 's' : ''}</span>
      </div>

      {showWizard && (
        <EtablissementWizard
          onClose={() => setShowWizard(false)}
          onSave={handleSaveEtablissement}
        />
      )}
    </div>
  );
}

export default PaieDashboard;
