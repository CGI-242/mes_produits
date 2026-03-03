const articlesDepenses = {
  'config-groupes-depenses': {
    titre: 'Configuration de groupes de dépenses',
    sousTitre: "Organisez la gestion des dépenses par groupes.",
    collection: 'depenses',
    chemin: ['Dépenses', 'Configuration de dépenses'],
    contenu: [
      { type: 'paragraphe', texte: "Les groupes de dépenses vous permettent de regrouper les employés et d'attribuer des approbateurs spécifiques pour chaque groupe." },
      { type: 'liste-numerotee', items: [
        "Accédez à Paramètres > Dépenses > Général.",
        "Cliquez sur Ajouter un groupe.",
        "Nommez le groupe et ajoutez une description.",
        "Configurez les approbateurs pour ce groupe.",
        "Ajoutez les employés au groupe.",
        "Cliquez sur Enregistrer.",
      ]},
    ],
    sidebar: [],
  },
  'config-categories-depenses': {
    titre: 'Configuration de catégories de dépenses',
    sousTitre: "Créez et gérez les catégories pour classifier les dépenses.",
    collection: 'depenses',
    chemin: ['Dépenses', 'Configuration de dépenses'],
    contenu: [
      { type: 'paragraphe', texte: "Les catégories de dépenses permettent de classifier les demandes de remboursement et de faciliter le suivi budgétaire." },
      { type: 'liste-numerotee', items: [
        "Accédez à Paramètres > Dépenses > Catégories.",
        "Cliquez sur Ajouter une catégorie.",
        "Saisissez le nom de la catégorie (ex: Transport, Hébergement, Repas).",
        "Configurez les limites de montant si nécessaire.",
        "Cliquez sur Enregistrer.",
      ]},
    ],
    sidebar: [],
  },
};

export default articlesDepenses;
