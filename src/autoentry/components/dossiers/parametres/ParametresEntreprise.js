import React, { useState } from 'react';
import { PARAMETRES_TABS } from '../../../AutoEntryData';
import InfosEntreprise from './InfosEntreprise';
import ParametresComptables from './ParametresComptables';
import Notifications from './Notifications';
import BoitesAuxLettres from './BoitesAuxLettres';
import Preferences from './Preferences';
import GestionDesFichiers from './GestionDesFichiers';

function ParametresEntreprise({ companyName, onToast }) {
  const [activeTab, setActiveTab] = useState('infos');

  const renderContent = () => {
    switch (activeTab) {
      case 'infos':
        return <InfosEntreprise companyName={companyName} onToast={onToast} />;
      case 'comptable':
        return <ParametresComptables onToast={onToast} />;
      case 'notifications':
        return <Notifications onToast={onToast} />;
      case 'boites':
        return <BoitesAuxLettres onToast={onToast} />;
      case 'preferences':
        return <Preferences onToast={onToast} />;
      case 'fichiers':
        return <GestionDesFichiers onToast={onToast} />;
      default:
        return <InfosEntreprise companyName={companyName} onToast={onToast} />;
    }
  };

  return (
    <div className="ae-parametres">
      <div className="ae-parametres-header">
        <h2>Paramètres</h2>
      </div>

      <div className="ae-parametres-body">
        <nav className="ae-parametres-nav">
          {PARAMETRES_TABS.map(tab => (
            <button
              key={tab.id}
              className={`ae-parametres-tab ${activeTab === tab.id ? 'active' : ''}`}
              onClick={() => setActiveTab(tab.id)}
            >
              {tab.label}
            </button>
          ))}
        </nav>

        <div className="ae-parametres-content">
          {renderContent()}
        </div>
      </div>
    </div>
  );
}

export default ParametresEntreprise;
