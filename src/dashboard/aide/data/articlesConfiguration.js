const articlesConfiguration = {
  'changer-langue': {
    titre: 'Comment changer de langue',
    sousTitre: "Configurez la langue utilisée dans Sage HR pour vous-même ou pour un autre employé.",
    collection: 'configuration',
    chemin: ['Configuration de Sage RH', 'Mise en place'],
    contenu: [
      { type: 'paragraphe', texte: "Le paramétrage de l'affichage de la langue se fait de deux façons :" },
      { type: 'liste', items: ["Au niveau des paramètres d'un employé", "Au niveau des paramètres administrateurs"] },
      { type: 'titre', texte: "Comment changer de langue en tant qu'employé" },
      { type: 'liste-numerotee', items: [
        "Cliquez sur votre nom en haut à droite.",
        "Cliquez sur Mon profil, puis sur Employé dans le menu du profil.",
        "Faites défiler vers le bas, puis cliquez sur Paramètres personnels.",
        "Sous le champ Langue, faites dérouler la liste. Alternativement, tapez et recherchez la langue de votre choix.",
        "Sélectionnez la langue, puis cliquez sur Enregistrer.",
      ]},
      { type: 'paragraphe', texte: "Pour retourner à la langue initiale, suivez les mêmes étapes ci-dessus." },
      { type: 'titre', texte: "Comment changer de langue en tant qu'administrateur" },
      { type: 'paragraphe', texte: "L'affectation de la langue pour plusieurs employés ou équipes se fait depuis les paramètres administrateurs." },
      { type: 'liste-numerotee', items: [
        "Connectez-vous en tant qu'administrateur et cliquez sur votre nom en haut à droite.",
        "Cliquez sur Paramètres.",
        "Dans le menu des paramètres, cliquez sur Données sur les employés, puis sur Langues.",
        "Pour attribuer une langue à vos employés, cliquez sur Admissibilité en regard d'une langue, par exemple l'espagnol.",
        "Cochez le ou les employés à affecter à cette langue. Alternativement, recherchez un employé spécifique ou filtrez par Équipe ou Poste.",
        "Cliquez sur Enregistrer.",
      ]},
    ],
    sidebar: ["Comment changer de langue en tant qu'employé", "Comment changer de langue en tant qu'administrateur"],
  },
};

export default articlesConfiguration;
