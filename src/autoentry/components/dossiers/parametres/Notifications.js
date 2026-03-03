import React, { useState } from 'react';
import { NOTIFICATIONS_CONFIG } from '../../../AutoEntryData';

function Notifications({ onToast }) {
  const [config, setConfig] = useState(
    NOTIFICATIONS_CONFIG.map(n => ({ ...n }))
  );

  const toggleNotif = (id, channel) => {
    setConfig(prev => prev.map(n =>
      n.id === id ? { ...n, [channel]: !n[channel] } : n
    ));
  };

  const handleSave = () => {
    if (onToast) onToast('Notifications mises à jour');
  };

  return (
    <div className="ae-param-section">
      <h3 className="ae-param-title">Notifications</h3>
      <p className="ae-param-desc">Choisissez quelles notifications recevoir et par quel canal.</p>

      <table className="ae-table ae-table-compact">
        <thead>
          <tr>
            <th>Événement</th>
            <th style={{ width: 100, textAlign: 'center' }}>E-mail</th>
            <th style={{ width: 100, textAlign: 'center' }}>Application</th>
          </tr>
        </thead>
        <tbody>
          {config.map(n => (
            <tr key={n.id}>
              <td>{n.label}</td>
              <td style={{ textAlign: 'center' }}>
                <input
                  type="checkbox"
                  checked={n.email}
                  onChange={() => toggleNotif(n.id, 'email')}
                />
              </td>
              <td style={{ textAlign: 'center' }}>
                <input
                  type="checkbox"
                  checked={n.app}
                  onChange={() => toggleNotif(n.id, 'app')}
                />
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className="ae-form-actions">
        <button className="ae-btn-primary" onClick={handleSave}>Enregistrer</button>
      </div>
    </div>
  );
}

export default Notifications;
