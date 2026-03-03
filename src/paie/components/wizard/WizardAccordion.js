import React, { useState } from 'react';

function WizardAccordion({ title, badge, children }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="wizard-accordion">
      <button className="wizard-accordion-header" onClick={() => setOpen(!open)}>
        <span style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          {title}
          {badge && (
            <span className={`wizard-accordion-badge ${badge}`}>
              {badge === 'warning' ? '⚠' : '✓'}
            </span>
          )}
        </span>
        <span className={`wizard-accordion-arrow ${open ? 'open' : ''}`}>&#9660;</span>
      </button>
      {open && (
        <div className="wizard-accordion-body">
          {children}
        </div>
      )}
    </div>
  );
}

export default WizardAccordion;
