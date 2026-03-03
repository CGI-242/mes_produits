import React from 'react';
import { ETATS_SECTIONS } from '../comptaData';

function EtatsPage() {
  return (
    <div className="compta-page compta-etats-page">
      <h1 className="compta-page-title">États</h1>
      <p className="compta-page-subtitle">
        Consultez les états pour avoir une vision détaillée de votre entreprise et de ses données financières.
      </p>

      <div className="compta-etats-card">
        {ETATS_SECTIONS.map((section, i) => (
          <div key={i} className="compta-etats-section">
            <h3 className="compta-etats-section-title">{section.title}</h3>
            <div className="compta-etats-items">
              {section.items.map(item => (
                <div key={item.id} className="compta-etats-item">
                  <button className="compta-etats-link">{item.label}</button>
                  <p className="compta-etats-desc">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default EtatsPage;
