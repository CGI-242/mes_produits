import React from 'react';
import PreferencesDocuments from './PreferencesDocuments';
import FactureVente from './FactureVente';
import Avoir from './Avoir';
import Devis from './Devis';
import BonLivraison from './BonLivraison';
import BonCommande from './BonCommande';
import DrawerPanel from './DrawerPanel';
import PaiementsEnLigne from './PaiementsEnLigne';
import ConnexionBancaire from './ConnexionBancaire';
import DeclarationsFiscales from './DeclarationsFiscales';
import PlanificationFacture from './PlanificationFacture';
import ConfigVentesAchats from './ConfigVentesAchats';
import ConfigArticlesServices from './ConfigArticlesServices';
import ModelesEmail from './ModelesEmail';
import ClientForm from './ClientForm';
import FournisseurForm from './FournisseurForm';
import SalarieForm from './SalarieForm';
import ContactDrawer from './ContactDrawer';
import ImportationPage from './ImportationPage';
import EcritureForm from './EcritureForm';
import ImportationEcritures from './ImportationEcritures';
import AutomatisationBancairePage from './AutomatisationBancairePage';
import ConnexionBancaireModal from './ConnexionBancaireModal';
import Toast from '../../components/Toast';

function ComptaOverlays({ state, actions, companyName, onSaveDocument, onSaveTiers, onSaveEcriture, onSaveBanque }) {
  const { showToast } = actions;

  return (
    <>
      {/* Overlay Préférences Documents */}
      {state.showPreferences && (
        <PreferencesDocuments
          companyName={companyName}
          onClose={() => actions.setShowPreferences(false)}
          onSave={() => { showToast('Préférences enregistrées avec succès'); actions.setShowPreferences(false); }}
        />
      )}

      {/* Overlay Facture */}
      {state.showFacture && (
        <FactureVente
          companyName={companyName}
          onClose={() => actions.setShowFacture(false)}
          onSave={(data) => {
            if (onSaveDocument) onSaveDocument(data || {}, 'facture');
            showToast('Facture enregistrée avec succès');
            actions.setShowFacture(false);
          }}
        />
      )}

      {/* Overlay Avoir */}
      {state.showAvoir && (
        <Avoir
          companyName={companyName}
          onClose={() => actions.setShowAvoir(false)}
          onSave={(data) => {
            if (onSaveDocument) onSaveDocument(data || {}, 'avoir');
            showToast('Avoir enregistré avec succès');
            actions.setShowAvoir(false);
          }}
        />
      )}

      {/* Overlay Devis */}
      {state.showDevis && (
        <Devis
          companyName={companyName}
          onClose={() => actions.setShowDevis(false)}
          onSave={(data) => {
            if (onSaveDocument) onSaveDocument(data || {}, 'devis');
            showToast('Devis enregistré avec succès');
            actions.setShowDevis(false);
          }}
        />
      )}

      {/* Overlay Bon de livraison */}
      {state.showBonLivraison && (
        <BonLivraison
          companyName={companyName}
          onClose={() => actions.setShowBonLivraison(false)}
          onSave={(data) => {
            if (onSaveDocument) onSaveDocument(data || {}, 'bon-livraison');
            showToast('Bon de livraison enregistré avec succès');
            actions.setShowBonLivraison(false);
          }}
        />
      )}

      {/* Overlay Bon de commande */}
      {state.showBonCommande && (
        <BonCommande
          companyName={companyName}
          onClose={() => actions.setShowBonCommande(false)}
          onSave={(data) => {
            if (onSaveDocument) onSaveDocument(data || {}, 'bon-commande');
            showToast('Bon de commande enregistré avec succès');
            actions.setShowBonCommande(false);
          }}
        />
      )}

      {/* Drawer Paiements en ligne */}
      <DrawerPanel open={state.showPaiements} onClose={() => actions.setShowPaiements(false)} title="Paiements en ligne">
        <PaiementsEnLigne onSave={() => { showToast('Configuration paiements enregistrée'); actions.setShowPaiements(false); }} />
      </DrawerPanel>

      {/* Drawer Connexion bancaire */}
      <DrawerPanel open={state.showConnexionBancaire} onClose={() => actions.setShowConnexionBancaire(false)} title="Connexion bancaire">
        <ConnexionBancaire onSave={() => { showToast('Connexion bancaire enregistrée'); actions.setShowConnexionBancaire(false); }} />
      </DrawerPanel>

      {/* Drawer Déclarations fiscales */}
      <DrawerPanel open={state.showDeclarations} onClose={() => actions.setShowDeclarations(false)} title="Déclarations fiscales">
        <DeclarationsFiscales onSave={() => { showToast('Déclarations fiscales enregistrées'); actions.setShowDeclarations(false); }} />
      </DrawerPanel>

      {/* Drawer Planification facture récurrente */}
      <DrawerPanel open={state.showPlanification} onClose={() => actions.setShowPlanification(false)} title="Planification de facture récurrente">
        <PlanificationFacture onSave={(data) => { if (data) showToast('Planification enregistrée'); actions.setShowPlanification(false); }} />
      </DrawerPanel>

      {/* Overlay Config Ventes et achats */}
      {state.showConfigVentesAchats && (
        <ConfigVentesAchats
          onClose={() => actions.setShowConfigVentesAchats(false)}
          onSave={() => { showToast('Configuration ventes et achats enregistrée'); actions.setShowConfigVentesAchats(false); }}
        />
      )}

      {/* Overlay Config Articles et services */}
      {state.showConfigArticles && (
        <ConfigArticlesServices
          onClose={() => actions.setShowConfigArticles(false)}
          onSave={() => { showToast('Configuration articles enregistrée'); actions.setShowConfigArticles(false); }}
        />
      )}

      {/* Overlay Modèles d'e-mail */}
      {state.showModelesEmail && (
        <ModelesEmail
          onClose={() => actions.setShowModelesEmail(false)}
          onSave={() => { showToast('Modèles d\'e-mail enregistrés'); actions.setShowModelesEmail(false); }}
        />
      )}

      {/* Overlay Client */}
      {state.showClientForm && (
        <ClientForm
          onClose={() => actions.setShowClientForm(false)}
          onSave={(data) => {
            if (onSaveTiers) onSaveTiers(data || {}, 'client');
            showToast('Client enregistré');
            actions.setShowClientForm(false);
          }}
          onOpenContact={() => actions.setShowContactDrawer(true)}
        />
      )}

      {/* Overlay Fournisseur */}
      {state.showFournisseurForm && (
        <FournisseurForm
          onClose={() => actions.setShowFournisseurForm(false)}
          onSave={(data) => {
            if (onSaveTiers) onSaveTiers(data || {}, 'fournisseur');
            showToast('Fournisseur enregistré');
            actions.setShowFournisseurForm(false);
          }}
          onOpenContact={() => actions.setShowContactDrawer(true)}
        />
      )}

      {/* Overlay Salarié */}
      {state.showSalarieForm && (
        <SalarieForm
          onClose={() => actions.setShowSalarieForm(false)}
          onSave={(data) => {
            if (onSaveTiers) onSaveTiers(data || {}, 'salarie');
            showToast('Salarié enregistré');
            actions.setShowSalarieForm(false);
          }}
        />
      )}

      {/* Drawer Contact */}
      {state.showContactDrawer && (
        <ContactDrawer
          onClose={() => actions.setShowContactDrawer(false)}
          onSave={() => { showToast('Contact enregistré'); actions.setShowContactDrawer(false); }}
        />
      )}

      {/* Overlay Importation */}
      {state.showImportation && (
        <ImportationPage type={state.showImportation} onClose={() => actions.setShowImportation(null)} />
      )}

      {/* Overlay Écriture */}
      {state.showEcritureForm && (
        <EcritureForm
          onClose={() => actions.setShowEcritureForm(false)}
          onSave={(data) => {
            if (onSaveEcriture) onSaveEcriture(data || {});
            showToast('Écriture enregistrée avec succès');
            actions.setShowEcritureForm(false);
          }}
        />
      )}

      {/* Overlay Importation écritures */}
      {state.showImportationEcritures && (
        <ImportationEcritures onClose={() => actions.setShowImportationEcritures(false)} />
      )}

      {/* Drawer Automatisation bancaire */}
      <DrawerPanel open={state.showAutomatisation} onClose={() => actions.setShowAutomatisation(false)} title="Automatisation bancaire" wide>
        <AutomatisationBancairePage onClose={() => actions.setShowAutomatisation(false)} />
      </DrawerPanel>

      {/* Modal Connexion bancaire */}
      {state.showConnexionBancaireModal && (
        <ConnexionBancaireModal onClose={() => actions.setShowConnexionBancaireModal(false)} />
      )}

      {/* Toast */}
      {state.toast && (
        <Toast message={state.toast.message} type={state.toast.type} onClose={() => actions.setToast(null)} />
      )}
    </>
  );
}

export default ComptaOverlays;
