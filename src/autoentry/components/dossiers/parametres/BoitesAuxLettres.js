import React, { useState } from 'react';
import Icon from '../../../../dashboard/Icon';
import { MAILBOXES } from '../../../AutoEntryData';

function BoitesAuxLettres({ onToast }) {
  const [boites] = useState(MAILBOXES);

  const handleCopyEmail = (email) => {
    navigator.clipboard.writeText(email).then(() => {
      if (onToast) onToast('Adresse copiée');
    }).catch(() => {});
  };

  return (
    <div className="ae-param-section">
      <h3 className="ae-param-title">Boîtes aux lettres</h3>
      <p className="ae-param-desc">
        Envoyez vos documents par e-mail à ces adresses pour qu'ils soient automatiquement traités.
      </p>

      <div className="ae-mailboxes">
        {boites.map(b => (
          <div key={b.id} className="ae-mailbox-card">
            <div className="ae-mailbox-info">
              <div className="ae-mailbox-icon">
                <Icon name="envelope" />
              </div>
              <div>
                <strong className="ae-mailbox-label">{b.label}</strong>
                <p className="ae-mailbox-desc">{b.description}</p>
                <code className="ae-mailbox-email">{b.email}</code>
              </div>
            </div>
            <button
              className="ae-btn-secondary ae-btn-sm"
              onClick={() => handleCopyEmail(b.email)}
            >
              Copier
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default BoitesAuxLettres;
