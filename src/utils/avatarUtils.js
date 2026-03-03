const COULEURS_AVATAR = ['#d4b8e0', '#f0c4c8', '#a8c5da', '#b8d8d0', '#f0d8a8', '#a8d8b8', '#d0a8c0', '#b0c8e0'];

function getCouleurAvatar(nom) {
  let somme = 0;
  for (let i = 0; i < (nom || '').length; i++) somme += nom.charCodeAt(i);
  return COULEURS_AVATAR[somme % COULEURS_AVATAR.length];
}

function getInitiales(prenom, nom) {
  return `${(prenom || '').charAt(0)}${(nom || '').charAt(0)}`.toUpperCase();
}

export { COULEURS_AVATAR, getCouleurAvatar, getInitiales };
