import React, { useState } from 'react';
import Icon from '../../dashboard/Icon';

const IMPORT_SECTIONS = [
  {
    id: 'taux_at',
    title: 'Importation des taux accident de travail',
    description: "Importez les taux d'accident de travail de vos salariés à partir du fichier .xml (DGFIP) disponible sur le tableau de bord de votre compte Net-entreprises.",
    hasDate: true,
  },
  {
    id: 'taux_pas',
    title: 'Importation des taux de prélèvement à la source',
    description: "Importez les taux nominatifs du prélèvement à la source de vos salariés à partir du fichier .xml (DGFIP) disponible sur le tableau de bord de votre compte Net-entreprises.",
    hasDate: true,
  },
  {
    id: 'donnees_salaries',
    title: 'Importation des données salariés',
    descriptionJsx: true,
  },
  {
    id: 'elements_variables',
    title: 'Importation des éléments variables',
    description: "Importez vos éléments de paie de la période via un fichier Excel.",
  },
  {
    id: 'conges_absences',
    title: 'Importation des congés et absences',
    descriptionConges: true,
  },
  {
    id: 'fichier_dsn',
    title: 'Importation du fichier DSN',
    description: "Importez la DSN de vos établissements secondaires (via un fichier .txt), afin de créer vos établissements.",
  },
  {
    id: 'donnees_etablissements',
    title: 'Importation des données établissements',
    descriptionEtab: true,
  },
];

export default function ImportationDonnees() {
  const today = new Date().toISOString().slice(0, 10);
  const [dates, setDates] = useState({ taux_at: today, taux_pas: today });
  const [files, setFiles] = useState({});

  const updateDate = (id, val) => setDates(prev => ({ ...prev, [id]: val }));
  const updateFile = (id, val) => setFiles(prev => ({ ...prev, [id]: val }));

  const cardStyle = {
    border: '1px solid #e2e5ea', borderRadius: 8, padding: '20px 24px',
    marginBottom: 16, background: '#fff'
  };
  const titleStyle = { fontSize: 16, fontWeight: 600, color: '#1a3c34', marginBottom: 8 };
  const descStyle = { fontSize: 13, color: '#374151', lineHeight: 1.5, marginBottom: 12 };
  const fileRowStyle = {
    display: 'flex', alignItems: 'center', gap: 12
  };
  const fileInputStyle = {
    flex: 1, maxWidth: 400, padding: '6px 10px', fontSize: 13,
    border: '1px solid #d1d5db', borderRadius: 4, background: '#fff',
    display: 'flex', alignItems: 'center', gap: 8
  };

  const renderDescription = (section) => {
    if (section.descriptionJsx) {
      return (
        <p style={descStyle}>
          Complétez ce <a href="#" style={{ color: '#00815d', fontWeight: 500 }}>modèle de fichier Excel</a> en vous appuyant sur ces <a href="#" style={{ color: '#00815d', fontWeight: 500 }}>préconisations</a>, pour importer vos salariés (en création ou en mise à jour).
        </p>
      );
    }
    if (section.descriptionConges) {
      return (
        <p style={descStyle}>
          Complétez ce <a href="#" style={{ color: '#00815d', fontWeight: 500 }}>modèle de fichier Excel</a>, pour importer les congés et absences de vos salariés.
        </p>
      );
    }
    if (section.descriptionEtab) {
      return (
        <p style={descStyle}>
          Complétez ce <a href="#" style={{ color: '#00815d', fontWeight: 500 }}>modèle de fichier Excel</a> en vous appuyant sur ces <a href="#" style={{ color: '#00815d', fontWeight: 500 }}>préconisations</a>, pour importer vos établissements (en création ou en mise à jour).
        </p>
      );
    }
    return <p style={descStyle}>{section.description}</p>;
  };

  return (
    <div style={{ padding: 24 }}>
      <h2 style={{ fontSize: 20, fontWeight: 700, margin: '0 0 4px' }}>Importation des données</h2>
      <hr style={{ border: 'none', borderTop: '1px solid #e2e5ea', margin: '16px 0 24px' }} />

      {IMPORT_SECTIONS.map(section => (
        <div key={section.id} style={cardStyle}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
            <div style={{ flex: 1 }}>
              <h3 style={titleStyle}>{section.title}</h3>
              {renderDescription(section)}

              {section.hasDate && (
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12, fontSize: 13 }}>
                  <span style={{ fontWeight: 500 }}>Date de mise à disposition</span>
                  <Icon name="info" size="sm" style={{ cursor: 'pointer', color: '#00815d' }} />
                  <input type="date" value={dates[section.id] || today}
                    onChange={e => updateDate(section.id, e.target.value)}
                    style={{ padding: '5px 8px', fontSize: 13, border: '1px solid #d1d5db', borderRadius: 3 }}
                  />
                </div>
              )}

              <div style={fileRowStyle}>
                <div style={fileInputStyle}>
                  <input
                    type="text"
                    placeholder="Sélectionnez un fichier ..."
                    value={files[section.id] || ''}
                    readOnly
                    style={{ flex: 1, border: 'none', outline: 'none', fontSize: 13, background: 'transparent' }}
                  />
                  <Icon name="search" size="sm" style={{ cursor: 'pointer', color: '#64748b' }} />
                  {files[section.id] && (
                    <button onClick={() => updateFile(section.id, '')} style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 0 }}>
                      <Icon name="close" size="sm" style={{ color: '#64748b' }} />
                    </button>
                  )}
                </div>
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'flex-start', gap: 12, marginLeft: 16 }}>
              <Icon name="info" size="sm" style={{ cursor: 'pointer', color: '#00815d', marginTop: 2 }} />
            </div>
          </div>

          <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: 12 }}>
            <button style={{
              padding: '8px 20px', fontSize: 13, fontWeight: 500,
              color: '#9ca3af', background: '#f3f4f6', border: '1px solid #d1d5db',
              borderRadius: 4, cursor: 'not-allowed'
            }} disabled>
              Importer
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
