import React from 'react';
import Icon from '../../../../dashboard/Icon';
import Depenses from './Depenses';
import NotesDeFrais from './NotesDeFrais';
import Revision from './Revision';

const TABS = [
  { id: 'depenses', label: 'Dépenses' },
  { id: 'notes_frais', label: 'Notes de frais' },
  { id: 'revision', label: 'Révision' },
];

function NotesDesFraisPage({ activeSubPage, onChangeSubPage, onToast }) {
  const currentTab = activeSubPage || 'depenses';

  const renderContent = () => {
    switch (currentTab) {
      case 'depenses':
        return <Depenses onToast={onToast} />;
      case 'notes_frais':
        return <NotesDeFrais onToast={onToast} />;
      case 'revision':
        return <Revision onToast={onToast} />;
      default:
        return <Depenses onToast={onToast} />;
    }
  };

  return (
    <div className="ae-flux-page">
      <div className="ae-flux-page-header">
        <div className="ae-flux-page-title-row">
          <div className="ae-flux-page-icon" style={{ background: '#e74c3c18' }}>
            <Icon name="clip" />
          </div>
          <h2 className="ae-flux-page-title">Notes de frais</h2>
        </div>
      </div>

      <div className="ae-flux-tabs">
        {TABS.map(tab => (
          <button
            key={tab.id}
            className={`ae-flux-tab ${currentTab === tab.id ? 'active' : ''}`}
            onClick={() => onChangeSubPage(tab.id)}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="ae-flux-content">
        {renderContent()}
      </div>
    </div>
  );
}

export default NotesDesFraisPage;
