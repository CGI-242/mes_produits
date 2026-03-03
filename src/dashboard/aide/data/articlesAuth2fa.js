const articlesAuth2fa = {
  'activation-2fa': {
    titre: "Activation de l'authentification à deux facteurs",
    sousTitre: "Comment activer l'authentification à deux facteurs (2FA) pour votre entreprise.",
    collection: 'authentification-2fa',
    chemin: ['Authentification à deux facteurs', 'Utilisateurs Admin'],
    contenu: [
      { type: 'paragraphe', texte: "Si les comptes Sage sont activés pour votre entreprise, vous pouvez configurer l'authentification à deux facteurs (2FA) pour améliorer votre sécurité." },
      { type: 'paragraphe', texte: "Une fois activée, l'authentification forte requière la saisie d'un code d'accès unique et temporaire en plus du mot de passe lors de la connexion. Cette authentification s'applique également à tous les autres produits Sage que vous et vos employés utilisez." },
      { type: 'liste-numerotee', items: [
        "Cliquez sur votre nom en haut à droite, puis sur Paramètres.",
        "Dans le menu des paramètres, cliquez sur Sécurité, puis sur Comptes Sage et authentification à deux facteurs.",
        "Cliquez sur l'option Activer l'authentification à deux facteurs.",
        "Sélectionnez l'option Tout le monde ou Employés spécifiques.",
        "Cliquez sur Enregistrer.",
      ]},
      { type: 'paragraphe', texte: "Une fois l'option activée, chaque employé sera invité à configurer l'authentification forte avec leur propre accès." },
      { type: 'titre', texte: "Comment me connecter si je n'ai pas accès à mon appareil ?" },
      { type: 'paragraphe', texte: "Si vous n'avez pas votre appareil à portée de main, ne vous inquiétez pas. Vous pouvez vous connecter à votre compte Sage en utilisant votre code de récupération. Ce code vous a été communiqué lors de la configuration initiale de l'authentification à deux facteurs." },
      { type: 'titre', texte: "Que faire si je ne reçois pas de SMS d'authentification à deux facteurs ?" },
      { type: 'liste-numerotee', items: [
        "Accordez-nous jusqu'à 10 minutes pour vous envoyer le code.",
        "Vérifiez le signal de votre téléphone pour vous assurer que vous pouvez recevoir des SMS.",
        "Cliquez sur Renvoyer le code pour envoyer un autre SMS.",
        "Connectez-vous avec votre code de récupération au lieu de recevoir un SMS.",
      ]},
      { type: 'paragraphe', texte: "Si le problème persiste, contactez le soutien technique de Sage." },
      { type: 'titre', texte: "Comment réinitialiser mon authentification à deux facteurs ?" },
      { type: 'titre', texte: "Supprimez l'authentification à deux facteurs de votre compte Sage" },
      { type: 'liste-numerotee', items: [
        "Accédez à Gestion de compte et connectez-vous avec votre adresse courriel et votre mot de passe.",
        "Saisissez le code sur votre application d'authentification ou le code qui vous a été envoyé.",
        "Cliquez sur Authentification à deux facteurs.",
        "Cliquez pour supprimer l'appareil voulu.",
        "Un code est envoyé à cet appareil. Saisissez-le à l'écran, puis cliquez sur Continuer pour terminer le processus.",
        "Un message de confirmation indique que l'appareil a été supprimé.",
      ]},
      { type: 'titre', texte: "Reconfigurez l'authentification à deux facteurs" },
      { type: 'liste-numerotee', items: [
        "Connectez-vous avec votre adresse courriel et votre mot de passe.",
        "Cliquez sur Authentification à deux facteurs, puis sur Envoyer un courriel.",
        "Vous recevrez un courriel pour vous inscrire à l'authentification à deux facteurs. Utilisez le lien du courriel pour configurer l'authentification à deux facteurs sur votre compte.",
        "Choisissez l'une des trois méthodes d'authentification.",
      ]},
    ],
    sidebar: [
      "Comment me connecter si je n'ai pas accès à mon appareil ?",
      "Que faire si je ne reçois pas de SMS d'authentification à deux facteurs ?",
      "Comment réinitialiser mon authentification à deux facteurs ?",
      "Supprimez l'authentification à deux facteurs de votre compte Sage",
      "Reconfigurez l'authentification à deux facteurs",
    ],
  },
};

export default articlesAuth2fa;
