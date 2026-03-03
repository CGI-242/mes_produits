import React from 'react';

function DsnPlaceholder({ title, breadcrumb }) {
  return (
    <div style={{ padding: 24 }}>
      {/* Breadcrumb */}
      {breadcrumb && (
        <div style={{ fontSize: 12, color: '#6b7280', marginBottom: 12 }}>
          {breadcrumb}
        </div>
      )}

      {/* Title */}
      <h2 style={{ fontSize: 18, fontWeight: 600, marginBottom: 0 }}>
        {title}
      </h2>

      {/* Info text */}
      <p style={{ fontSize: 13, color: '#6b7280', marginTop: 16 }}>
        Cette fonctionnalité sera disponible prochainement.
      </p>
    </div>
  );
}

export default DsnPlaceholder;
