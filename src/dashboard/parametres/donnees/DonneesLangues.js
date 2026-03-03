import React from 'react';
import useSettings from '../../../hooks/useSettings';

const LANGUES = [
  'Arabic', 'Armenian', 'Canadian French', 'Czech', 'Dutch', 'Estonian',
  'English (British)', 'English (Canada)', 'English (US)', 'English (ZA)',
  'French', 'Georgian', 'German', 'Hebrew', 'Latvian', 'Lithuanian',
  'Polish', 'Portuguese', 'Romanian', 'Russian', 'Spanish', 'Thai',
];

const defaultData = { langues: LANGUES };

function DonneesLangues({ cabinetId }) {
  const { data, loading } = useSettings('langues', cabinetId, defaultData);

  if (loading) {
    return <div>Chargement...</div>;
  }

  return (
    <div>
      <h2>Langues</h2>
      <table className="settings-table">
        <thead>
          <tr><th>Langue</th><th>Employés</th><th></th></tr>
        </thead>
        <tbody>
          {data.langues.map((langue, i) => (
            <tr key={i}>
              <td>{langue}</td>
              <td>0</td>
              <td><span className="settings-link">Admissibilité</span></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default DonneesLangues;
