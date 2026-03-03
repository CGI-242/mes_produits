const articlesGestionEmployes = {
  'fin-contrat': {
    titre: "Mettre fin au contrat d'un employé",
    sousTitre: "Comment traiter le départ d'un employé.",
    collection: 'gestion-employes',
    chemin: ['Gestion des employés', 'Suppression des employés', 'Fin de contrat'],
    contenu: [
      { type: 'paragraphe', texte: "Lorsqu'un employé quitte ou est sur le point de quitter l'entreprise pour quelque raison que ce soit, vous devez enregistrer son départ pour qu'il n'apparaissent plus comme employé actif dans Sage HR." },
      { type: 'remarque', texte: "REMARQUE : Seuls un administrateur peut réaliser les étapes suivantes." },
      { type: 'liste-numerotee', items: [
        "Accédez au profil de l'employé concerné. Par défaut, vous êtes dans l'onglet Employé du menu du profil.",
        "Faites défiler la page vers le bas.",
        "En bas à droite, cliquez sur Mettre fin au contrat.",
        "Saisissez la date à laquelle ils ont quitté l'entreprise. S'ils ne sont pas encore partis, vous pouvez sélectionner une date future.",
        "Sélectionnez un motif.",
        "Au besoin, entrez des commentaires supplémentaires.",
      ]},
      { type: 'paragraphe', texte: "L'employé ne s'affiche plus en tant qu'employé actif. Il s'affiche dans votre rapport d'anciens employés vers lequel vous êtes automatiquement redirigé lorsque vous cliquez sur Mettre fin au contrat. Vous pouvez le réembaucher s'il a été congédié par accident ou s'il revient travailler dans l'entreprise." },
      { type: 'paragraphe', texte: "Si vous êtes sûr de ne plus vouloir conserver l'enregistrement de l'employé, vous pouvez le supprimer." },
      { type: 'remarque', texte: "ATTENTION : Si vous supprimez un employé, vous ne pouvez pas le réembaucher. Vous devrez l'ajouter manuellement à nouveau." },
    ],
    sidebar: [],
  },
};

export default articlesGestionEmployes;
