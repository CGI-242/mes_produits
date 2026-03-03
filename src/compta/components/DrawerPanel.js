import React from 'react';
import Icon from '../../dashboard/Icon';

function DrawerPanel({ open, onClose, title, children, footer }) {
  if (!open) return null;

  return (
    <div className="compta-drawer-overlay" onClick={onClose}>
      <div className="compta-drawer-panel" onClick={e => e.stopPropagation()}>
        <div className="compta-drawer-header">
          <h2 className="compta-drawer-title">{title}</h2>
          <button className="compta-drawer-close" onClick={onClose}>
            <Icon name="close" />
          </button>
        </div>
        <div className="compta-drawer-body">
          {children}
        </div>
        {footer && (
          <div className="compta-drawer-footer">
            {footer}
          </div>
        )}
      </div>
    </div>
  );
}

export default DrawerPanel;
