const articlesConges = {
  'conges-notions-base': {
    titre: 'Gestion des congés - notions de base',
    sousTitre: "Comprendre le fonctionnement du module de gestion des congés.",
    collection: 'gestion-conges',
    chemin: ['Gestion de congés'],
    contenu: [
      { type: 'paragraphe', texte: "Le module de gestion des congés de Sage HR vous permet de gérer les absences de vos employés de manière efficace et automatisée." },
      { type: 'titre', texte: 'Fonctionnalités principales' },
      { type: 'liste', items: [
        "Demandes de congés en ligne",
        "Approbation automatique ou manuelle",
        "Calendrier des absences",
        "Soldes de congés en temps réel",
        "Rapports sur les absences",
      ]},
      { type: 'titre', texte: 'Types de congés' },
      { type: 'paragraphe', texte: "Sage HR prend en charge plusieurs types de congés : congés payés, congés maladie, congés sans solde, jours de formation, et plus encore. Chaque type peut être configuré avec ses propres règles d'accumulation et d'approbation." },
    ],
    sidebar: ['Fonctionnalités principales', 'Types de congés'],
  },
  'conges-types': {
    titre: 'Types de congés',
    sousTitre: "Configurer les différents types de congés disponibles.",
    collection: 'gestion-conges',
    chemin: ['Gestion de congés'],
    contenu: [
      { type: 'paragraphe', texte: "Vous pouvez créer et personnaliser les types de congés pour correspondre aux politiques de votre entreprise." },
      { type: 'liste-numerotee', items: [
        "Accédez à Paramètres > Congés > Types de congés.",
        "Cliquez sur Ajouter un type de congé.",
        "Saisissez le nom et la description du type de congé.",
        "Configurez les règles (accumulation, report, etc.).",
        "Cliquez sur Enregistrer.",
      ]},
    ],
    sidebar: [],
  },
  'conges-solde': {
    titre: 'Solde de congés',
    sousTitre: "Comprendre et gérer les soldes de congés des employés.",
    collection: 'gestion-conges',
    chemin: ['Gestion de congés'],
    contenu: [
      { type: 'paragraphe', texte: "Le solde de congés indique le nombre de jours restants pour chaque type de congé. Il est mis à jour automatiquement en fonction des règles configurées." },
      { type: 'liste-numerotee', items: [
        "Accédez au profil de l'employé.",
        "Cliquez sur l'onglet Congés.",
        "Consultez les soldes pour chaque type de congé.",
        "Pour ajuster manuellement un solde, cliquez sur Modifier le solde.",
      ]},
    ],
    sidebar: [],
  },
  'config-approbateurs-conges': {
    titre: 'Configuration des approbateurs de congés',
    sousTitre: "Définissez qui approuve les demandes de congés dans votre organisation.",
    collection: 'gestion-conges',
    chemin: ['Gestion de congés'],
    contenu: [
      { type: 'paragraphe', texte: "La configuration des approbateurs détermine qui recevra et traitera les demandes de congés des employés." },
      { type: 'liste-numerotee', items: [
        "Accédez à Paramètres > Congés > Approbation.",
        "Sélectionnez la méthode d'approbation (responsable direct, responsable d'équipe, ou spécifique).",
        "Si nécessaire, configurez les approbateurs par groupe ou par équipe.",
        "Cliquez sur Enregistrer.",
      ]},
    ],
    sidebar: [],
  },
  'config-calendrier': {
    titre: 'Configuration du calendrier',
    sousTitre: "Paramétrez le calendrier des congés et absences.",
    collection: 'gestion-conges',
    chemin: ['Gestion de congés', 'Calendrier'],
    contenu: [
      { type: 'paragraphe', texte: "Le calendrier des congés offre une vue d'ensemble des absences planifiées pour toute l'organisation." },
      { type: 'liste-numerotee', items: [
        "Accédez à Paramètres > Congés > Calendrier.",
        "Configurez les options d'affichage (vue mensuelle, hebdomadaire, etc.).",
        "Définissez les jours fériés pour votre entreprise.",
        "Cliquez sur Enregistrer.",
      ]},
    ],
    sidebar: [],
  },
  'calendrier-jours-feries': {
    titre: 'Jours fériés et calendrier',
    sousTitre: "Gérer les jours fériés dans le calendrier de l'entreprise.",
    collection: 'gestion-conges',
    chemin: ['Gestion de congés', 'Calendrier'],
    contenu: [
      { type: 'paragraphe', texte: "Ajoutez les jours fériés de votre pays ou région pour qu'ils soient automatiquement pris en compte dans le calcul des congés." },
      { type: 'liste-numerotee', items: [
        "Accédez à Paramètres > Congés > Jours fériés.",
        "Cliquez sur Ajouter un jour férié.",
        "Saisissez la date et le nom du jour férié.",
        "Cliquez sur Enregistrer.",
      ]},
    ],
    sidebar: [],
  },
  'calendrier-synchronisation': {
    titre: 'Synchronisation du calendrier',
    sousTitre: "Synchronisez le calendrier Sage HR avec vos outils externes.",
    collection: 'gestion-conges',
    chemin: ['Gestion de congés', 'Calendrier'],
    contenu: [
      { type: 'paragraphe', texte: "Vous pouvez synchroniser le calendrier des congés avec Google Calendar, Outlook ou d'autres outils de calendrier." },
      { type: 'liste-numerotee', items: [
        "Accédez à votre profil > Paramètres personnels.",
        "Dans la section Calendrier, cliquez sur Synchroniser.",
        "Copiez le lien d'abonnement au calendrier.",
        "Ajoutez ce lien dans votre application de calendrier préférée.",
      ]},
    ],
    sidebar: [],
  },
  'calendrier-affichage': {
    titre: 'Affichage du calendrier',
    sousTitre: "Personnalisez l'affichage du calendrier des congés.",
    collection: 'gestion-conges',
    chemin: ['Gestion de congés', 'Calendrier'],
    contenu: [
      { type: 'paragraphe', texte: "Personnalisez la façon dont le calendrier affiche les absences pour votre organisation." },
      { type: 'liste-numerotee', items: [
        "Accédez au calendrier depuis le menu principal.",
        "Utilisez les filtres pour afficher par équipe, département ou type de congé.",
        "Changez la vue (jour, semaine, mois) selon vos besoins.",
      ]},
    ],
    sidebar: [],
  },
};

export default articlesConges;
