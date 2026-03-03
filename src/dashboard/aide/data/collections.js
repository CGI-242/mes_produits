const COLLECTIONS = [
  {
    id: 'bienvenue',
    titre: 'Bienvenue',
    auteurs: 1,
    articles: 1,
    sections: [
      {
        titre: null,
        articles: [
          { id: 'assistance-sage-rh', titre: 'Assistance Sage RH' },
        ],
      },
    ],
  },
  {
    id: 'configuration',
    titre: 'Configuration de Sage RH',
    auteurs: 1,
    articles: 2,
    sections: [
      {
        titre: 'Configuration sans intégration',
        articles: [
          { id: 'configuration-initiale', titre: 'Configuration initiale de Sage HR' },
        ],
      },
      {
        titre: 'Mise en place',
        articles: [
          { id: 'changer-langue', titre: 'Comment changer de langue' },
        ],
      },
    ],
  },
  {
    id: 'authentification-2fa',
    titre: 'Authentification à deux facteurs',
    auteurs: 1,
    articles: 1,
    sections: [
      {
        titre: 'Utilisateurs Admin',
        articles: [
          { id: 'activation-2fa', titre: "Activation de l'authentification à deux facteurs" },
        ],
      },
    ],
  },
  {
    id: 'application-mobile',
    titre: "L'application mobile (Canada)",
    auteurs: 1,
    articles: 3,
    sections: [
      {
        titre: null,
        articles: [
          { id: 'app-mobile-intro', titre: "Présentation de l'application mobile" },
          { id: 'app-mobile-config', titre: "Configuration de l'application mobile" },
          { id: 'app-mobile-faq', titre: 'Questions fréquentes' },
        ],
      },
    ],
  },
  {
    id: 'gestion-employes',
    titre: 'Gestion des employés',
    auteurs: 1,
    articles: 3,
    sections: [
      {
        titre: 'Ajout des employés',
        articles: [
          { id: 'ajouter-employe', titre: 'Ajouter un employé - Sage HR autonome' },
          { id: 'modele-importation', titre: "Modèle d'importation des employés" },
        ],
      },
      {
        titre: 'Suppression des employés',
        sousCollection: 'fin-contrat',
        articles: [
          { id: 'fin-contrat', titre: "Mettre fin au contrat d'un employé" },
        ],
      },
    ],
  },
  {
    id: 'autorisations',
    titre: 'Autorisations',
    auteurs: 2,
    articles: 21,
    sections: [
      {
        titre: 'Rôles et Autorisations',
        articles: [
          { id: 'roles-autorisations', titre: 'Rôles et autorisations' },
          { id: 'configurer-droits-acces', titre: "Configurer les droits d'accès pour chaque rôle" },
          { id: 'gerer-roles-niveaux', titre: "Gérer les rôles et niveaux d'accès des utilisateurs" },
          { id: 'verifier-autorisations-employes', titre: 'Vérifier les autorisations des employés' },
        ],
      },
      {
        titre: 'Général',
        articles: [
          { id: 'config-niveaux-acces', titre: "Configuration des niveaux d'accès et autorisations des utilisateurs" },
          { id: 'controler-autorisations-globales', titre: 'Contrôler les autorisations globales' },
          { id: 'desactiver-acces-utilisateur', titre: "Désactiver l'accès d'un utilisateur" },
        ],
      },
      {
        titre: 'Autorisations des administrateurs',
        articles: [
          { id: 'controler-autorisations-admin', titre: "Contrôler les autorisations d'administrateur" },
          { id: 'donner-acces-admin', titre: 'Donner un accès administrateur à un employé' },
        ],
      },
      {
        titre: 'Autorisations des employés',
        articles: [
          { id: 'controler-autorisations-employes', titre: 'Contrôler les autorisations des employés' },
          { id: 'bloquer-acces-info-employes', titre: "Bloquer l'accès aux informations des employés" },
        ],
      },
      {
        titre: "Autorisations des chefs d'équipe",
        articles: [
          { id: 'ajouter-responsable-equipe', titre: "Ajouter un responsable d'équipe" },
          { id: 'ajouter-responsable-direct', titre: 'Ajouter un responsable direct' },
          { id: 'difference-responsable', titre: "Différence entre le responsable direct et le responsable d'équipe" },
          { id: 'activer-role-admin-annonces', titre: "Activer le rôle d'administrateur des annonces" },
          { id: 'autorisations-responsables-directs', titre: 'Contrôler les autorisations des responsables directs' },
          { id: 'autorisations-responsables-equipe', titre: "Contrôler les autorisations des responsables d'équipe" },
          { id: 'acces-telechargement-documents', titre: "Contrôler l'accès des employés au téléchargement de documents" },
        ],
      },
      {
        titre: 'Feuilles de temps',
        articles: [
          { id: 'autorisations-feuilles-temps', titre: 'Configurer les autorisations des feuilles de temps' },
          { id: 'autorisations-comptables', titre: 'Contrôler les autorisations des comptables' },
        ],
      },
      {
        titre: 'Dépenses',
        articles: [
          { id: 'config-approbateurs-depenses', titre: "Configuration d'approbateurs de dépenses" },
        ],
      },
    ],
  },
  {
    id: 'rh-standard',
    titre: 'RH Standard',
    auteurs: 3,
    articles: 60,
    sections: [
      {
        titre: null,
        articles: [
          { id: 'rh-standard-intro', titre: 'Introduction à RH Standard' },
        ],
      },
    ],
  },
  {
    id: 'gestion-conges',
    titre: 'Gestion de congés',
    auteurs: 1,
    articles: 8,
    sections: [
      {
        titre: null,
        articles: [
          { id: 'conges-notions-base', titre: 'Gestion des congés - notions de base' },
          { id: 'conges-types', titre: 'Types de congés' },
          { id: 'conges-solde', titre: 'Solde de congés' },
          { id: 'config-approbateurs-conges', titre: 'Configuration des approbateurs de congés' },
        ],
      },
      {
        titre: 'Calendrier',
        articles: [
          { id: 'config-calendrier', titre: 'Configuration du calendrier' },
          { id: 'calendrier-jours-feries', titre: 'Jours fériés et calendrier' },
          { id: 'calendrier-synchronisation', titre: 'Synchronisation du calendrier' },
          { id: 'calendrier-affichage', titre: 'Affichage du calendrier' },
        ],
      },
    ],
  },
  {
    id: 'feuilles-temps',
    titre: 'Feuilles de temps',
    auteurs: 1,
    articles: 8,
    sections: [
      {
        titre: null,
        articles: [
          { id: 'feuilles-temps-notions', titre: 'Feuilles de temps \u2013 notions de base' },
          { id: 'feuilles-temps-video', titre: 'Présentation du module Feuilles de temps (vidéo en anglais)' },
        ],
      },
      {
        titre: 'Configuration du module Feuilles de temps',
        articles: [
          { id: 'config-module-feuilles-temps', titre: 'Configuration du module Feuilles de temps' },
          { id: 'parametres-generaux-feuilles', titre: 'Paramètres généraux du module Feuilles de temps' },
        ],
      },
      {
        titre: null,
        articles: [
          { id: 'config-groupes-feuilles', titre: 'Configurer des groupes de feuilles de temps' },
          { id: 'config-heures-supplementaires', titre: 'Configuration des heures supplémentaires' },
          { id: 'feuilles-temps-approbation', titre: 'Approbation des feuilles de temps' },
        ],
      },
      {
        titre: "Feuilles de temps d'un projet",
        articles: [
          { id: 'feuilles-temps-projet', titre: "Feuilles de temps d'un projet" },
        ],
      },
    ],
  },
  {
    id: 'depenses',
    titre: 'Dépenses',
    auteurs: 1,
    articles: 2,
    sections: [
      {
        titre: 'Configuration de dépenses',
        articles: [
          { id: 'config-groupes-depenses', titre: 'Configuration de groupes de dépenses' },
          { id: 'config-categories-depenses', titre: 'Configuration de catégories de dépenses' },
        ],
      },
    ],
  },
  {
    id: 'rapports',
    titre: 'Rapports',
    auteurs: 1,
    articles: 1,
    sections: [
      {
        titre: 'Gestion des congés',
        articles: [
          { id: 'rapports-gestion-conges', titre: 'Rapports de Gestion des congés' },
        ],
      },
    ],
  },
  {
    id: 'autre',
    titre: 'Autre',
    auteurs: 2,
    articles: 2,
    sections: [
      {
        titre: null,
        articles: [
          { id: 'politique-securite', titre: 'Politique de sécurité' },
          { id: 'activation-comptes-sage', titre: 'Activation des comptes Sage' },
        ],
      },
    ],
  },
];

export default COLLECTIONS;
