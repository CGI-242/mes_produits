import React from 'react';

// Composant icone CSS reutilisable
// Utilisation: <Icon name="document" /> ou <Icon name="person" color="green" size="sm" />
function Icon({ name, color, size, className, style }) {
  const classes = [
    'cicon',
    `cicon-${name}`,
    color ? `cicon-${color}` : '',
    size ? `cicon-${size}` : '',
    className || '',
  ].filter(Boolean).join(' ');

  return <span className={classes} style={style}></span>;
}

export default Icon;
