const articlesAutre = {
  'politique-securite': {
    titre: 'Politique de sécurité',
    sousTitre: "Informations sur la politique de sécurité de Sage HR.",
    collection: 'autre',
    chemin: ['Autre'],
    contenu: [
      { type: 'paragraphe', texte: "La sécurité de vos données est notre priorité. Sage HR met en oeuvre des mesures de sécurité rigoureuses pour protéger les informations de votre entreprise et de vos employés." },
      { type: 'titre', texte: 'Mesures de sécurité' },
      { type: 'liste', items: [
        "Chiffrement des données en transit et au repos",
        "Authentification à deux facteurs (2FA)",
        "Sauvegardes régulières",
        "Centres de données certifiés",
        "Audits de sécurité réguliers",
      ]},
      { type: 'titre', texte: 'Conformité' },
      { type: 'paragraphe', texte: "Sage HR est conforme aux réglementations en matière de protection des données, y compris le RGPD pour les clients européens." },
    ],
    sidebar: ['Mesures de sécurité', 'Conformité'],
  },
  'activation-comptes-sage': {
    titre: 'Activation des comptes Sage',
    sousTitre: "BROUILLON - Comment activer les comptes Sage et pouvoir commencer à utiliser l'authentification à deux facteurs.",
    collection: 'autre',
    chemin: ['Autre'],
    contenu: [
      { type: 'paragraphe', texte: "Les comptes Sage sont des connexions SSO (authentification unique) pour les clients Sage. Ils permettent aux utilisateurs de se connecter à leurs produits Sage avec une seule connexion. Les utilisateurs disposant d'un compte Sage peuvent également activer l'authentification à deux facteurs (2FA) qui offre une meilleure sécurité." },
      { type: 'paragraphe', texte: "Pour pouvoir accéder à cette fonction 2FA, vous devez activer les comptes Sage pour votre entreprise." },
      { type: 'remarque', texte: "L'activation des comptes Sage est irréversible." },
      { type: 'liste-numerotee', items: [
        "Cliquez sur votre nom en haut à droite, puis sur Paramètres.",
        "Dans le menu des paramètres, cliquez sur Sécurité, puis sur Comptes Sage et authentification à deux facteurs.",
        "Sous Comptes Sage, cliquez sur Activer les comptes Sage.",
      ]},
      { type: 'paragraphe', texte: "Tous les utilisateurs recevront un courriel contenant les instructions de création de leur compte Sage." },
      { type: 'paragraphe', texte: "Les comptes Sage sont activés et l'option permettant d'activer l'authentification à deux facteurs s'affiche." },
    ],
    sidebar: [],
  },
};

export default articlesAutre;
