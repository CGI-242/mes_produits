import React, { useState, useEffect, useCallback } from 'react';
import './Compta.css';
import ComptaSidebar from './components/ComptaSidebar';
import ComptaDashboard from './components/ComptaDashboard';
import ComptaListPage from './components/ComptaListPage';
import DeclarationTVAPage from './components/DeclarationTVAPage';
import EtatsPage from './components/EtatsPage';
import ConfigurationPage from './components/ConfigurationPage';
import TiersListPage from './components/TiersListPage';
import SaisieEcrituresPage from './components/SaisieEcrituresPage';
import LettragePage from './components/LettragePage';
import ClotureExercicePage from './components/ClotureExercicePage';
import CloturePeriodiquePage from './components/CloturePeriodiquePage';
import FECPage from './components/FECPage';
import FECProvisoirePage from './components/FECProvisoirePage';
import PrixPage from './components/PrixPage';
import GroupesRemisesPage from './components/GroupesRemisesPage';
import MouvementsBancairesPage from './components/MouvementsBancairesPage';
import BanquesCaissesPage from './components/BanquesCaissesPage';
import ComptaOverlays from './components/ComptaOverlays';
import { LIST_PAGE_CONFIGS } from './comptaData';
import API_BASE from '../utils/api';

const LIST_PAGES = new Set(Object.keys(LIST_PAGE_CONFIGS));

const CREATE_OVERLAY_MAP = {
  devis: 'devis',
  commandes: 'bonCommande',
  'bons-livraison': 'bonLivraison',
  'factures-vente': 'facture',
  'factures-recurrentes': 'facture',
  clients: 'client',
  fournisseurs: 'fournisseur',
  salaries: 'salarie',
  'articles-list': 'article',
  'saisie-ecritures': 'ecriture',
};

function Compta({ cabinetId, userName, companyName }) {
  const [activeMenu, setActiveMenu] = useState('tableau-de-bord');
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  // ============ DONNEES API ============
  const [documents, setDocuments] = useState([]);
  const [tiers, setTiers] = useState({ clients: [], fournisseurs: [], salaries: [] });
  const [ecritures, setEcritures] = useState([]);
  const [banques, setBanques] = useState([]);

  // Tous les états d'overlays/drawers
  const [showPreferences, setShowPreferences] = useState(false);
  const [showFacture, setShowFacture] = useState(false);
  const [showAvoir, setShowAvoir] = useState(false);
  const [showDevis, setShowDevis] = useState(false);
  const [showBonLivraison, setShowBonLivraison] = useState(false);
  const [showBonCommande, setShowBonCommande] = useState(false);
  const [showPaiements, setShowPaiements] = useState(false);
  const [showConnexionBancaire, setShowConnexionBancaire] = useState(false);
  const [showDeclarations, setShowDeclarations] = useState(false);
  const [showPlanification, setShowPlanification] = useState(false);
  const [showConfigVentesAchats, setShowConfigVentesAchats] = useState(false);
  const [showConfigArticles, setShowConfigArticles] = useState(false);
  const [showModelesEmail, setShowModelesEmail] = useState(false);
  const [showClientForm, setShowClientForm] = useState(false);
  const [showFournisseurForm, setShowFournisseurForm] = useState(false);
  const [showSalarieForm, setShowSalarieForm] = useState(false);
  const [showContactDrawer, setShowContactDrawer] = useState(false);
  const [showImportation, setShowImportation] = useState(null);
  const [showEcritureForm, setShowEcritureForm] = useState(false);
  const [showImportationEcritures, setShowImportationEcritures] = useState(false);
  const [showAutomatisation, setShowAutomatisation] = useState(false);
  const [showConnexionBancaireModal, setShowConnexionBancaireModal] = useState(false);
  const [toast, setToast] = useState(null);

  const showToast = (message, type = 'success') => setToast({ message, type });

  // ============ CHARGEMENT DONNEES API ============

  const loadComptaData = useCallback(async () => {
    if (!cabinetId) return;
    try {
      const [docRes, tiersRes, ecrRes, banqRes] = await Promise.all([
        fetch(`${API_BASE}/api/compta/documents?cabinet_id=${cabinetId}`),
        fetch(`${API_BASE}/api/compta/tiers?cabinet_id=${cabinetId}`),
        fetch(`${API_BASE}/api/compta/ecritures?cabinet_id=${cabinetId}`),
        fetch(`${API_BASE}/api/compta/banques?cabinet_id=${cabinetId}`),
      ]);
      const docData = await docRes.json();
      const tiersData = await tiersRes.json();
      const ecrData = await ecrRes.json();
      const banqData = await banqRes.json();

      if (docData.documents) setDocuments(docData.documents);
      if (tiersData.tiers) {
        const grouped = { clients: [], fournisseurs: [], salaries: [] };
        tiersData.tiers.forEach(t => {
          const parsed = { id: t.id, name: t.raison_sociale || '', code: t.code_tiers || '', ...(typeof t.data === 'string' ? JSON.parse(t.data) : t.data || {}) };
          if (t.type === 'client') grouped.clients.push(parsed);
          else if (t.type === 'fournisseur') grouped.fournisseurs.push(parsed);
          else if (t.type === 'salarie') grouped.salaries.push(parsed);
        });
        setTiers(grouped);
      }
      if (ecrData.ecritures) {
        setEcritures(ecrData.ecritures.map(e => ({
          id: e.id, journal: e.journal, date: e.date, libelle: e.libelle,
          ...(typeof e.data === 'string' ? JSON.parse(e.data) : e.data || {}),
        })));
      }
      if (banqData.banques) {
        setBanques(banqData.banques.map(b => ({
          id: b.id, type: b.type, intitule: b.intitule,
          ...(typeof b.data === 'string' ? JSON.parse(b.data) : b.data || {}),
        })));
      }
    } catch (err) {
      console.error('Erreur chargement données compta:', err);
    }
  }, [cabinetId]);

  useEffect(() => {
    loadComptaData();
  }, [loadComptaData]);

  // ============ CALLBACKS CRUD ============

  const handleSaveDocument = useCallback(async (docData, type) => {
    if (!cabinetId) return;
    try {
      const res = await fetch(`${API_BASE}/api/compta/documents`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          cabinet_id: cabinetId,
          type: type || 'facture',
          numero: docData.numero || null,
          data: docData,
        }),
      });
      const result = await res.json();
      if (result.document) {
        setDocuments(prev => [result.document, ...prev]);
      }
    } catch (err) {
      console.error('Erreur création document:', err);
    }
  }, [cabinetId]);

  const handleSaveTiers = useCallback(async (tiersData, type) => {
    if (!cabinetId) return;
    try {
      const res = await fetch(`${API_BASE}/api/compta/tiers`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          cabinet_id: cabinetId,
          type: type,
          code_tiers: tiersData.code || tiersData.codeTiers || null,
          raison_sociale: tiersData.raisonSociale || tiersData.name || tiersData.nom || null,
          data: tiersData,
        }),
      });
      const result = await res.json();
      if (result.tiers) {
        const saved = result.tiers;
        const parsed = { id: saved.id, name: saved.raison_sociale || '', code: saved.code_tiers || '', ...(typeof saved.data === 'string' ? JSON.parse(saved.data) : saved.data || {}) };
        setTiers(prev => ({
          ...prev,
          [type + 's']: [...(prev[type + 's'] || []), parsed],
        }));
      }
    } catch (err) {
      console.error('Erreur création tiers:', err);
    }
  }, [cabinetId]);

  const handleSaveEcriture = useCallback(async (ecrData) => {
    if (!cabinetId) return;
    try {
      const res = await fetch(`${API_BASE}/api/compta/ecritures`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          cabinet_id: cabinetId,
          journal: ecrData.journal || null,
          date: ecrData.date || null,
          libelle: ecrData.libelle || null,
          data: ecrData,
        }),
      });
      const result = await res.json();
      if (result.ecriture) {
        const saved = result.ecriture;
        setEcritures(prev => [{
          id: saved.id, journal: saved.journal, date: saved.date, libelle: saved.libelle,
          ...(typeof saved.data === 'string' ? JSON.parse(saved.data) : saved.data || {}),
        }, ...prev]);
      }
    } catch (err) {
      console.error('Erreur création écriture:', err);
    }
  }, [cabinetId]);

  const handleDeleteEcriture = useCallback(async (id) => {
    try {
      await fetch(`${API_BASE}/api/compta/ecritures/${id}`, { method: 'DELETE' });
      setEcritures(prev => prev.filter(e => e.id !== id));
    } catch (err) {
      console.error('Erreur suppression écriture:', err);
    }
  }, []);

  const handleSaveBanque = useCallback(async (banqueData) => {
    if (!cabinetId) return;
    try {
      const res = await fetch(`${API_BASE}/api/compta/banques`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          cabinet_id: cabinetId,
          type: banqueData.type || 'bancaire',
          intitule: banqueData.intitule || null,
          data: banqueData,
        }),
      });
      const result = await res.json();
      if (result.banque) {
        const saved = result.banque;
        setBanques(prev => [...prev, {
          id: saved.id, type: saved.type, intitule: saved.intitule,
          ...(typeof saved.data === 'string' ? JSON.parse(saved.data) : saved.data || {}),
        }]);
      }
    } catch (err) {
      console.error('Erreur création banque:', err);
    }
  }, [cabinetId]);

  const handleDeleteBanque = useCallback(async (id) => {
    try {
      await fetch(`${API_BASE}/api/compta/banques/${id}`, { method: 'DELETE' });
      setBanques(prev => prev.filter(b => b.id !== id));
    } catch (err) {
      console.error('Erreur suppression banque:', err);
    }
  }, []);

  // Regroupement état + actions pour ComptaOverlays
  const overlayState = {
    showPreferences, showFacture, showAvoir, showDevis, showBonLivraison, showBonCommande,
    showPaiements, showConnexionBancaire, showDeclarations, showPlanification,
    showConfigVentesAchats, showConfigArticles, showModelesEmail,
    showClientForm, showFournisseurForm, showSalarieForm, showContactDrawer,
    showImportation, showEcritureForm, showImportationEcritures,
    showAutomatisation, showConnexionBancaireModal, toast,
  };
  const overlayActions = {
    setShowPreferences, setShowFacture, setShowAvoir, setShowDevis, setShowBonLivraison, setShowBonCommande,
    setShowPaiements, setShowConnexionBancaire, setShowDeclarations, setShowPlanification,
    setShowConfigVentesAchats, setShowConfigArticles, setShowModelesEmail,
    setShowClientForm, setShowFournisseurForm, setShowSalarieForm, setShowContactDrawer,
    setShowImportation, setShowEcritureForm, setShowImportationEcritures,
    setShowAutomatisation, setShowConnexionBancaireModal, setToast, showToast,
  };

  const handleOpenCreate = (pageId) => {
    if (pageId === 'factures-recurrentes') { setShowPlanification(true); return; }
    const t = CREATE_OVERLAY_MAP[pageId];
    if (t === 'facture') setShowFacture(true);
    else if (t === 'devis') setShowDevis(true);
    else if (t === 'bonLivraison') setShowBonLivraison(true);
    else if (t === 'bonCommande') setShowBonCommande(true);
    else if (t === 'ecriture') setShowEcritureForm(true);
  };

  const handleConfigAction = (itemId) => {
    if (itemId === 'preferences-documents') setShowPreferences(true);
    else if (itemId === 'ventes-et-achats') setShowConfigVentesAchats(true);
    else if (itemId === 'articles-et-services') setShowConfigArticles(true);
    else if (itemId === 'modeles-email') setShowModelesEmail(true);
  };

  const renderContent = () => {
    if (activeMenu === 'tableau-de-bord') {
      return (
        <ComptaDashboard
          userName={userName} companyName={companyName}
          onOpenPreferences={() => setShowPreferences(true)}
          onOpenFacture={() => setShowFacture(true)}
          onOpenAvoir={() => setShowAvoir(true)}
          onOpenDevis={() => setShowDevis(true)}
          onOpenBonLivraison={() => setShowBonLivraison(true)}
          onOpenBonCommande={() => setShowBonCommande(true)}
          onOpenPaiements={() => setShowPaiements(true)}
          onOpenConnexionBancaire={() => setShowConnexionBancaire(true)}
          onOpenDeclarations={() => setShowDeclarations(true)}
        />
      );
    }
    if (activeMenu === 'declaration-tva') return <DeclarationTVAPage />;
    if (activeMenu === 'etats') return <EtatsPage />;
    if (activeMenu === 'configuration') {
      return (
        <ConfigurationPage onOpenOverlay={(id) => {
          if (id === 'config-pref-documents') setShowPreferences(true);
          else if (id === 'config-ventes-achats') setShowConfigVentesAchats(true);
          else if (id === 'config-articles-services') setShowConfigArticles(true);
          else if (id === 'config-modeles-email') setShowModelesEmail(true);
        }} />
      );
    }

    // Pages Tiers
    if (activeMenu === 'clients' || activeMenu === 'fournisseurs' || activeMenu === 'salaries') {
      const tiersItems = tiers[activeMenu] || [];
      return (
        <TiersListPage
          pageId={activeMenu}
          items={tiersItems}
          onAdd={() => {
            if (activeMenu === 'clients') setShowClientForm(true);
            else if (activeMenu === 'fournisseurs') setShowFournisseurForm(true);
            else if (activeMenu === 'salaries') setShowSalarieForm(true);
          }}
          onAction={(actionId) => { if (actionId === 'import-tiers') setShowImportation('tiers'); }}
        />
      );
    }

    // Pages Comptabilité
    if (activeMenu === 'saisie-ecritures') {
      return (
        <SaisieEcrituresPage
          ecritures={ecritures}
          onDeleteEcriture={handleDeleteEcriture}
          onOpenCreate={() => setShowEcritureForm(true)}
          onOpenImport={() => setShowImportationEcritures(true)}
          onOpenConfig={(id) => { if (id === 'import-comptes') setShowImportation('comptes'); }}
        />
      );
    }
    if (activeMenu === 'lettrage-tiers') return <LettragePage type="tiers" />;
    if (activeMenu === 'lettrage-comptes-generaux') return <LettragePage type="comptes-generaux" />;
    if (activeMenu === 'cloture-exercice') return <ClotureExercicePage />;
    if (activeMenu === 'cloture-periodique') return <CloturePeriodiquePage />;
    if (activeMenu === 'fec') return <FECPage />;
    if (activeMenu === 'fec-provisoire') return <FECProvisoirePage />;

    // Pages Articles
    if (activeMenu === 'prix') return <PrixPage />;
    if (activeMenu === 'groupes-remises') return <GroupesRemisesPage />;

    // Pages Banques / Caisses
    if (activeMenu === 'mouvements-bancaires') {
      return <MouvementsBancairesPage onOpenAutomatisation={() => setShowAutomatisation(true)} />;
    }
    if (activeMenu === 'banques-caisses-list') {
      return (
        <BanquesCaissesPage
          banques={banques}
          onSaveBanque={handleSaveBanque}
          onDeleteBanque={handleDeleteBanque}
          onOpenConnexionBancaire={() => setShowConnexionBancaireModal(true)}
        />
      );
    }

    // Pages génériques (ComptaListPage)
    if (LIST_PAGES.has(activeMenu)) {
      return (
        <ComptaListPage
          pageId={activeMenu}
          onOpenCreate={() => handleOpenCreate(activeMenu)}
          onOpenConfig={handleConfigAction}
          onOpenPreferences={() => setShowPreferences(true)}
          onOpenPlanification={activeMenu === 'factures-recurrentes' ? () => setShowPlanification(true) : undefined}
        />
      );
    }
    return null;
  };

  return (
    <div className="compta-layout">
      <ComptaSidebar
        activeMenu={activeMenu}
        onMenuChange={setActiveMenu}
        collapsed={sidebarCollapsed}
        onToggleCollapse={() => setSidebarCollapsed(!sidebarCollapsed)}
      />
      <div className="compta-content">
        {renderContent()}
      </div>
      <ComptaOverlays
        state={overlayState}
        actions={overlayActions}
        companyName={companyName}
        onSaveDocument={handleSaveDocument}
        onSaveTiers={handleSaveTiers}
        onSaveEcriture={handleSaveEcriture}
        onSaveBanque={handleSaveBanque}
      />
    </div>
  );
}

export default Compta;
