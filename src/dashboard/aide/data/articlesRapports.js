const articlesRapports = {
  'rapports-gestion-conges': {
    titre: 'Rapports de Gestion des congés',
    sousTitre: "Générez des rapports sur les congés et absences de vos employés.",
    collection: 'rapports',
    chemin: ['Rapports', 'Gestion des congés'],
    contenu: [
      { type: 'paragraphe', texte: "Les rapports de gestion des congés vous permettent d'analyser les absences au sein de votre organisation." },
      { type: 'titre', texte: 'Rapports disponibles' },
      { type: 'liste', items: [
        "Soldes de congés par employé",
        "Historique des absences",
        "Taux d'absentéisme par équipe",
        "Congés à venir",
        "Utilisation des jours de congé par type",
      ]},
      { type: 'titre', texte: 'Comment générer un rapport' },
      { type: 'liste-numerotee', items: [
        "Accédez à la section Rapports depuis le menu principal.",
        "Sélectionnez Gestion des congés.",
        "Choisissez le type de rapport souhaité.",
        "Définissez la période et les filtres.",
        "Cliquez sur Générer le rapport.",
        "Exportez le rapport en PDF ou Excel si nécessaire.",
      ]},
    ],
    sidebar: ['Rapports disponibles', 'Comment générer un rapport'],
  },
};

export default articlesRapports;
