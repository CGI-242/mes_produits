/* ========================================
   DONNEES DU WIZARD SALARIE - Motua+
   ======================================== */

// Les 16 etapes du wizard creation salarie
export const SALARIE_STEPS = [
  { id: 'identite', label: 'Identite' },
  { id: 'adresse', label: 'Adresse' },
  { id: 'banque', label: 'Banque' },
  { id: 'contrat', label: 'Contrat' },
  { id: 'anciennetes', label: 'Anciennetes' },
  { id: 'emploi', label: 'Emploi' },
  { id: 'formations', label: 'Formations, diplomes' },
  { id: 'classification', label: 'Classification' },
  { id: 'salaire_horaires', label: 'Salaire et horaires' },
  { id: 'administratif', label: 'Administratif' },
  { id: 'indemnites', label: 'Indemnites arret travail' },
  { id: 'parametres', label: 'Parametres' },
  { id: 'parametres_bulletin', label: 'Parametres du bulletin' },
  { id: 'parametres_declaration', label: 'Parametres de declaration' },
  { id: 'organismes', label: 'Organismes' },
  { id: 'contrats_sociaux', label: 'Contrats sociaux' },
];

// Options de civilite
export const CIVILITES = ['Monsieur', 'Madame'];

// Situations familiales
export const SITUATIONS_FAMILIALES = [
  'Celibataire',
  'Marie(e)',
  'Divorce(e)',
  'Separe(e)',
  'Veuf/veuve',
];

// Liste de pays
export const PAYS = [
  { value: 'FRANCE', label: 'FRANCE' },
  { value: 'BELGIQUE', label: 'BELGIQUE' },
  { value: 'SUISSE', label: 'SUISSE' },
  { value: 'LUXEMBOURG', label: 'LUXEMBOURG' },
  { value: 'ALLEMAGNE', label: 'ALLEMAGNE' },
  { value: 'ESPAGNE', label: 'ESPAGNE' },
  { value: 'ITALIE', label: 'ITALIE' },
  { value: 'PORTUGAL', label: 'PORTUGAL' },
  { value: 'ROYAUME_UNI', label: 'ROYAUME-UNI' },
  { value: 'CONGO', label: 'CONGO' },
  { value: 'AUTRE', label: 'AUTRE' },
];

// Types de contrat
export const TYPES_CONTRAT = [
  'CDI - Contrat a Duree Indeterminee',
  'CDD - Contrat a Duree Determinee',
  'Apprentissage',
  'Contrat de professionnalisation',
  'Interimaire',
  'Stage',
];

// Contrats particuliers
export const CONTRATS_PARTICULIERS = [
  'Aucun',
  'Contrat aide',
  "Contrat d'insertion",
  'Contrat de generation',
];

// Formes d'amenagement du temps de travail
export const FORMES_AMENAGEMENT_TEMPS = [
  { value: '', label: 'Selectionnez...' },
  { value: 'TEMPS_PARTIEL', label: 'Temps partiel' },
  { value: 'FORFAIT_JOURS', label: 'Forfait jours' },
  { value: 'FORFAIT_HEURES', label: 'Forfait heures' },
];

// Complement dispositif public
export const COMPLEMENT_DISPOSITIF_PUBLIC = [
  { value: '', label: 'Selectionnez...' },
];

// Niveaux de diplome
export const NIVEAUX_DIPLOME = [
  { code: '01', label: "Formation n'allant pas au-dela de la scolarite obligatoire (16 ans)" },
  { code: '02', label: "Formation d'une duree maximale d'un an apres le college" },
  { code: '03', label: "Niveau de formation equivalent au CAP ou au BEP" },
  { code: '04', label: "Formation de niveau du bac (general, technologique ou professionnel), du brevet de technicien ou du brevet professionnel" },
  { code: '05', label: "Formation de niveau bac+2 : licence 2, BTS, DUT, etc." },
  { code: '06', label: "Formation de niveau bac+3 et bac+4 : licence 3, licence professionnelle, master 1, etc." },
  { code: '07', label: "Formation de niveau bac+5 : master 2, diplome d'etudes approfondies, diplome d'ingenieur, etc." },
];

// Categories de salarie
export const CATEGORIES_SALARIE = [
  { value: '', label: 'Selectionnez...' },
  { value: 'NON_CADRES', label: 'Non cadres' },
  { value: 'CADRES', label: 'Cadres' },
];

// Heures et minutes (pour selecteurs)
export const HEURES = Array.from({ length: 24 }, (_, i) => ({
  value: String(i).padStart(2, '0'),
  label: String(i).padStart(2, '0'),
}));

export const MINUTES = [
  { value: '00', label: '00' },
  { value: '15', label: '15' },
  { value: '30', label: '30' },
  { value: '45', label: '45' },
];

// Types de salaire
export const TYPES_SALAIRE = ['Mensuel', 'Horaire', 'Forfait jour', 'Forfait heure'];

// Jours de paiement
export const JOURS_PAIEMENT = ['Dernier jour du mois', '25', '28', '1er du mois suivant'];

// Jours de la semaine
export const JOURS_SEMAINE = ['Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi', 'Samedi', 'Dimanche'];

// Statuts de jour (planning)
export const STATUTS_JOUR = ['Ouvert', 'Ferme', 'Ferie'];

// Planning par defaut salarie
export const DEFAULT_PLANNING_SALARIE = JOURS_SEMAINE.map((jour, i) => ({
  jour,
  statut: i < 5 ? 'Ouvert' : i === 5 ? 'Ferme' : 'Ferie',
  heures: '7,00',
}));

// Sections administratives (accordeons)
export const SECTIONS_ADMINISTRATIF = [
  { id: 'penibilite', label: 'Compte professionnel de prevention de la penibilite', hasHelp: true },
  { id: 'sante_travail', label: 'Service de sante au travail', hasHelp: false },
  { id: 'permis', label: 'Permis de conduire', hasHelp: false },
  { id: 'formation_cpf', label: 'Droit individuel a la formation - Compte personnel de formation', hasHelp: false },
  { id: 'entretien', label: 'Entretien professionnel', hasHelp: false },
];

// Sections anciennete
export const ANCIENNETE_LIGNES = [
  { id: 'profession', label: "Date d'entree dans la profession ou dans le metier", hasHelp: true },
  { id: 'college', label: "Date d'entree dans le college ou la categorie professionnelle", hasHelp: false },
  { id: 'groupe', label: "Date d'entree dans le groupe", hasHelp: false },
  { id: 'classification', label: "Date d'entree dans la classification", hasHelp: false },
  { id: 'temps_travail', label: "Date d'entree dans cette modalite de temps de travail", hasHelp: false },
  { id: 'poste', label: "Date d'entree dans le poste", hasHelp: false },
  { id: 'specificite', label: "Date d'entree dans la specificite d'emploi", hasHelp: false },
  { id: 'formation', label: "Date d'anciennete dans la formation", hasHelp: false },
  { id: 'contrat', label: "Date d'anciennete dans le contrat", hasHelp: true },
  { id: 'entretien', label: "Date du premier entretien annuel", hasHelp: false },
  { id: 'vie_pro', label: "Date d'entree dans la vie professionnelle", hasHelp: false },
  { id: 'eco_sociale', label: "Date d'entree dans l'economie sociale", hasHelp: false },
  { id: 'autre_secteur', label: "Date d'entree dans un autre secteur dans un emploi de meme nature", hasHelp: false },
];

// Methodes de calcul du maintien de salaire
export const METHODES_CALCUL_MAINTIEN = [
  { value: '', label: 'Selectionnez...' },
  { value: 'jours_ouvres', label: 'Jours ouvres' },
  { value: 'jours_ouvrables', label: 'Jours ouvrables' },
  { value: 'jours_calendaires', label: 'Jours calendaires' },
];

// Deductions forfaitaires
export const DEDUCTIONS_FORFAITAIRES = [
  { value: '', label: 'Aucune' },
  { value: '10', label: '10%' },
  { value: '20', label: '20%' },
  { value: '30', label: '30%' },
];

// Statuts salarie pour declarations
export const STATUTS_SALARIE = [
  { value: '', label: 'Selectionnez...' },
  { value: 'cadre', label: 'Cadre' },
  { value: 'non_cadre', label: 'Non cadre' },
  { value: 'cadre_dirigeant', label: 'Cadre dirigeant' },
  { value: 'apprenti', label: 'Apprenti' },
];

// Codes retraite
export const CODES_RETRAITE = [
  { value: '', label: 'Selectionnez...' },
  { value: '01', label: '01 - Non cadre' },
  { value: '02', label: '02 - Cadre' },
  { value: '04', label: '04 - Apprenti' },
];

// Codes prevoyance
export const CODES_PREVOYANCE = [
  { value: '', label: 'Selectionnez...' },
  { value: '01', label: '01 - Non cadre' },
  { value: '02', label: '02 - Cadre' },
  { value: '04', label: '04 - Apprenti' },
];

// Formulaire vide salarie
export function getEmptySalarieForm(pays) {
  return {
    identite: {
      code: '',
      civilite: 'Madame',
      nom: '',
      prenom: '',
      nom_jeune_fille: '',
      situation_familiale: '',
      nb_enfants: '',
      date_naissance: '',
      num_ss: '',
      num_provisoire: false,
      nationalite: pays === 'congo' ? 'CONGO' : 'FRANCE',
      commune_naissance: '',
      departement_naissance: '',
      pays_naissance: pays === 'congo' ? 'CONGO' : 'FRANCE',
      salarie_etranger: false,
      photo: null,
    },
    adresse: {
      numero_voie: '',
      complement: '',
      code_postal: '',
      ville: '',
      pays: pays === 'congo' ? 'CONGO' : 'FRANCE',
      code_distribution: '',
      email_pro: '',
      email_perso: '',
      telephone1: '',
      telephone2: '',
    },
    banque: {
      code_bic: '',
      pays: pays === 'congo' ? 'CONGO' : 'FRANCE',
      nom_banque: '',
      titulaire: '',
      iban: '',
      banque: '',
      guichet: '',
      num_compte: '',
      cle_rib: '',
    },
    contrat: {
      date_embauche: '',
      heure_embauche_h: '09',
      heure_embauche_m: '00',
      type_contrat: '',
      contrat_particulier: '',
      inscrit_repertoire: false,
      fin_periode_essai: '',
      date_fin_previsionnelle: '',
      exclu_effectifs: false,
      en_sommeil: false,
      amenagement_temps: '',
      boeth: false,
      complement_dispositif: '',
      droit_alsace_moselle: false,
      chomage_bonus_malus: false,
      mode_declaratif: false,
    },
    anciennetes: {
      date_anciennete: '',
      lignes: {},
      mois_anciennete_profession: '0,000',
      mois_anciennete_entreprise: '0,000',
    },
    emploi: {
      etablissement: '',
      convention_collective: '',
      emploi: '',
      qualification: '',
      profil: '',
      categorie: '',
      taux_at: '0,0000',
      risque: '',
      section_at: '',
    },
    formations: {
      diplome: '',
    },
    classification: {
      emploi_conventionnel: '',
      categorie_conventionnelle: '',
      niveau: '',
      coefficient: '',
      indice: '',
    },
    salaire_horaires: {
      horaire_mensuel: '151,670',
      heures_jour: '7,00',
      heures_sup_mensualisees: false,
      complement_heures: false,
      planning: [
        { jour: 'Lundi', statut: 'Ouvert', heures: '7,00' },
        { jour: 'Mardi', statut: 'Ouvert', heures: '7,00' },
        { jour: 'Mercredi', statut: 'Ouvert', heures: '7,00' },
        { jour: 'Jeudi', statut: 'Ouvert', heures: '7,00' },
        { jour: 'Vendredi', statut: 'Ouvert', heures: '7,00' },
        { jour: 'Samedi', statut: 'Ferme', heures: '7,00' },
        { jour: 'Dimanche', statut: 'Ferie', heures: '7,00' },
      ],
      type_salaire: 'Mensuel',
      salaire_base: '0,00',
      indemnite_cp_mensuelle: false,
      remunere_smic: false,
      remunere_bareme: false,
    },
    administratif: {
      penibilite: {},
      sante_travail: {},
      permis: {},
      formation_cpf: {},
      entretien: {},
    },
    indemnites: {},
    parametres: {},
    parametres_bulletin: {},
    parametres_declaration: {},
    organismes: {},
    contrats_sociaux: {},
  };
}

export default {
  SALARIE_STEPS,
  CIVILITES,
  SITUATIONS_FAMILIALES,
  PAYS,
  TYPES_CONTRAT,
  CONTRATS_PARTICULIERS,
  FORMES_AMENAGEMENT_TEMPS,
  COMPLEMENT_DISPOSITIF_PUBLIC,
  NIVEAUX_DIPLOME,
  CATEGORIES_SALARIE,
  HEURES,
  MINUTES,
  TYPES_SALAIRE,
  JOURS_PAIEMENT,
  JOURS_SEMAINE,
  STATUTS_JOUR,
  DEFAULT_PLANNING_SALARIE,
  SECTIONS_ADMINISTRATIF,
  ANCIENNETE_LIGNES,
  METHODES_CALCUL_MAINTIEN,
  DEDUCTIONS_FORFAITAIRES,
  STATUTS_SALARIE,
  CODES_RETRAITE,
  CODES_PREVOYANCE,
  getEmptySalarieForm,
};
