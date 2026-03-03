import React, { useMemo } from 'react';
import Icon from '../../../dashboard/Icon';
import WizardAccordion from './WizardAccordion';

const PAIEMENT_OPTIONS = [
  { value: '', label: 'Aucun' },
  { value: 'Chèque', label: 'Chèque' },
  { value: 'Virement', label: 'Virement' },
  { value: 'Télérèglement', label: 'Télérèglement' },
  { value: 'TIP', label: 'TIP' },
  { value: 'Prélèvement', label: 'Prélèvement' },
];

function EtabParamOrganismes({ data, onChange, organismes = {} }) {
  // Séparer les organismes : retraite → groupes, le reste → paramétrage
  const { orgList, groupeList } = useMemo(() => {
    const orgs = [];
    const groupes = [];
    Object.entries(organismes).forEach(([sectionKey, items]) => {
      (items || []).forEach((org, idx) => {
        const entry = {
          ...org,
          sectionKey,
          uniqueKey: org.id || `${sectionKey}_${idx}`,
        };
        if (sectionKey === 'retraite') {
          groupes.push(entry);
        } else {
          orgs.push(entry);
        }
      });
    });
    return { orgList: orgs, groupeList: groupes };
  }, [organismes]);

  const settings = data.settings || {};
  const groupesSettings = data.groupes_settings || {};

  const getSetting = (store, uniqueKey) => {
    return store[uniqueKey] || { periodicite: 'Mensuelle', paiement: '' };
  };

  const updateSetting = (storeKey, uniqueKey, field, value) => {
    const store = data[storeKey] || {};
    const current = getSetting(store, uniqueKey);
    onChange({
      ...data,
      [storeKey]: {
        ...store,
        [uniqueKey]: { ...current, [field]: value },
      },
    });
  };

  const hasOrgWarning = orgList.length > 0 && orgList.some(org => !getSetting(settings, org.uniqueKey).paiement);
  const hasGroupeWarning = groupeList.length > 0 && groupeList.some(org => !getSetting(groupesSettings, org.uniqueKey).paiement);

  const renderTable = (storeKey, store, items) => (
    <table className="wizard-table">
      <thead>
        <tr>
          <th>Raison sociale</th>
          <th style={{ width: 140 }}>Périodicité</th>
          <th style={{ width: 140 }}>Paiement</th>
        </tr>
      </thead>
      <tbody>
        {items.length === 0 ? (
          <tr><td colSpan={3} className="wizard-table-empty">Aucun organisme ajouté</td></tr>
        ) : items.map(org => {
          const s = getSetting(store, org.uniqueKey);
          return (
            <tr key={org.uniqueKey}>
              <td>{org.description}</td>
              <td>
                <select
                  value={s.periodicite}
                  onChange={e => updateSetting(storeKey, org.uniqueKey, 'periodicite', e.target.value)}
                  style={{
                    width: '100%',
                    padding: '6px 8px',
                    border: '1px solid #d1d5db',
                    borderRadius: 4,
                    fontSize: 13,
                    background: '#fff',
                  }}
                >
                  <option value="Mensuelle">Mensuelle</option>
                  <option value="Trimestrielle">Trimestrielle</option>
                  <option value="Annuelle">Annuelle</option>
                </select>
              </td>
              <td>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                  <select
                    value={s.paiement}
                    onChange={e => updateSetting(storeKey, org.uniqueKey, 'paiement', e.target.value)}
                    style={{
                      flex: 1,
                      padding: '6px 8px',
                      border: '1px solid #d1d5db',
                      borderRadius: 4,
                      fontSize: 13,
                      background: '#fff',
                      color: !s.paiement ? '#6b7280' : undefined,
                    }}
                  >
                    {PAIEMENT_OPTIONS.map(opt => (
                      <option key={opt.value} value={opt.value}>{opt.label}</option>
                    ))}
                  </select>
                  {!s.paiement && (
                    <span style={{ color: '#f59e0b', flexShrink: 0 }}><Icon name="warning" size="sm" /></span>
                  )}
                </div>
              </td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );

  return (
    <div className="wizard-form-section">
      <h4>Paramétrage des organismes</h4>

      <WizardAccordion title="Paramétrage des organismes" badge={orgList.length === 0 ? null : (hasOrgWarning ? 'warning' : 'ok')}>
        {hasOrgWarning && (
          <div className="wizard-alert warning" style={{ marginBottom: 12 }}>
            <span className="wizard-alert-icon"><Icon name="warning" /></span>
            Veuillez renseigner un mode de paiement.
          </div>
        )}
        {renderTable('settings', settings, orgList)}
      </WizardAccordion>

      <WizardAccordion title="Paramétrage des groupes d'organismes" badge={groupeList.length === 0 ? null : (hasGroupeWarning ? 'warning' : 'ok')}>
        {hasGroupeWarning && (
          <div className="wizard-alert warning" style={{ marginBottom: 12 }}>
            <span className="wizard-alert-icon"><Icon name="warning" /></span>
            Veuillez renseigner un mode de paiement.
          </div>
        )}
        {renderTable('groupes_settings', groupesSettings, groupeList)}
      </WizardAccordion>
    </div>
  );
}

export default EtabParamOrganismes;
