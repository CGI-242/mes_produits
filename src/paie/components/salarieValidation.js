/**
 * Validation par etape du wizard salarie.
 * Retourne :
 *   'done'    = vert   (tous les champs renseignés)
 *   'warning' = orange (non renseigné mais non obligatoire)
 *   'error'   = rouge  (champ obligatoire DSN manquant)
 */
export function getStepStatus(stepId, formData) {
  switch (stepId) {
    case 'identite': {
      const d = formData.identite;
      // Champs obligatoires DSN (S21.G00.30)
      const dsnRequired = [d.nom, d.prenom, d.date_naissance, d.num_ss, d.commune_naissance];
      const filledDsn = dsnRequired.filter(Boolean).length;
      if (filledDsn === dsnRequired.length) return 'done';
      // Au moins un champ DSN manquant → rouge
      return 'error';
    }
    case 'adresse': {
      const d = formData.adresse;
      // Pas de champ obligatoire DSN pour l'adresse
      const fields = [d.numero_voie, d.code_postal, d.ville];
      const filled = fields.filter(Boolean).length;
      if (filled === fields.length) return 'done';
      if (filled > 0 || d.email_pro || d.email_perso || d.telephone1) return 'warning';
      return 'warning';
    }
    case 'banque': {
      const d = formData.banque;
      // Pas de champ obligatoire DSN
      const filled = [d.code_bic, d.nom_banque, d.titulaire, d.iban].filter(Boolean).length;
      if (filled >= 2) return 'done';
      if (filled > 0) return 'warning';
      return 'warning';
    }
    case 'contrat': {
      const d = formData.contrat;
      // Champs obligatoires DSN (S21.G00.40)
      const dsnRequired = [d.date_embauche, d.type_contrat];
      const filledDsn = dsnRequired.filter(Boolean).length;
      if (filledDsn === dsnRequired.length) return 'done';
      // Au moins un champ DSN manquant → rouge
      return 'error';
    }
    case 'anciennetes': {
      const d = formData.anciennetes;
      // Pas de champ obligatoire DSN
      if (d.date_anciennete) return 'done';
      const lignesRemplies = Object.values(d.lignes || {}).filter(Boolean).length;
      if (lignesRemplies > 0) return 'warning';
      return 'warning';
    }
    case 'emploi': {
      const d = formData.emploi;
      // Établissement et convention collective sont obligatoires DSN
      const dsnRequired = [d.etablissement, d.convention_collective];
      const filledDsn = dsnRequired.filter(Boolean).length;
      const otherFields = [d.profil, d.categorie, d.taux_at];
      const filledOther = otherFields.filter(v => v && v !== '0,0000').length;
      if (filledDsn === dsnRequired.length && filledOther === otherFields.length) return 'done';
      if (filledDsn < dsnRequired.length) return 'error';
      return 'warning';
    }
    case 'formations': {
      const d = formData.formations;
      // Pas de champ obligatoire DSN
      if (d.diplome) return 'done';
      return 'warning';
    }
    case 'classification': {
      const d = formData.classification;
      // Pas de champ obligatoire DSN
      const filled = [d.emploi_conventionnel, d.categorie_conventionnelle, d.niveau, d.coefficient, d.indice].filter(Boolean).length;
      if (filled >= 3) return 'done';
      if (filled > 0) return 'warning';
      return 'warning';
    }
    case 'salaire_horaires': {
      const d = formData.salaire_horaires;
      // Pas de champ obligatoire DSN strict
      if (d.horaire_mensuel && d.type_salaire) return 'done';
      return 'warning';
    }
    case 'administratif': {
      const d = formData.administratif;
      // Pas de champ obligatoire DSN
      const filled = Object.values(d).filter(v => v && Object.keys(v).length > 0).length;
      if (filled > 0) return 'done';
      return 'warning';
    }
    case 'indemnites': {
      const d = formData.indemnites;
      // Pas de champ obligatoire DSN
      if (d && Object.keys(d).length > 0 && (d.maintien_salaire || d.subrogation || d.methode_calcul)) return 'done';
      return 'warning';
    }
    case 'parametres': {
      const d = formData.parametres;
      // Pas de champ obligatoire DSN
      if (d && Object.keys(d).length > 0 && (d.assujetti_taxe_salaires !== undefined || d.deduction_forfaitaire)) return 'done';
      return 'warning';
    }
    case 'parametres_bulletin': {
      const d = formData.parametres_bulletin;
      // Pas de champ obligatoire DSN
      if (d && Object.keys(d).length > 0) return 'done';
      return 'warning';
    }
    case 'parametres_declaration': {
      const d = formData.parametres_declaration;
      // Statut salarié obligatoire DSN (S21.G00.40.002)
      if (d && d.statut_salarie) return 'done';
      return 'error';
    }
    case 'organismes': {
      const d = formData.organismes;
      // Pas de champ obligatoire DSN
      if (d && d.liste && d.liste.length > 0) return 'done';
      return 'warning';
    }
    case 'contrats_sociaux': {
      const d = formData.contrats_sociaux;
      // Pas de champ obligatoire DSN
      if (d && d.liste && d.liste.length > 0) return 'done';
      return 'warning';
    }
    default:
      return 'warning';
  }
}
