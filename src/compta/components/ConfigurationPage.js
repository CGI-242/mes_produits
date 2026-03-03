import React from 'react';
import { CONFIGURATION_SECTIONS } from '../comptaData';

function ConfigurationPage({ onOpenOverlay }) {
  return (
    <div className="compta-page compta-config-page">
      <h1 className="compta-page-title">Configuration</h1>
      <p className="compta-page-subtitle">
        Personnalisez Sage Active selon les besoins de votre entreprise.
      </p>

      <div className="compta-config-card">
        {CONFIGURATION_SECTIONS.map((section, i) => (
          <div key={i} className="compta-config-section">
            <h3 className="compta-config-section-title">{section.title}</h3>
            <div className="compta-config-items">
              {section.items.map(item => (
                <div key={item.id} className="compta-config-item">
                  <button
                    className="compta-config-link"
                    onClick={() => onOpenOverlay && onOpenOverlay(item.id)}
                  >
                    {item.label}
                  </button>
                  <p className="compta-config-desc">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ConfigurationPage;
