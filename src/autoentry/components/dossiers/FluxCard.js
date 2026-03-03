import React from 'react';
import Icon from '../../../dashboard/Icon';

function FluxCard({ flux, onClick }) {
  return (
    <div className="ae-flux-card" onClick={onClick}>
      <div className="ae-flux-card-icon" style={{ background: flux.color + '18' }}>
        <Icon name={flux.icon} />
      </div>
      <div className="ae-flux-card-body">
        <h3 className="ae-flux-card-title">{flux.label}</h3>
        <p className="ae-flux-card-desc">{flux.description}</p>
      </div>
      <div className="ae-flux-card-arrow">
        <Icon name="chevron-right" />
      </div>
    </div>
  );
}

export default FluxCard;
