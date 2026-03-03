function formaterDate(dateStr) {
  if (!dateStr) return '';
  const d = new Date(dateStr);
  const jj = String(d.getDate()).padStart(2, '0');
  const mm = String(d.getMonth() + 1).padStart(2, '0');
  const aaaa = d.getFullYear();
  return `${jj}/${mm}/${aaaa}`;
}

function calculerDuree(dateStr) {
  if (!dateStr) return '';
  const debut = new Date(dateStr);
  const maintenant = new Date();
  const diffMs = maintenant - debut;
  const jours = Math.floor(diffMs / (1000 * 60 * 60 * 24));
  const mois = Math.floor(jours / 30);
  const joursRestants = jours % 30;
  if (mois > 0) return `${mois} mois ${joursRestants} jours`;
  return `${jours} jours`;
}

export { formaterDate, calculerDuree };
