# Motua+ - Plateforme de Gestion RH, Paie & Comptabilite

Plateforme web multi-modules pour la gestion des ressources humaines, de la paie et de la comptabilite. Application multi-tenant permettant a chaque cabinet de gerer ses employes, sa paie et sa comptabilite de maniere autonome.

## Stack technique

| Couche | Technologies |
|--------|-------------|
| Frontend | React 19.2.4, React Router 7.13, React Icons 5.5 |
| Backend | Express 5.2.1, Node.js |
| Base de donnees | PostgreSQL (via `pg` 8.18) |
| Authentification | bcryptjs 3.0.3, OTP par email |
| Emails | Nodemailer 8.0.1 |
| Build | Create React App 5.0.1 |

## Installation

```bash
# Cloner le projet
git clone <url-du-repo>
cd mes_produits

# Installer les dependances
npm install

# Configurer la base de donnees PostgreSQL
# Creer une base de donnees et mettre a jour server/db.js

# Demarrer le backend
node server/index.js

# Demarrer le frontend (dans un autre terminal)
npm start
```

## Scripts disponibles

| Commande | Description |
|----------|-------------|
| `npm start` | Lance le serveur de developpement (port 3000) |
| `npm run build` | Compile l'application pour la production |
| `npm test` | Lance les tests |
| `node server/index.js` | Lance le serveur backend Express |

---

## Architecture du projet

```
mes_produits/
  public/
    etats/                            # Fichiers XLS/PDF telechargeables (etats de paie)

  src/
    App.js                            # Routeur principal
    index.js                          # Point d'entree React
    index.css                         # Variables CSS globales

    auth/                             # Module authentification
    dashboard/                        # Tableau de bord central
      entreprise/                     # Module RH (employes)
      rapports/                       # Module rapports
      parametres/                     # Module parametres
        autorisations/                # Permissions et roles
        donnees/                      # Configuration donnees employes
        accueil/                      # Parametres onboarding
        depart/                       # Parametres processus de depart
        materiel/                     # Parametres materiel
        integrations/                 # Integrations API
        securite/                     # Parametres securite
      aide/                           # Centre d'aide
        data/                         # Articles et collections

    paie/                             # Module paie (107 fichiers JS)
      components/                     # Composants paie (59 fichiers)
        PaieApp.js                    # Layout mode app (sidebar + routage 55+ pages)
        PaieMainDashboard.js          # Dashboard principal paie
        SalarieWizard.js              # Wizard creation salarie (16 etapes)
        wizard/                       # Wizard etablissement (12 fichiers)
          params/                     # Sections parametres paie (7 fichiers)
          specificites/               # Specificites par pays (3 fichiers)
      data/                           # Configuration par pays
        salarieData.js                # Donnees formulaire salarie (16 steps)
        salarieValidation.js          # Regles de validation
      france/                         # Cotisations France
      congo/                          # Cotisations Congo
      utils/                          # Utilitaires calcul paie

    compta/                           # Module comptabilite (50 fichiers JS)
      Compta.js                       # Layout principal (sidebar + overlays)
      comptaData.js                   # Donnees et constantes
      components/                     # Composants compta (42 fichiers)
        ComptaSidebar.js              # Sidebar navigation
        ComptaDashboard.js            # Dashboard "Premiers pas"
        ComptaListPage.js             # Page liste reutilisable
        ComptaOverlays.js             # Gestionnaire overlays
      css/                            # Styles modulaires (9 fichiers)

    components/                       # Composants partages
    hooks/                            # Hooks personnalises
    utils/                            # Utilitaires communs

  server/
    index.js                          # Serveur Express + init DB
    db.js                             # Pool de connexion PostgreSQL
    emailService.js                   # Service d'envoi d'emails
    emailTemplate.js                  # Template HTML emails
    routes/
      auth.js                         # Routes authentification
      employees.js                    # Routes employes
      settings.js                     # Routes parametres
      annonces.js                     # Routes annonces
      documents.js                    # Routes documents
```

---

## Modules et fonctionnalites

### 1. Authentification (`src/auth/`)

| Fonctionnalite | Statut | Fichier(s) |
|----------------|--------|------------|
| Connexion par email + mot de passe | Implemente | `LoginEmail.js`, `LoginPassword.js` |
| Verification OTP par email | Implemente | `VerifyOtp.js`, `LoginVerify.js` |
| Inscription cabinet + administrateur | Implemente | `Register.js` |
| Mot de passe oublie | Implemente | `ForgotPassword.js`, `ResetPassword.js` |
| Deconnexion | Implemente | `Logout.js` |
| Authentification 2FA (TOTP) | Non implemente | - |
| Connexion SSO (Google, Microsoft) | Non implemente | - |
| Gestion des sessions / tokens JWT | Non implemente | - |

**Flux d'authentification :**
```
Email -> Mot de passe -> OTP -> Tableau de bord
           |
        Inscription -> OTP -> Mot de passe -> Tableau de bord
           |
     Mot de passe oublie -> Reinitialisation -> Email
```

---

### 2. Tableau de bord (`src/dashboard/Dashboard.js`)

| Fonctionnalite | Statut | Detail |
|----------------|--------|--------|
| Barre superieure (TopBar) | Implemente | Logo, nom cabinet, module actif, recherche |
| Commutateur de modules (HR/Paie/Compta) | Implemente | Dropdown dans la TopBar |
| Menu actions rapides | Implemente | Nouveau document, employe, tache, etc. |
| Menu profil utilisateur | Implemente | Parametres, deconnexion |
| Systeme de notifications | Implemente | Cloche + page notifications |
| Sidebar de navigation | Implemente | Navigation contextuelle par module |

---

### 3. Module RH - Entreprise (`src/dashboard/entreprise/`)

#### 3.1 Annuaire des employes

| Fonctionnalite | Statut | Fichier(s) |
|----------------|--------|------------|
| Grille d'employes avec avatars | Implemente | `Entreprise.js`, `EmployeeCard.js` |
| Recherche et filtrage | Implemente | `Entreprise.js` |
| Tri par nom, date d'entree | Implemente | `Entreprise.js` |
| Ajout d'un employe | Implemente | `AddEmployeeModal.js` |
| Import en masse (CSV) | Implemente (UI) | `ImportEmployeesModal.js` |
| Parametres du compte employe | Implemente | `AccountParamsModal.js` |

#### 3.2 Profil employe

| Fonctionnalite | Statut | Fichier(s) |
|----------------|--------|------------|
| Informations personnelles | Implemente | `PersonnelSection.js` |
| Remuneration et avantages | Implemente | `RemunerationSection.js` |
| Bulletins de paie | Implemente (UI) | `BulletinsPaieSection.js` |
| Documents | Implemente | `DocumentsSection.js` |
| Formation | Implemente | `FormationSection.js` |
| Materiel attribue | Implemente | `MaterielSection.js` |
| Notes | Implemente | `NotesSection.js` |
| Taches | Implemente | `TachesSection.js` |
| Contacts d'urgence | Implemente | `ContactsUrgenceSection.js` |
| Accueil et integration (onboarding) | Implemente | `AccueilIntegrationSection.js` |

#### 3.3 Organisation

| Fonctionnalite | Statut | Detail |
|----------------|--------|--------|
| Organigramme | Implemente (UI) | Vue hierarchique de l'entreprise |
| Gestion des equipes | Implemente (UI) | Affectation par drag & drop |
| Envoi d'invitations par email | Implemente | Via le backend nodemailer |

#### 3.4 Documents

| Fonctionnalite | Statut | Fichier(s) |
|----------------|--------|------------|
| Upload de documents | Implemente (UI) | `DocumentsPage.js` |
| Generation depuis modeles | Implemente (UI) | `DocumentsPage.js` |
| Signature de documents | Implemente (UI) | `SignDocumentWizard.js` |
| Partage et permissions | Implemente (UI) | `DocumentsPage.js` |
| Suivi du statut | Implemente (UI) | `DocumentsPage.js` |
| Stockage fichiers (S3, cloud) | Non implemente | Pas de backend de stockage |

---

### 4. Module Paie (`src/paie/`)

#### 4.1 Vue d'ensemble

Le module Paie fonctionne en **deux modes** :

1. **Mode Wizard** (`Paie.js`) : Assistant de configuration en 5 etapes pour creer un dossier de paie (pays, devise, etablissements).
2. **Mode Application** (`PaieApp.js`) : Interface complete de gestion de la paie avec sidebar de navigation et 55+ pages fonctionnelles. Active automatiquement apres la configuration du dossier.

**Etat global du module :**
- `pays` : france | congo
- `devise` : EUR | XAF (lie au pays)
- `mois` / `annee` : periode de paie active
- `currentStep` : etape courante (1 a 5)
- `completedSteps` : etapes validees
- `etablissements` : liste des etablissements crees
- `salaries` : liste des salaries crees

#### 4.2 Wizard principal (5 etapes)

| Etape | Nom | Statut | Fichier | Detail |
|-------|-----|--------|---------|--------|
| 1 | Demarrage | Implemente | `StepDemarrage.js` | Page informative, aucun champ de saisie. Checklist des elements a preparer (SIRET/NUI, coordonnees bancaires, organismes sociaux, taux de cotisations) |
| 2 | Initialisation | Implemente | `StepInitialisation.js` | 4 champs : Pays (select), Devise (select, auto-set par pays), Mois (select Jan-Dec), Annee (select 2024-2027). Regime de cotisations en lecture seule |
| 3 | Etablissements | Implemente | `PaieDashboard.js` | Table des etablissements + recherche + tri + pagination. Bouton "Ajouter" ouvre le wizard etablissement. Import Excel desactive |
| 4 | Salaries | **Placeholder** | `Paie.js` | Div vide, aucune fonctionnalite |
| 5 | Finalisation | **Placeholder** | `Paie.js` | Div vide, aucune fonctionnalite |

#### 4.3 Wizard Etablissement - Mode DSN

L'etablissement peut etre cree depuis un fichier DSN ou manuellement.

**Mode DSN (`EtablissementWizard.js` + `parseDsn.js`) :**
- Import fichier (.dsn, .txt, .xml)
- Parsing de 40+ codes DSN (blocs S10, S20, S21, S21.G00.30, S21.G00.40, S21.G00.50)
- Extraction automatique : raison sociale, SIRET (siren + nic), adresse, contact, convention collective
- Extraction des salaries : NIR, nom, prenom, sexe, date de naissance, emploi, horaire, salaire de base, net verse
- Affichage du resume : nombre de lignes, nombre de salaries, tableau des donnees
- Champ editable : raison sociale
- Toggle : "Etablissement en regime mixte"

#### 4.4 Wizard Etablissement - Mode formulaire (11 sections)

##### Section 1 : Identite (`EtabIdentite.js`)

| Champ | Type | Obligatoire | Detail |
|-------|------|-------------|--------|
| Raison sociale | Texte | Oui | Nom legal |
| SIRET (France) / NUI (Congo) | Texte | Oui | 14 chiffres (FR) / 20 max (CG) |
| Forme juridique | Texte | Non | SARL, SAS, SA... |
| Activite | Texte | Non | Activite principale |
| Convention collective | Select | Oui | France : 6 options (HCR, BTP, SYNTEC, Commerce, Metallurgie, Autre). Congo : 9 options (UNICONGO General + 8 sectorielles) |
| Code APE (France uniquement) | Select | Non | 4 codes disponibles + lien externe |

##### Section 2 : Adresse (`EtabAdresse.js`)

| Champ | Type | Detail |
|-------|------|--------|
| Numero et voie | Texte | Ex: "12 rue de la Paix" |
| Complement | Texte | Batiment, etage |
| Code postal | Texte | |
| Ville | Texte | |
| Pays | Select | France / Congo |
| Code INSEE commune (France) | Texte | 5 chiffres max |
| Code distribution etranger (France) | Texte | |

##### Section 3 : Banques (`EtabBanques.js`)

- Table : Principale (Oui/Non), Designation, IBAN
- Modale d'ajout : Designation (obligatoire), IBAN (obligatoire), Banque principale (checkbox)
- Alerte si aucune banque renseignee

##### Section 4 : Contacts (`EtabContacts.js`)

- Table : Nom, Prenom, Telephone, Email, Qualite
- Modale d'ajout : Nom (obligatoire), Prenom, Telephone, Email, Qualite (select : Gerant, Comptable, DRH, Autre)
- Alerte si aucun contact renseigne

##### Section 5 : Organismes (`EtabOrganismes.js`)

**France (7 sections en accordeon) :**
1. Securite sociale
2. Retraite
3. Prevoyance
4. Assurance
5. Mutuelle
6. DGFIP
7. Caisse de conges payes

**Congo (4 sections en accordeon) :**
1. CNSS
2. CAMU (Assurance maladie)
3. ACPE / FONEA
4. Direction des Impots

Chaque section : bouton d'ajout, table (Def, Code, Description), badge d'alerte si vide.

##### Section 6 : Parametres Organismes (`EtabParamOrganismes.js`)

- Table : Raison sociale, Periodicite (Mensuelle/Trimestrielle/Annuelle), Paiement (Virement/Prelevement/Cheque)
- Section groupes d'organismes (placeholder)

##### Section 7 : Taux (`EtabTaux.js`)

**France :**
- Taux Accident du Travail : ajout dynamique (Risque, Taux AT %, Section AT, Temoin bureau)
- Taux retraite apprenti : 2 lignes pre-remplies editables (Taux salarial 3.150%, Taux patronal 4.720%)

**Congo (lecture seule) :**
- Taux CNSS : PVID salarial 4%, PVID patronal 8%, AF patronal 10.03%, AT patronal 2.25%, FNC patronal 2%
- Taux CAMU : RAMU salarial 2.27%, RAMU patronal 4.55%
- Taux TUS : Part CNSS 5.475%, Part Etat 2.025%

##### Section 8 : Parametres (`EtabParametres.js`)

**France (7 sous-sections en accordeon) :**

| Sous-section | Champs | Fichier |
|--------------|--------|---------|
| Planning hebdomadaire | 7 jours x (Statut: Ouvert/Ferme/Ferie + Heures 0-24). Defaut: Lun-Ven 7h, Sam-Dim 0h | `PlanningSection.js` |
| DSN | Echeance declarative (5/15), Echeance mensuelle (M/T), Param DSN/PASRAU, Regime mixte (toggle), Assujetti CVAE (toggle), Date cessation, Nb fractions, OETH (toggle) | `DsnSection.js` |
| Paiement | Jour de paiement (1-31, defaut: 31), Mode (Virement/Cheque/Especes), Norme SEPA (ISO 20022/CFONB), Format UTF-8 (toggle) | `PaiementSection.js` |
| Formation professionnelle | OPCA (texte) | `FormationSection.js` |
| Taxe d'apprentissage | Appliquer la taxe (toggle), Forcer l'exoneration (toggle) | `TaxeApprentissageSection.js` |
| Conges payes | Mode declaratif (toggle) | `CongesPayesSection.js` |
| Chomage bonus/malus | Appliquer le bonus/malus (toggle), Table de valeurs si active | `ChomageSection.js` |

**Congo (2 sous-sections) :** Planning (8h/jour, 40h/semaine) + Paiement (sans SEPA/UTF-8)

##### Section 9 : Retraite et Prevoyance (`EtabRetraite.js`)

**France :**
- Organisme de retraite complementaire (texte, necessite convention collective)
- Numero d'adhesion, Code institution
- Organisme de prevoyance, Numero de contrat prevoyance

**Congo :** Message informatif uniquement (retraite geree par la CNSS branche PVID)

##### Section 10 : Specificites (`EtabSpecificites.js`)

**France — 17 sections en accordeon, 200+ champs :**

| Section | Nb champs | Exemples de champs |
|---------|-----------|-------------------|
| Parametres Generaux Societe | 18 | Effectif au 31/12, Annee depassement 11/20/50 salaries, Versement mobilite (taux, additionnel, regional, abattement), Majoration assiettes CP (toggle) |
| Options impression | 2 | Exclure net social bulletin (toggle), Reintegrer CSG/CRDS (toggle) |
| Gestion des cachets (spectacle) | 11 | Taux cotisation CP spectacle, Taux formation intermittents, 8 taux retraite complementaire |
| BTP et TP | 2 | BTP FNTP (toggle), BTP FFB (toggle) |
| Temps de travail | 6 | Horaire etablissement, Duree forfait jours/heures, HS mensualisees (toggle), Taux majoration HS |
| Zone d'exoneration | 1 | Date implantation ZRD |
| Absences, CP et RTT | 5 | Valoriser CP en heures (toggle), Nb jours RTT, Maintien salaire evenements familiaux (toggle) |
| Activite Partielle (AP/APLD) | 7 | Type AP, Taux AP secteurs proteges, Taux APLD, Indemnite AP distincte (toggle) |
| MSA | 21 | 8 toggles d'assujettissement + 12 taux salariaux/patronaux |
| Absences en heures reelles | 6 | Calcul heures reelles fixe (toggle), Saisie manuelle absences (toggle) |
| Taxe apprentissage et Formation | 5 | Taux formation < 11 sal., Taux formation >= 11 sal., Taux conventionnel, Dialogue social |
| Retraite complementaire base forfaitaire | 8 | Taux NC T1/T2 sal/pat, Taux Cadre T1/T2 sal/pat |
| Metallurgie - Periode transitoire | 1 | Taux minoration SMC |
| Reintegrations Fiscales | 2 | Calcul reintegrations fiscales (toggle), Calcul auto transport (toggle) |
| Frais professionnels Repas | 6 | Montant repas hors locaux/lieu de travail/restaurant, Prime panier jour/nuit |
| Frais professionnels Trajets | 8 | Montant trajet zones 1 a 7 |
| Frais professionnels Transports | 8 | Montant transport zones 1 a 7 |

**Congo — 3 sections simplifiees :**
- Parametres Generaux (2 champs : effectifs)
- Heures supplementaires (4 taux : 41-48h +10%, 49h+ +25%, nuit +50%, dimanche +100%)
- Parametres CNSS (3 plafonds : PVID 1 200 000 FCFA, AF/AT/CAMU 600 000 FCFA, SMIG 70 400 FCFA)

##### Section 11 : Service de Sante (`EtabServiceSante.js`)

- Radio : Service de sante interne (code MT999, defaut) / Service de sante externe
- Section masquee pour le Congo

#### 4.5 Moteur de calcul de paie

##### Cotisations France (`cotisationsFrance.js`)

**Constantes 2026 :** PMSS 4 005 EUR, PASS 48 060 EUR, SMIC horaire 12,02 EUR, SMIC mensuel 1 823,07 EUR

**23 lignes de cotisations calculees :**

| Cotisation | Taux salarial | Taux patronal | Base |
|------------|---------------|---------------|------|
| Maladie | 0% | 13,00% | Totalite |
| Vieillesse plafonnee | 6,90% | 8,55% | PMSS |
| Vieillesse deplafonnee | 0,40% | 2,11% | Totalite |
| Allocations familiales | 0% | 5,25% | Totalite |
| Accident du travail | 0% | 1,54% | Totalite |
| Chomage | 0% | 4,05% | 4xPMSS |
| AGS | 0% | 0,25% | 4xPMSS |
| Retraite comp. T1 | 3,15% | 4,72% | PMSS |
| Retraite comp. T2 | 8,64% | 12,95% | 8xPMSS |
| CEG T1 | 0,86% | 1,29% | PMSS |
| CEG T2 | 1,08% | 1,62% | 8xPMSS |
| CET | 0,14% | 0,21% | 8xPMSS |
| APEC | 0,024% | 0,036% | 4xPMSS |
| CSG deductible | 6,80% | 0% | 98,25% du brut |
| CSG non deductible | 2,40% | 0% | 98,25% du brut |
| CRDS | 0,50% | 0% | 98,25% du brut |
| FNAL | 0% | 0,10% | PMSS |
| Formation professionnelle | 0% | 0,55% | Totalite |
| Taxe d'apprentissage | 0% | 0,68% | Totalite |
| Dialogue social | 0% | 0,016% | Totalite |
| Contribution autonomie | 0% | 0,30% | Totalite |

##### Cotisations Congo (`cotisationsCongo.js`)

**Constantes :** Plafond PVID/FNC 1 200 000 FCFA, Plafond AF/AT/CAMU 600 000 FCFA, SMIG 70 400 FCFA

**6 lignes de cotisations :**

| Cotisation | Taux salarial | Taux patronal | Plafond |
|------------|---------------|---------------|---------|
| CNSS Prestations familiales | 0% | 10,03% | 600 000 |
| CNSS Retraite (PVID) | 4,00% | 8,00% | 1 200 000 |
| CNSS Risques professionnels | 0% | 2,25% | 600 000 |
| FNC | 0% | 2,00% | 1 200 000 |
| CAMU | 2,27% | 4,55% | 600 000 |
| ACPE/FONEA | 0% | 0,50% | 1 200 000 |

**Taxes additionnelles (declarees mais non integrees au calcul) :**
- TUS : 7,50% global (5,475% CNSS + 2,025% Etat)
- ITS : Bareme progressif 0% a 30% (5 tranches)

##### Moteur de calcul (`calculPaie.js`)

**Fonction `calculerBulletin(params)` :**
- Entrees : salaireBase, heuresSup, tauxHoraireSup, primes[], pays
- Calcul : brut = base + heures sup + primes, puis appel cotisations par pays
- Sorties : salaire_base, total_brut, cotisations_salariales[], cotisations_patronales[], net_a_payer, devise

**Fonction `formaterMontant(montant, devise)` :** Formatage XAF (0 decimales) / EUR (2 decimales)

#### 4.6 Mode Application — PaieApp.js

Apres la configuration initiale (wizard), le module bascule en mode application complet avec une sidebar de navigation a 2 niveaux et 55+ pages de gestion.

**Composant principal :** `PaieApp.js`
- Layout flex : sidebar gauche (navigation) + zone de contenu principale
- Navigation a 2 niveaux : 10 groupes parents avec enfants depliables
- Routage interne par `activePaiePage` (state React, pas de react-router)
- Overlay `SalarieWizard` pour la creation de salaries

##### Navigation de la sidebar (PAIE_NAV_ITEMS)

```
Tableau de bord
Actualites CCN
Salaries (7 enfants)
  ├── Liste des salaries
  ├── Salaries a traiter
  ├── Consultation bulletins
  ├── Documents
  ├── Modification multi-salaries
  ├── Decompte des effectifs
  └── Anonymisation
Absences (5 enfants)
  ├── Conges et absences
  ├── Conges et absences multi-salaries
  ├── Liste des arrets de travail
  ├── Regles d'indemnisation
  └── Parametrages arret de travail
Bulletins (11 enfants)
  ├── Bulletin du salarie
  ├── Saisie des elements
  ├── Saisie multi-salaries
  ├── Calcul des bulletins du mois
  ├── Edition des bulletins du mois
  ├── Edition et telechargement des bulletins
  ├── Analytique
  ├── Cotisations et PAS
  ├── Compteurs conges
  ├── Bulletins rectificatifs
  └── Changer de periode
DSN (12 enfants)
  ├── Cotisations etablissements
  ├── DSN mensuelles / PASRAU
  ├── Amorcage Donnees Variables (SADV)
  ├── Arrets de travail et reprises
  ├── Fin de contrat
  ├── Suivi des envois
  ├── Preparation des versements
  ├── Versements par organisme
  ├── Liste des contrats sociaux
  ├── Emetteur
  ├── Beneficiaires
  └── Honoraires
Modules (3 enfants)
  ├── Importation de donnees
  ├── Importations
  └── Envoi des bulletins
Etats et declarations (10 enfants)
  ├── Etats de paie
  ├── Paiements
  ├── Autres declarations
  ├── Etats de gestion
  ├── Prelevement a la source
  ├── Comptes rendus metiers (CRM)
  ├── Egalite Femmes/Hommes
  ├── Modeles (documents)
  ├── Historique (documents)
  └── Suivi d'activite
Etats de controle
Comptabilite (5 enfants)
  ├── Ecritures de paie
  ├── Journaux
  ├── Comptes
  ├── Sections analytiques
  └── Modeles d'ecritures
Dossier (17 enfants)
  ├── Liste des etablissements
  ├── Parametrage conges
  ├── Categories
  ├── Departements
  ├── Services
  ├── Lieux de travail
  ├── Parametres
  ├── Conges, RTT et repos
  ├── Variables personnalisees
  ├── Formules de calcul
  ├── Rubriques personnalisees
  ├── Libelles de rubriques
  ├── Garantie de remuneration
  ├── Bulletins personnalises
  ├── Plan de paie
  ├── Alertes et notifications
  └── Reinitialiser le dossier
```

##### 4.6.1 Tableau de bord et Actualites

| Page | Fichier | Description |
|------|---------|-------------|
| Tableau de bord | `PaieMainDashboard.js` | Dashboard principal : indicateurs cles (masse salariale, effectifs, charges), raccourcis rapides |
| Actualites CCN | `ActualitesConventionnelles.js` | Fil d'actualites des conventions collectives nationales |

##### 4.6.2 Salaries (7 pages)

| Page | Fichier | Description |
|------|---------|-------------|
| Liste des salaries | `SalariesListPage.js` | Table complete avec recherche, tri par colonnes, pagination. Bouton "Ajouter" ouvre le SalarieWizard |
| Salaries a traiter | `SalariesATraiter.js` | Liste des salaries necessitant une action (entrees/sorties du mois) |
| Consultation bulletins | `ConsultationBulletins.js` | Recherche et visualisation des bulletins par salarie et par periode |
| Documents | `DocumentsSalarie.js` | Gestion des documents par salarie (contrats, avenants, attestations) |
| Modification multi-salaries | `ModificationMultiSalaries.js` | Edition en masse de champs pour plusieurs salaries simultanement |
| Decompte des effectifs | `DecompteEffectifs.js` | Tableau de suivi des effectifs par categorie et etablissement |
| Anonymisation | `AnonymisationDonnees.js` | Outil d'anonymisation RGPD des donnees des anciens salaries |

##### 4.6.3 Absences (5 pages)

| Page | Fichier | Description |
|------|---------|-------------|
| Conges et absences | `CongesAbsences.js` | Planning des conges avec calendrier, demandes et validations |
| Conges multi-salaries | `CongesAbsencesMulti.js` | Saisie de conges pour plusieurs salaries en une fois |
| Arrets de travail | `ArretsTravail.js` | Liste des arrets maladie, accidents, maternite avec suivi IJSS |
| Regles d'indemnisation | `ReglesIndemnisation.js` | Configuration des regles de maintien de salaire et d'indemnisation |
| Parametrages arret | `ParametragesArretTravail.js` | Parametrage des types d'arrets et de leurs conditions |

##### 4.6.4 Bulletins (11 pages)

| Page | Fichier | Description |
|------|---------|-------------|
| Bulletin du salarie | `BulletinSalarie.js` | Visualisation et edition du bulletin individuel avec detail des lignes |
| Saisie des elements | `SaisieElements.js` | Saisie des elements variables du mois (primes, HS, absences) par salarie |
| Saisie multi-salaries | `SaisieMultiSalaries.js` | Saisie en grille des elements variables pour tous les salaries |
| Calcul des bulletins | `DsnPlaceholder.js` | Lancement du calcul des bulletins du mois (placeholder) |
| Edition des bulletins | `DsnPlaceholder.js` | Edition et impression des bulletins calcules (placeholder) |
| Edition et telechargement | `DsnPlaceholder.js` | Telechargement en masse des bulletins PDF (placeholder) |
| Analytique | `SectionsAnalytiques.js` | Ventilation analytique des charges par axe/section |
| Cotisations et PAS | `RegularisationsCotisations.js` | Regularisations des cotisations sociales et du prelevement a la source |
| Compteurs conges | `RegularisationsCompteurs.js` | Ajustement des compteurs de conges, RTT et repos |
| Bulletins rectificatifs | `BulletinsRectificatifs.js` | Creation de bulletins correctifs pour periodes anterieures |
| Changer de periode | `ChangementPeriode.js` | Cloture du mois en cours et ouverture du mois suivant |

##### 4.6.5 DSN (12 pages)

| Page | Fichier | Description |
|------|---------|-------------|
| Cotisations etablissements | `CotisationsEtablissement.js` | Synthese des cotisations par etablissement et par organisme |
| DSN mensuelles / PASRAU | `DsnMensuellesPasrau.js` | Generation et suivi des declarations DSN et PASRAU |
| Signalements ADV | `SignalementsADV.js` | Signalements d'amorcage des donnees variables |
| Arrets de travail DSN | `SignalementsArretTravailDsn.js` | Signalements DSN pour les arrets de travail et reprises |
| Fin de contrat DSN | `SignalementsFinContrat.js` | Signalements DSN de fin de contrat (licenciement, demission, etc.) |
| Suivi des envois | `SuiviDsnEnvoyees.js` | Historique et statut des envois DSN avec accuses de reception |
| Preparation versements | `PreparationVersements.js` | Preparation des fichiers de virement SEPA pour les salaires |
| Versements par organisme | `VersementsOrganisme.js` | Suivi des versements aux organismes sociaux |
| Contrats sociaux | `ContratsSociauxDsn.js` | Liste des contrats de prevoyance, mutuelle et retraite |
| Emetteur | `EmetteurDsn.js` | Configuration de l'emetteur DSN (SIRET, nom, contact) |
| Beneficiaires | `BeneficiairesHonoraires.js` | Gestion des beneficiaires d'honoraires et commissions |
| Honoraires | `HonorairesDsn.js` | Declaration des honoraires verses (DAS2) |

##### 4.6.6 Modules (3 pages)

| Page | Fichier | Description |
|------|---------|-------------|
| Importation de donnees | `ImportationDonnees.js` | Import de donnees depuis fichiers externes (CSV, Excel, DSN) |
| Importations | `ImportationDonnees.js` | Historique des importations effectuees |
| Envoi des bulletins | `EnvoiBulletins.js` | Envoi en masse des bulletins de paie par email aux salaries |

##### 4.6.7 Etats et declarations (10 pages)

| Page | Fichier | Description |
|------|---------|-------------|
| Etats de paie | `EtatsPaie.js` | 12 etats de paie avec modale de selection (mensuel/trimestriel/annuel) : Livre de paie, Fiche individuelle, DUCS, DADSU, DADS-U, Fillon/TEPA, CICE, etc. Telechargement XLS/PDF |
| Paiements | `PaiementsPage.js` | Gestion des paiements : virements SEPA, cheques, ordres de virement |
| Autres declarations | `DeclarationsPage.js` | Declarations DADSU et AED avec sections accordeon, boutons "Nouvelle declaration" et "Imprimer rapport d'anomalies" |
| Etats de gestion | `EtatsDeGestion.js` | 2 sections (8 + 3 items) : recapitulatifs CP, RTT, repos compensateurs, remunerations. Badges PDF/XLS avec telechargement |
| Prelevement a la source | `PrelevementSource.js` | Configuration PAS : exercice, 2 sections accordeon (TOPAze + Etat annuel PAS) |
| Comptes rendus metiers | `ComptesRendusMetiers.js` | CRM : 2 sections accordeon avec tables expandables a bordure doree |
| Egalite Femmes/Hommes | `EgaliteFemmesHommes.js` | Texte de loi + calculateur de periode + bouton "Generer" |
| Modeles (documents) | `DsnPlaceholder.js` | Modeles de documents personnalisables (placeholder) |
| Historique (documents) | `DsnPlaceholder.js` | Historique des documents generes (placeholder) |
| Suivi d'activite | `SuiviActivite.js` | Tableau d'indicateurs sur 12 mois + colonne Total |

##### 4.6.8 Etats de controle

| Page | Fichier | Description |
|------|---------|-------------|
| Etats de controle | `EtatsControlePage.js` | Barre d'outils avec 6 boutons pills de selection + drawer lateral de filtres avec 2 accordeons (Etats checkboxes + Filtres dropdowns/toggles) |

##### 4.6.9 Comptabilite (5 pages)

| Page | Fichier | Description |
|------|---------|-------------|
| Ecritures de paie | `EcrituresPaieCompta.js` | Table des mois avec icones de telechargement (fichier ecritures XLS, journal de paie PDF/XLS). Dropdown comptabilite utilisee + exercice |
| Journaux | `JournauxComptables.js` | Table des journaux comptables (2 journaux predefined) avec tri et filtre |
| Comptes | `ComptesComptables.js` | 5 groupes de comptes expandables (Classe 1 a 5) avec detail des comptes |
| Sections analytiques | `SectionsAnalytiquesCompta.js` | Table vide avec bouton d'ajout + icone d'aide |
| Modeles d'ecritures | `ModelesEcritures.js` | 8 modeles predefined avec checkmarks, badges PDF, boutons edition et rafraichissement |

##### 4.6.10 Dossier (17 items)

Les 17 items de navigation du menu Dossier redirigent vers des pages de configuration :

| Item | Statut |
|------|--------|
| Liste des etablissements | Redirige vers le wizard etablissement existant |
| Parametrage conges — Reinitialiser le dossier | Placeholder (16 pages restantes) |

#### 4.7 Wizard Salarie (`SalarieWizard.js`)

Overlay plein ecran pour la creation d'un nouveau salarie, base sur les donnees de `salarieData.js`.

**Structure :**
- 16 etapes avec stepper lateral
- Navigation : Precedent / Suivant / Enregistrer
- Validation par etape via `salarieValidation.js`
- Donnees centralisees dans `salarieData.js`

**16 etapes du wizard :**

| # | Etape | Champs principaux |
|---|-------|-------------------|
| 1 | Identite | Civilite, Nom, Prenom, Date de naissance, Lieu de naissance, Nationalite, NIR |
| 2 | Coordonnees | Adresse, Code postal, Ville, Telephone, Email |
| 3 | Situation | Situation familiale, Nombre d'enfants, Handicap |
| 4 | Contrat | Type de contrat (CDI/CDD/Apprentissage/...), Date d'entree, Date de fin, Motif CDD |
| 5 | Classification | Convention collective, Emploi, Qualification, Coefficient, Niveau, Echelon |
| 6 | Temps de travail | Horaire contractuel, Type (temps plein/partiel), Duree forfait |
| 7 | Remuneration | Salaire de base, Taux horaire, Mode de paiement |
| 8 | Primes et avantages | Liste des primes recurrentes, Avantages en nature |
| 9 | Banque | IBAN salarie, BIC, Nom de la banque |
| 10 | Organismes | Organisme de SS, Centre de retraite, Prevoyance, Mutuelle |
| 11 | Conges | Droits acquis, Solde CP, Reliquat |
| 12 | Absences | Parametrage specifique absences |
| 13 | PAS | Taux PAS, Type (personnalise/neutre), Base de calcul |
| 14 | Variables | Elements variables par defaut |
| 15 | Documents | Upload des documents (contrat, RIB, pieces d'identite) |
| 16 | Recapitulatif | Resume de toutes les informations saisies, validation finale |

#### 4.8 Fichiers telechargeables (`public/etats/`)

Fichiers statiques servant de modeles pour les etats de paie. Lies aux badges PDF/XLS dans `EtatsPaie.js`, `EtatsDeGestion.js` et `EcrituresPaieCompta.js`.

| Fichier | Type | Utilisation |
|---------|------|-------------|
| `LivrePaieExcel.xls` | XLS | Livre de paie |
| `FicheIndividuelleExcel.xls` | XLS | Fiche individuelle |
| `EtatPreparatoireDUCSExcel.xls` | XLS | Etat preparatoire DUCS |
| `EtatPreparatoireDADSU.pdf` | PDF | Etat preparatoire DADSU |
| `EtatFillonTEPAExcel.xls` | XLS | Etat Fillon/TEPA |
| `EtatFillonTEPADetailExcel.xls` | XLS | Etat Fillon/TEPA detaille |
| `EtatReductionCotisationPatronaleExcel.xls` | XLS | Reduction cotisations patronales |
| `ControleCICEExcel.xls` | XLS | Controle CICE |
| `EtatControleDUCSExcel.xls` | XLS | Etat de controle DUCS |
| `EtatDetailHSHCMontantExcel.xls` | XLS | Detail HS/HC en montant |
| `EtatDetailHSHCNombreExcel.xls` | XLS | Detail HS/HC en nombre |
| `Aide-a-la-codification_AA_CT2025_v1.3.pdf` | PDF | Aide a la codification |

#### 4.9 Fonctionnalites implementees - Paie

| Fonctionnalite | Statut | Detail |
|----------------|--------|--------|
| Wizard 5 etapes avec stepper visuel | Implemente | Navigation, validation, checkmarks |
| Selection pays France/Congo | Implemente | Adapte toute l'interface |
| Periode de paie (mois/annee) | Implemente | Barre superieure avec verrou |
| Import DSN (parsing fichier) | Implemente | 40+ champs DSN, extraction salaries |
| Formulaire etablissement 11 etapes | Implemente | Tous les champs fonctionnels |
| Specificites France (200+ champs) | Implemente | 17 sections accordeon |
| Specificites Congo (9 champs) | Implemente | 3 sections |
| Cotisations France (23 lignes) | Implemente | Taux 2026 conformes |
| Cotisations Congo (6 lignes) | Implemente | Taux CNSS/CAMU/ACPE |
| Moteur de calcul brut/net | Implemente | Non connecte a l'UI |
| Table etablissements avec recherche | Implemente | Recherche, tri, pagination |
| Indicateurs de validation par section | Implemente | Erreur/alerte/valide par etape |
| Mode Application complet (PaieApp) | Implemente (UI) | 55+ pages avec sidebar navigation |
| Wizard creation salarie (16 etapes) | Implemente (UI) | Formulaire complet avec validation |
| Gestion des salaries (7 pages) | Implemente (UI) | Liste, recherche, modification multi, anonymisation |
| Gestion des absences (5 pages) | Implemente (UI) | Conges, arrets, indemnisation, parametrage |
| Gestion des bulletins (11 pages) | Implemente (UI) | Saisie, edition, regularisations, changement periode |
| DSN (12 pages) | Implemente (UI) | Cotisations, signalements, envois, versements |
| Modules importation/envoi (3 pages) | Implemente (UI) | Import donnees, envoi bulletins |
| Etats et declarations (10 pages) | Implemente (UI) | 12 etats, paiements, declarations, CRM, PAS |
| Etats de controle (1 page) | Implemente (UI) | Filtres, selection etats, drawer lateral |
| Comptabilite paie (5 pages) | Implemente (UI) | Ecritures, journaux, comptes, modeles |
| Fichiers telechargeables XLS/PDF | Implemente | 12 fichiers dans public/etats/ |

#### 4.10 Fonctionnalites restantes a implementer - Paie

| Fonctionnalite | Priorite | Detail |
|----------------|----------|--------|
| **Etape 4 et 5 du wizard** | Haute | Salaries et finalisation du wizard principal |
| **Calcul bulletin de paie** | Haute | Connecter `calculPaie.js` a l'interface BulletinSalarie |
| **Generation bulletin PDF** | Haute | Export PDF conforme avec toutes les lignes de cotisations |
| **Generation DSN** | Haute | Export fichier DSN mensuel conforme |
| **Dossier (16 pages restantes)** | Moyenne | Parametrage conges, categories, variables, formules, rubriques, plan de paie |
| **Virements bancaires (SEPA)** | Moyenne | Generation fichier de virement pour les salaires |
| **Solde de tout compte** | Moyenne | Calcul indemnites, documents de fin de contrat |
| **ITS Congo (bareme progressif)** | Moyenne | Integration du calcul ITS au moteur Congo |
| **Persistence backend** | Haute | Routes API Express + tables PostgreSQL (etablissements, salaries, bulletins, periodes) |

---

### 5. Module Comptabilite (`src/compta/`)

#### 5.1 Vue d'ensemble

Le module comptabilite est organise autour d'un dashboard "Premiers pas" et d'une sidebar de navigation complete avec sous-menus. Il comprend des overlays pleine page, des drawers lateraux et de nombreuses pages de gestion (ventes, tiers, articles, banques, ecritures, etats).

**Etat global du module (`Compta.js`) :**
- `activeMenu` : menu sidebar actif
- `sidebarCollapsed` : sidebar reduite (icones uniquement, 56px)
- 5 booleens pour les overlays/drawers : `showPreferences`, `showFacture`, `showPaiements`, `showConnexionBancaire`, `showDeclarations`
- `toast` : notification temporaire apres chaque sauvegarde

#### 5.2 Sidebar comptabilite (`ComptaSidebar.js`)

| # | Element | Icone | Sous-pages | Statut |
|---|---------|-------|------------|--------|
| 1 | Tableau de bord | list | Non | **Implemente** |
| 2 | Ventes | document | Facture, Avoir, Devis, Bon de commande, Bon de livraison, Planification, Modeles email | **Implemente** |
| 3 | Factures d'achat | folder | ComptaListPage | **Implemente** |
| 4 | Tiers | people | Clients, Fournisseurs, Salaries, Contact drawer | **Implemente** |
| 5 | Articles | gift | Articles/Services, Prix, Groupes de remises, Config ventes/achats | **Implemente** |
| 6 | Banques / Caisses | money | Liste, Connexion bancaire, Mouvements, Automatisation | **Implemente** |
| 7 | Comptabilite | folder | Saisie ecritures, Importation, Lettrage | **Implemente** |
| 8 | Declaration de TVA | document | Page TVA | **Implemente** |
| 9 | Etats | export | Etats, Cloture exercice, Cloture periodique, FEC, FEC provisoire | **Implemente** |
| 10 | Configuration | gear | Page configuration, Importation | **Implemente** |

#### 5.3 Dashboard (`ComptaDashboard.js`)

**En-tete :**
- Message d'accueil dynamique : "Bonjour" (< 12h), "Bon apres-midi" (12-18h), "Bonsoir" (>= 18h) + prenom
- Sous-titre : "Bienvenue sur votre espace comptabilite, {companyName}"

**3 onglets :**

| Onglet | Statut | Contenu |
|--------|--------|---------|
| Pour commencer | Implemente | Banniere de progression + 6 cartes d'action |
| Comptabilite | Placeholder | Texte : "Consultez vos ecritures comptables..." |
| Ventes et achats | Placeholder | Texte : "Gerez vos factures de vente et d'achat..." |

**Toggle :** "Afficher l'onglet Premiers pas" (checkbox, masque le contenu si decoche)

**Banniere de progression :**
- Barre de progression visuelle (vert)
- Compteur "N sur 6 etapes completees"
- Les cartes cliquees sont marquees comme terminees (opacite 0.7, bouton "Termine")

**6 cartes d'action (grille 3 colonnes) :**

| Carte | Titre | Action | Ouvre |
|-------|-------|--------|------|
| 1 | Preferences des documents | Configurer | Overlay `PreferencesDocuments` |
| 2 | Creer une facture de vente | Creer | Overlay `FactureVente` |
| 3 | Paiements en ligne | Configurer | Drawer `PaiementsEnLigne` |
| 4 | Connexion bancaire | Connecter | Drawer `ConnexionBancaire` |
| 5 | Declarations fiscales | Gerer | Drawer `DeclarationsFiscales` |
| 6 | Plan comptable | Consulter | **Aucune action** (non implemente) |

#### 5.4 Preferences des documents (`PreferencesDocuments.js`)

Overlay pleine page split : panneau gauche (420px, 5 accordeons) + panneau droit (apercu en temps reel).

##### Accordeon 1 : Logo entreprise

| Champ | Type | Valeur par defaut |
|-------|------|-------------------|
| Logo de l'entreprise | Upload fichier (image/*) | null |
| Taille du logo | Radio : Petit / Moyen / Grand | Moyen |

##### Accordeon 2 : Mise en page

| Champ | Type | Valeur par defaut |
|-------|------|-------------------|
| Position du logo | Radio : Gauche / Centre / Droite | Gauche |
| Position en-tete | Radio : Standard / Compact / Etendu | Standard |
| Position adresse client | Radio : Gauche / Droite | Droite |

##### Accordeon 3 : Style

| Champ | Type | Valeur par defaut |
|-------|------|-------------------|
| Police | Select : Segoe UI, Arial, Helvetica, Times New Roman, Georgia, Courier New | Segoe UI |
| Taille (px) | Nombre 8-16 | 10 |
| Couleur principale | Selecteur de couleur | #00815d (vert) |
| Couleur secondaire | Selecteur de couleur | #333333 (gris fonce) |
| Image de fond | Upload fichier (image/*) | null |

##### Accordeon 4 : Corps

4 sous-onglets (General, Facture, Devis, Avoir) — meme contenu affiche pour tous :

| Champ | Type | Valeur par defaut |
|-------|------|-------------------|
| Afficher le numero de document | Checkbox | Oui |
| Afficher la date | Checkbox | Oui |
| Afficher la date d'echeance | Checkbox | Oui |
| Afficher la reference commande | Checkbox | Non |
| Afficher les conditions de paiement | Checkbox | Oui |
| Mentions supplementaires | Textarea (3 lignes) | Vide |

##### Accordeon 5 : Pied de page

| Champ | Type | Placeholder |
|-------|------|-------------|
| Ligne 1 | Texte | "SARL au capital de 10 000 EUR — SIRET 123 456 789 00012" |
| Ligne 2 | Texte | "TVA intracommunautaire FR12345678900" |

##### Apercu du document (`DocumentPreview.js`)

- Zone de previsualisation (400px) avec mise a jour en temps reel
- Affiche : logo (taille variable), nom entreprise, adresse client, titre "Facture", infos conditionnelles (numero, date, echeance, reference), table d'articles exemple, totaux HT/TVA/TTC, mentions, pied de page
- Tailles logo : petit 40x24px, moyen 60x36px, grand 80x48px

#### 5.5 Facture de vente (`FactureVente.js`)

Overlay pleine page avec formulaire complet et calculs en temps reel.

##### Champs d'en-tete

| Champ | Type | Obligatoire | Valeur par defaut |
|-------|------|-------------|-------------------|
| Numero | Texte | Oui | Auto-genere "FA-{AAAA}-0001" |
| Date | Date | Oui | Date du jour |
| Echeance | Date | Non | Vide |
| Client | Texte | Oui | Vide |
| Reference | Texte | Non | Vide |
| Conditions | Select | Non | "30 jours" (4 options : Comptant, 30 jours, 45 jours fin de mois, 60 jours) |

##### Table des articles (dynamique)

| Colonne | Largeur | Type | Detail |
|---------|---------|------|--------|
| Designation | 40% | Texte | Description de l'article |
| Quantite | 10% | Nombre | min: 0, step: 1 |
| Prix unitaire HT | 15% | Nombre | min: 0, step: 0.01 |
| TVA % | 10% | Select | 0%, 5.5%, 10%, 20% (defaut: 20%) |
| Remise % | 10% | Nombre | min: 0, max: 100, step: 0.5 |
| Total HT | 12% | Calcule | (quantite x prix) x (1 - remise/100) |
| Supprimer | 3% | Bouton | Icone corbeille (desactive si 1 seule ligne) |

##### Calculs automatiques

```
Total HT   = Somme de tous les totaux HT par ligne
Total TVA   = Somme de (Total HT ligne x taux TVA ligne / 100)
Total TTC   = Total HT + Total TVA
```

#### 5.6 Paiements en ligne (`PaiementsEnLigne.js`)

Drawer lateral (480px, animation slide-in depuis la droite).

| Champ | Type | Obligatoire | Detail |
|-------|------|-------------|--------|
| Compte bancaire | Select | Oui | 3 options : vide, "Compte principal", "Compte secondaire" |
| Raison sociale | Texte | Oui | Placeholder : "Nom de votre entreprise" |
| Adresse e-mail | Email | Oui | Placeholder : "contact@entreprise.fr" |
| Conditions Bridge | Checkbox | Oui | "J'accepte les conditions generales d'utilisation du service Bridge" |

#### 5.7 Connexion bancaire (`ConnexionBancaire.js`)

Drawer lateral (480px).

| Champ | Type | Obligatoire | Detail |
|-------|------|-------------|--------|
| Type | Select | Oui | Compte courant (defaut), Compte epargne, Caisse |
| Intitule | Texte | Oui | Placeholder : "Banque Principale" |
| Journal | Texte | Non | Placeholder : "BQ" |
| Compte general | Texte | Non | Placeholder : "512000" |
| IBAN | Texte | Non | Conversion automatique en majuscules |
| BIC | Texte | Non | Conversion automatique en majuscules |
| Devise | Select | Non | EUR (defaut), USD, GBP, XAF |
| Marquer comme inactif | Checkbox | Non | Defaut : decoche |

#### 5.8 Declarations fiscales (`DeclarationsFiscales.js`)

Drawer lateral (480px).

**Toggle principal :** "Assujetti a la TVA" (defaut : active)

**Si TVA active :**
- Table des formulaires de declaration : Code (gras), Libelle, Periodicite, Actif (toggle par ligne)
- Formulaire d'ajout dynamique

#### 5.9 Drawer Panel reutilisable (`DrawerPanel.js`)

Composant conteneur pour tous les drawers :
- Overlay sombre (rgba 0,0,0, 0.35) - clic exterieur ferme le drawer
- Panel 480px (max 90vw), animation slide-in-right 0.25s
- Header : titre (h2) + bouton fermer (icone)
- Body : contenu scrollable (flex: 1)
- Footer optionnel
- Z-index : 110

#### 5.10 Pages de ventes (7 composants)

| Composant | Fichier | Description |
|-----------|---------|-------------|
| Facture de vente | `FactureVente.js` | Overlay complet avec calculs HT/TVA/TTC |
| Avoir | `Avoir.js` | Creation d'avoirs/notes de credit |
| Devis | `Devis.js` | Creation et gestion de devis |
| Bon de commande | `BonCommande.js` | Bons de commande clients |
| Bon de livraison | `BonLivraison.js` | Bons de livraison |
| Planification facture | `PlanificationFacture.js` | Planification de factures recurrentes |
| Modeles email | `ModelesEmail.js` | Templates d'emails commerciaux |

#### 5.11 Gestion des tiers (5 composants)

| Composant | Fichier | Description |
|-----------|---------|-------------|
| Liste des tiers | `TiersListPage.js` | Table unifiee clients/fournisseurs/salaries avec recherche et filtres |
| Fiche client | `ClientForm.js` | Formulaire complet client (coordonnees, SIRET, TVA intra, conditions) |
| Fiche fournisseur | `FournisseurForm.js` | Formulaire complet fournisseur |
| Fiche salarie | `SalarieForm.js` | Informations salarie pour la comptabilite |
| Contact drawer | `ContactDrawer.js` | Drawer lateral pour ajout rapide de contact |

#### 5.12 Gestion des articles (4 composants)

| Composant | Fichier | Description |
|-----------|---------|-------------|
| Articles et services | `ConfigArticlesServices.js` | Catalogue articles : code, designation, prix HT, TVA, compte |
| Prix | `PrixPage.js` | Grilles tarifaires et conditions de prix |
| Groupes de remises | `GroupesRemisesPage.js` | Configuration des groupes de remise |
| Config ventes/achats | `ConfigVentesAchats.js` | Parametrage global ventes et achats |

#### 5.13 Banques et caisses (4 composants)

| Composant | Fichier | Description |
|-----------|---------|-------------|
| Banques et caisses | `BanquesCaissesPage.js` | Liste des comptes bancaires et caisses |
| Connexion bancaire | `ConnexionBancaireModal.js` | Modale d'ajout/edition d'un compte bancaire |
| Mouvements bancaires | `MouvementsBancairesPage.js` | Historique des mouvements avec rapprochement |
| Automatisation | `AutomatisationBancairePage.js` | Regles d'affectation automatique des ecritures |

#### 5.14 Comptabilite (3 composants)

| Composant | Fichier | Description |
|-----------|---------|-------------|
| Saisie d'ecritures | `SaisieEcrituresPage.js` | Saisie d'ecritures comptables (debit/credit/journal) |
| Formulaire ecriture | `EcritureForm.js` | Formulaire detaille d'une ecriture |
| Importation ecritures | `ImportationEcritures.js` | Import d'ecritures depuis fichier |
| Lettrage | `LettragePage.js` | Rapprochement et lettrage des ecritures client/fournisseur |

#### 5.15 Declaration de TVA

| Composant | Fichier | Description |
|-----------|---------|-------------|
| Declaration TVA | `DeclarationTVAPage.js` | Formulaires CA3/CA12, calcul TVA collectee/deductible |

#### 5.16 Etats et clotures (5 composants)

| Composant | Fichier | Description |
|-----------|---------|-------------|
| Etats | `EtatsPage.js` | Page centrale des etats comptables |
| Cloture d'exercice | `ClotureExercicePage.js` | Cloture annuelle avec report a-nouveaux |
| Cloture periodique | `CloturePeriodiquePage.js` | Cloture mensuelle/trimestrielle |
| FEC | `FECPage.js` | Generation du Fichier des Ecritures Comptables |
| FEC provisoire | `FECProvisoirePage.js` | Generation FEC provisoire en cours d'exercice |

#### 5.17 Configuration (2 composants)

| Composant | Fichier | Description |
|-----------|---------|-------------|
| Configuration | `ConfigurationPage.js` | Parametres generaux du module comptabilite |
| Importation | `ImportationPage.js` | Import de donnees comptables (plan de comptes, ecritures) |

#### 5.18 Composant liste reutilisable (`ComptaListPage.js`)

Composant generique utilise par plusieurs pages pour afficher des listes avec :
- Recherche et filtres
- Tri par colonnes
- Pagination configurable
- Actions par ligne (modifier, supprimer, dupliquer)

#### 5.19 Fonctionnalites implementees - Comptabilite

| Fonctionnalite | Statut | Detail |
|----------------|--------|--------|
| Dashboard avec 3 onglets | Implemente | Accueil dynamique, cartes d'action |
| Sidebar 10 items avec sous-menus | Implemente | Navigation complete, collapse |
| Preferences documents (5 accordeons) | Implemente | 18 champs de personnalisation |
| Apercu document en temps reel | Implemente | Reflete les preferences |
| Facture de vente complete | Implemente | Formulaire + table dynamique + calculs HT/TVA/TTC |
| Avoir, Devis, Bon commande/livraison | Implemente (UI) | Formulaires complets |
| Planification et modeles email | Implemente (UI) | Configuration recurrence et templates |
| Paiements en ligne | Implemente | Formulaire avec validation checkbox |
| Connexion bancaire | Implemente | 8 champs, IBAN/BIC auto-majuscules |
| Declarations fiscales | Implemente | Toggle TVA + ajout dynamique formulaires |
| Drawer reutilisable anime | Implemente | Slide-in 480px, overlay, fermeture |
| Gestion des tiers (4 types) | Implemente (UI) | Liste unifiee + formulaires client/fournisseur/salarie |
| Gestion des articles | Implemente (UI) | Catalogue, prix, remises, config |
| Banques et caisses (4 pages) | Implemente (UI) | Liste, connexion, mouvements, automatisation |
| Saisie d'ecritures comptables | Implemente (UI) | Formulaire debit/credit + import |
| Lettrage des ecritures | Implemente (UI) | Rapprochement automatique/manuel |
| Declaration TVA | Implemente (UI) | Formulaires CA3/CA12 |
| Etats comptables (5 pages) | Implemente (UI) | Etats, clotures, FEC, FEC provisoire |
| Configuration et importation | Implemente (UI) | Parametrage module + import donnees |
| Composant liste reutilisable | Implemente | ComptaListPage generique |
| Notifications Toast | Implemente | Message temporaire apres sauvegarde |
| Suivi progression (6 cartes) | Implemente | Barre de progression, marquage termine |
| Donnees externalisees | Implemente | `comptaData.js` : constantes, helpers |
| CSS modulaire (9 fichiers) | Implemente | Layout, Sidebar, Dashboard, Overlay, Preferences, DocPreview, Facture, Drawer, Forms |

#### 5.20 Fonctionnalites restantes a implementer - Comptabilite

| Fonctionnalite | Priorite | Detail |
|----------------|----------|--------|
| **Persistence backend** | Haute | Routes API + tables PostgreSQL pour factures, ecritures, tiers, articles |
| **Grand livre** | Haute | Consultation par compte, solde progressif, filtre par periode |
| **Balance generale** | Haute | Tous les comptes avec soldes debiteurs/crediteurs |
| **Rapprochement bancaire** | Haute | Import releves, rapprochement auto/manuel |
| **Tableau de bord KPIs** | Moyenne | CA, tresorerie, encours, graphiques |
| **Multi-devises** | Basse | Taux de change, ecarts de conversion |
| **Gestion des immobilisations** | Basse | Fiches, amortissements, cessions |
| **Export comptable** | Basse | Formats CSV, Excel, CFONB, EDI |

---

### 6. Module Rapports (`src/dashboard/rapports/`)

#### 6.1 Rapports tableau de bord

| Rapport | Statut | Fichier |
|---------|--------|---------|
| Vue d'ensemble | Implemente (UI) | `RapportVueEnsemble.js` |
| Effectif | Implemente (UI) | `RapportEffectif.js` |
| Mouvements de personnel | Implemente (UI) | `RapportMouvements.js` |
| Taux de rotation | Implemente (UI) | `RapportRotation.js` |
| Remuneration | Implemente (UI) | `RapportRemunerationPage.js` |
| Repartition par genre | Implemente (UI) | `RapportGenre.js` |
| Pyramide des ages | Implemente (UI) | `RapportAge.js` |
| Anciennete | Implemente (UI) | `RapportAnciennete.js` |

#### 6.2 Rapports donnees employes

| Rapport | Statut | Fichier |
|---------|--------|---------|
| Materiel | Implemente (UI) | `DonneesMateriel.js` |
| Taches | Implemente (UI) | `DonneesTaches.js` |
| Notes | Implemente (UI) | `DonneesNotes.js` |
| Formation | Implemente (UI) | `DonneesFormation.js` |
| Evenements | Implemente (UI) | `DonneesEvenements.js` |
| Documents | Implemente (UI) | `DonneesDocuments.js` |
| Rapports documents | Implemente (UI) | `DonneesRapportDocuments.js` |
| Processus de depart | Implemente (UI) | `DonneesProcessusDepart.js` |
| Contacts d'urgence | Implemente (UI) | `DonneesContactsUrgence.js` |
| Anciens employes | Implemente (UI) | `DonneesAnciensEmployes.js` |
| Rapports personnalises | Implemente (UI) | `DonneesRapportsPerso.js` |

#### 6.3 Rapports onboarding

| Rapport | Statut | Fichier |
|---------|--------|---------|
| Vue d'ensemble accueil | Implemente (UI) | `AccueilVueEnsemble.js` |
| Taches d'accueil | Implemente (UI) | `AccueilTaches.js` |

#### 6.4 Autres

| Rapport | Statut | Fichier |
|---------|--------|---------|
| Journaux d'acces | Implemente (UI) | `JournauxAcces.js` |

> **Note :** Les rapports sont implementes cote interface (UI). Les calculs statistiques reels et la connexion aux donnees backend restent a implementer.

---

### 7. Module Parametres (`src/dashboard/parametres/`)

#### 7.1 Sections principales

| Section | Statut | Fichier |
|---------|--------|---------|
| General (infos entreprise) | Implemente (UI) | `SettingsGeneral.js` |
| Annonces | Implemente (UI) | `SettingsAnnonces.js` |
| Autorisations et roles | Implemente (UI) | `SettingsAutorisations.js` |
| Donnees employes | Implemente (UI) | `SettingsDonneesEmployes.js` |
| Materiel | Implemente (UI) | `SettingsMateriel.js` |
| Accueil (onboarding) | Implemente (UI) | `SettingsAccueil.js` |
| Processus de depart | Implemente (UI) | `SettingsProcessusDepart.js` |
| Integrations | Implemente (UI) | `SettingsIntegrations.js` |
| Securite | Implemente (UI) | `SettingsSecurite.js` |
| Flux de travail | Implemente (UI) | `SettingsFluxTravail.js` |

#### 7.2 Sous-sections autorisations

| Sous-section | Statut | Fichier |
|--------------|--------|---------|
| Vue globale | Implemente (UI) | `AutorisationsGlobal.js` |
| Roles | Implemente (UI) | `AutorisationsRoles.js` |
| Matrice de permissions | Implemente (UI) | `AutorisationsAutorisations.js` |
| Admin | Implemente (UI) | `AutorisationsAdmin.js` |
| Employes | Implemente (UI) | `AutorisationsEmployes.js` |

#### 7.3 Sous-sections donnees employes (17 sous-items)

| Sous-section | Statut | Fichier |
|--------------|--------|---------|
| Equipes / Departements | Implemente (UI) | `DonneesEquipes.js` |
| Formation | Implemente (UI) | `DonneesFormation.js` |
| Evenements de formation | Implemente (UI) | `DonneesEvenementsFormation.js` |
| Organigramme | Implemente (UI) | `DonneesOrganigramme.js` |
| Postes | Implemente (UI) | `DonneesPostes.js` |
| Categories d'emploi | Implemente (UI) | `DonneesCategoriesEmploi.js` |
| Emplacements | Implemente (UI) | `DonneesEmplacements.js` |
| Types de documents | Implemente (UI) | `DonneesDocuments.js` |
| Documents tracables | Implemente (UI) | `DonneesDocumentsTracables.js` |
| Modeles de document | Implemente (UI) | `DonneesModelesDocument.js` |
| Champs personnalises | Implemente (UI) | `DonneesChampsPersonnalises.js` |
| Diversite | Implemente (UI) | `DonneesDiversite.js` |
| Motifs de depart | Implemente (UI) | `DonneesMotifsDeparts.js` |
| Situations d'emploi | Implemente (UI) | `DonneesSituationsEmploi.js` |
| Langues | Implemente (UI) | `DonneesLangues.js` |
| Remuneration | Implemente (UI) | `DonneesRemuneration.js` |
| Edition en masse | Implemente (UI) | `DonneesEditionMasse.js` |

#### 7.4 Sous-sections onboarding

| Sous-section | Statut | Fichier |
|--------------|--------|---------|
| Taches d'accueil | Implemente (UI) | `AccueilTaches.js` |
| Categories | Implemente (UI) | `AccueilCategories.js` |
| Flux de travail | Implemente (UI) | `AccueilFluxTravail.js` |
| Automatisations | Implemente (UI) | `AccueilAutomatisations.js` |

#### 7.5 Sous-sections depart

| Sous-section | Statut | Fichier |
|--------------|--------|---------|
| Taches de depart | Implemente (UI) | `DepartTaches.js` |
| Categories | Implemente (UI) | `DepartCategories.js` |
| Flux de travail | Implemente (UI) | `DepartFluxTravail.js` |

#### 7.6 Sous-sections materiel

| Sous-section | Statut | Fichier |
|--------------|--------|---------|
| Inventaire | Implemente (UI) | `MaterielInventaire.js` |
| Categories | Implemente (UI) | `MaterielCategories.js` |
| Champs personnalises | Implemente (UI) | `MaterielChampsPersonnalises.js` |

---

### 8. Centre d'aide (`src/dashboard/aide/`)

| Fonctionnalite | Statut | Fichier(s) |
|----------------|--------|------------|
| Page d'accueil aide | Implemente | `AideAccueil.js` |
| Navigation par collections | Implemente | `AideCollection.js` |
| Affichage d'articles | Implemente | `AideArticle.js` |
| Recherche dans les articles | Implemente | `AidePage.js` |

**Collections d'articles disponibles :**

| Collection | Fichier de donnees |
|------------|-------------------|
| Bienvenue | `articlesBienvenue.js` |
| Authentification 2FA | `articlesAuth2fa.js` |
| Autorisations | `articlesAutorisations.js` |
| Configuration | `articlesConfiguration.js` |
| Conges | `articlesConges.js` |
| Depenses | `articlesDepenses.js` |
| Feuilles de temps | `articlesFeuillesTemps.js` |
| Gestion des employes | `articlesGestionEmployes.js` |
| Rapports | `articlesRapports.js` |
| Autre | `articlesAutre.js` |

---

### 9. Backend (`server/`)

#### 9.1 Routes API implementees

| Route | Methode | Description | Fichier |
|-------|---------|-------------|---------|
| `/api/register` | POST | Inscription cabinet + admin | `auth.js` |
| `/api/check-email` | POST | Verification existence email | `auth.js` |
| `/api/login` | POST | Connexion + generation OTP | `auth.js` |
| `/api/verify-otp` | POST | Verification code OTP | `auth.js` |
| `/api/send-otp-email` | POST | Envoi OTP par email | `auth.js` |
| `/api/forgot-password` | POST | Demande reinitialisation | `auth.js` |
| `/api/reset-password` | POST | Reinitialisation mot de passe | `auth.js` |
| `/api/employees` | GET | Liste des employes du cabinet | `employees.js` |
| `/api/employees` | POST | Ajout d'un employe | `employees.js` |
| `/api/employees/:id` | PUT | Modification employe | `employees.js` |
| `/api/employees/:id` | DELETE | Suppression employe | `employees.js` |
| `/api/employees/:id/invite` | POST | Envoi invitation par email | `employees.js` |

#### 9.2 Tables PostgreSQL

| Table | Description |
|-------|-------------|
| `users` | Comptes administrateurs |
| `cabinets` | Cabinets / entreprises |
| `employees` | Employes |
| `settings` | Parametres cabinet (JSONB) |
| `annonces` | Annonces et actualites |
| `documents` | Documents |

#### 9.3 Routes backend restantes a implementer

| Route | Description |
|-------|-------------|
| API Paie | CRUD etablissements, salaries, bulletins |
| API Comptabilite | CRUD factures, ecritures, tiers, articles |
| API Rapports | Endpoints calcul statistiques |
| API Documents | Upload/download fichiers (S3 ou local) |
| API Parametres | CRUD complet pour toutes les sous-sections |

---

## Composants partages

| Composant | Fichier | Usage |
|-----------|---------|-------|
| Icon | `src/dashboard/Icon.js` | Icones CSS (`cicon-*`) dans toute l'application |
| Toast | `src/components/Toast.js` | Notifications temporaires (succes, erreur, info) |
| CookieConsent | `src/components/CookieConsent.js` | Bandeau de consentement cookies |
| DsnPlaceholder | `src/paie/components/DsnPlaceholder.js` | Page placeholder reutilisable avec titre et breadcrumb |

## Hooks personnalises

| Hook | Fichier | Usage |
|------|---------|-------|
| useSettings | `src/hooks/useSettings.js` | Gestion des parametres du cabinet |

## Utilitaires

| Utilitaire | Fichier | Usage |
|------------|---------|-------|
| api | `src/utils/api.js` | Configuration URL de base API |
| avatarUtils | `src/utils/avatarUtils.js` | Generation couleurs et initiales avatars |
| dateUtils | `src/utils/dateUtils.js` | Formatage des dates |
| parseDsn | `src/paie/utils/parseDsn.js` | Parsing de fichiers DSN |
| calculPaie | `src/paie/utils/calculPaie.js` | Moteur de calcul bulletin |
| salarieData | `src/paie/data/salarieData.js` | Donnees formulaire salarie (16 etapes) |
| salarieValidation | `src/paie/components/salarieValidation.js` | Validation formulaire salarie |
| comptaData | `src/compta/comptaData.js` | Constantes et helpers comptabilite |

---

## Resume quantitatif

| Element | Nombre |
|---------|--------|
| Fichiers JavaScript frontend | ~317 |
| Fichiers CSS | ~73 |
| Fichiers backend | 9 |
| Modules principaux | 3 (RH, Paie, Compta) |
| Modules support | 4 (Rapports, Parametres, Aide, Auth) |
| Composants Paie | 59 (components/) + 12 (wizard/) + 36 (data/params/utils) |
| Composants Compta | 42 (components/) + 2 (racine) + 9 (css/) |
| Pages Paie mode app | 55+ routes dans PaieApp.js |
| Pages Compta sidebar | 42 composants avec sous-menus |
| Routes API implementees | 12 |
| Tables PostgreSQL | 6 |
| Collections d'aide | 10 |
| Fichiers telechargeables | 12 (public/etats/) |
| Taille build production | ~261 kB |

---

## Legende des statuts

| Statut | Signification |
|--------|---------------|
| **Implemente** | Fonctionnel cote frontend et backend |
| **Implemente (UI)** | Interface utilisateur presente, backend/logique metier a connecter |
| **Non implemente** | Fonctionnalite prevue mais pas encore developpee |

---

## Fonctionnalites globales restantes

| Categorie | Fonctionnalites |
|-----------|----------------|
| **Backend** | Routes API pour paie, compta, rapports, parametres complets |
| **Stockage** | Service de stockage fichiers (S3, Google Cloud Storage) |
| **Securite** | JWT/sessions, 2FA TOTP, rate limiting, CSRF protection |
| **Performance** | Pagination des listes, lazy loading, mise en cache |
| **Export** | Generation PDF (bulletins, factures, rapports), export Excel/CSV |
| **Notifications** | Notifications en temps reel (WebSocket), emails automatiques |
| **Internationalisation** | Support multi-langue (i18n) |
| **Tests** | Tests unitaires, tests d'integration, tests E2E |
| **CI/CD** | Pipeline de deploiement automatise |
| **Mobile** | Application mobile ou PWA responsive |
