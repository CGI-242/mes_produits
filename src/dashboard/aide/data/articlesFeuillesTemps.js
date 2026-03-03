const articlesFeuillesTemps = {
  'feuilles-temps-notions': {
    titre: 'Feuilles de temps \u2013 notions de base',
    sousTitre: "Comprendre le fonctionnement du module de feuilles de temps.",
    collection: 'feuilles-temps',
    chemin: ['Feuilles de temps'],
    contenu: [
      { type: 'paragraphe', texte: "Le module Feuilles de temps de Sage HR permet aux employés de saisir leur temps de travail et aux responsables de le valider." },
      { type: 'titre', texte: 'Fonctionnalités principales' },
      { type: 'liste', items: [
        "Saisie du temps par projet ou par tâche",
        "Validation par le responsable",
        "Export pour la paie",
        "Rapports détaillés",
        "Gestion des heures supplémentaires",
      ]},
    ],
    sidebar: ['Fonctionnalités principales'],
  },
  'feuilles-temps-video': {
    titre: 'Présentation du module Feuilles de temps (vidéo en anglais)',
    sousTitre: "Découvrez le module Feuilles de temps en vidéo.",
    collection: 'feuilles-temps',
    chemin: ['Feuilles de temps'],
    contenu: [
      { type: 'paragraphe', texte: "Cette vidéo de présentation vous guide à travers les principales fonctionnalités du module Feuilles de temps de Sage HR." },
      { type: 'remarque', texte: "Cette vidéo est disponible uniquement en anglais." },
      { type: 'paragraphe', texte: "La vidéo couvre les sujets suivants :" },
      { type: 'liste', items: [
        "Comment saisir son temps de travail",
        "Comment soumettre une feuille de temps",
        "Comment approuver les feuilles de temps en tant que responsable",
        "Comment générer des rapports",
      ]},
    ],
    sidebar: [],
  },
  'config-module-feuilles-temps': {
    titre: 'Configuration du module Feuilles de temps',
    sousTitre: "Paramétrez le module Feuilles de temps pour votre organisation.",
    collection: 'feuilles-temps',
    chemin: ['Feuilles de temps', 'Configuration du module Feuilles de temps'],
    contenu: [
      { type: 'paragraphe', texte: "Configurez le module Feuilles de temps pour qu'il corresponde aux besoins de votre organisation." },
      { type: 'liste-numerotee', items: [
        "Cliquez sur votre nom en haut à droite, puis sur Paramètres.",
        "Dans le menu des paramètres, cliquez sur Feuilles de temps.",
        "Configurez les options générales (période de saisie, format, etc.).",
        "Définissez les règles d'approbation.",
        "Cliquez sur Enregistrer.",
      ]},
    ],
    sidebar: [],
  },
  'parametres-generaux-feuilles': {
    titre: 'Paramètres généraux du module Feuilles de temps',
    sousTitre: "Les options de configuration générale du module.",
    collection: 'feuilles-temps',
    chemin: ['Feuilles de temps', 'Configuration du module Feuilles de temps'],
    contenu: [
      { type: 'paragraphe', texte: "Les paramètres généraux vous permettent de définir les règles de base pour la saisie du temps dans votre organisation." },
      { type: 'liste', items: [
        "Période de saisie (hebdomadaire ou mensuelle)",
        "Jour de début de la semaine",
        "Nombre d'heures par jour par défaut",
        "Arrondi du temps",
        "Rappels automatiques",
      ]},
    ],
    sidebar: [],
  },
  'config-groupes-feuilles': {
    titre: 'Configurer des groupes de feuilles de temps',
    sousTitre: "Organisez vos employés en groupes pour la gestion des feuilles de temps.",
    collection: 'feuilles-temps',
    chemin: ['Feuilles de temps'],
    contenu: [
      { type: 'paragraphe', texte: "Les groupes de feuilles de temps vous permettent de regrouper les employés ayant des règles similaires de saisie du temps." },
      { type: 'liste-numerotee', items: [
        "Accédez à Paramètres > Feuilles de temps > Groupes.",
        "Cliquez sur Ajouter un groupe.",
        "Nommez le groupe et configurez ses règles.",
        "Ajoutez les employés au groupe.",
        "Cliquez sur Enregistrer.",
      ]},
    ],
    sidebar: [],
  },
  'config-heures-supplementaires': {
    titre: 'Configuration des heures supplémentaires',
    sousTitre: "Paramétrez la gestion des heures supplémentaires.",
    collection: 'feuilles-temps',
    chemin: ['Feuilles de temps'],
    contenu: [
      { type: 'paragraphe', texte: "Configurez les règles de calcul et d'approbation des heures supplémentaires pour votre organisation." },
      { type: 'liste-numerotee', items: [
        "Accédez à Paramètres > Feuilles de temps > Heures supplémentaires.",
        "Activez la gestion des heures supplémentaires.",
        "Définissez le seuil d'heures quotidien ou hebdomadaire.",
        "Configurez les taux de majoration.",
        "Cliquez sur Enregistrer.",
      ]},
    ],
    sidebar: [],
  },
  'feuilles-temps-approbation': {
    titre: 'Approbation des feuilles de temps',
    sousTitre: "Comment approuver les feuilles de temps des employés.",
    collection: 'feuilles-temps',
    chemin: ['Feuilles de temps'],
    contenu: [
      { type: 'paragraphe', texte: "Les responsables peuvent approuver ou rejeter les feuilles de temps soumises par les employés." },
      { type: 'liste-numerotee', items: [
        "Accédez à la section Feuilles de temps depuis le menu principal.",
        "Consultez les feuilles de temps en attente d'approbation.",
        "Vérifiez les heures saisies.",
        "Cliquez sur Approuver ou Rejeter pour chaque feuille.",
      ]},
    ],
    sidebar: [],
  },
  'feuilles-temps-projet': {
    titre: "Feuilles de temps d'un projet",
    sousTitre: "Gérez le suivi du temps par projet.",
    collection: 'feuilles-temps',
    chemin: ['Feuilles de temps', "Feuilles de temps d'un projet"],
    contenu: [
      { type: 'paragraphe', texte: "Le suivi du temps par projet vous permet de mesurer le temps consacré à chaque projet et de générer des rapports détaillés." },
      { type: 'liste-numerotee', items: [
        "Créez un projet dans Paramètres > Feuilles de temps > Projets.",
        "Attribuez les employés au projet.",
        "Les employés peuvent saisir leur temps en sélectionnant le projet concerné.",
        "Consultez les rapports par projet pour suivre l'avancement.",
      ]},
    ],
    sidebar: [],
  },
};

export default articlesFeuillesTemps;
