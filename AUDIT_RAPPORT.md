# Rapport d'Audit - Application Product (HR)

**Date** : 17 février 2026
**Projet** : Plateforme de gestion comptable, fiscale, sociale et RH
**Répertoire** : `/home/christelle-mabika/mes_produits`

---

## Résumé

| Type de problème | Nombre | Sévérité |
|---|---|---|
| Handlers onClick vides | 2 | HAUTE |
| Modales qui ferment sans sauvegarder | 2 | CRITIQUE |
| Boutons d'édition sans onClick | 10 | HAUTE |
| Boutons de suppression sans onClick | 3 | HAUTE |
| Liens placeholder cassés (href="#...") | ~20 | MOYENNE |
| Texte anglais dans l'app française | 3 | MOYENNE |
| Composants sans useSettings | 12 | HAUTE |
| Données non-persistantes (hardcodées) | 3 | HAUTE |
| Sections profil employé non connectées | 5 | MOYENNE |

**Total : ~60 problèmes identifiés**

---

## 1. Handlers onClick vides

Boutons avec `onClick={() => {}}` qui ne font rien.

| Fichier | Ligne | Bouton | Problème |
|---|---|---|---|
| `src/dashboard/DocumentsPage.js` | 96 | "+ Générer à partir d'un modèle" | Handler vide |
| `src/dashboard/entreprise/DocumentsSection.js` | 73 | "+ Générer à partir d'un modèle" | Handler vide |

---

## 2. Modales qui ferment sans sauvegarder

Boutons de confirmation dans les modales qui exécutent uniquement `setShowModal(false)` sans appel API.

| Fichier | Ligne | Bouton | Problème |
|---|---|---|---|
| `src/dashboard/parametres/SettingsDonneesEmployes.js` | 72 | "Ajouter" | Ferme la modale sans sauvegarder |
| `src/dashboard/parametres/materiel/MaterielChampsPersonnalises.js` | 52 | "Ajouter" | Ferme la modale sans sauvegarder |

---

## 3. Boutons d'édition sans onClick

Boutons avec icône crayon (`cicon-pencil`) qui n'ont aucun handler.

| Fichier | Ligne | Contexte |
|---|---|---|
| `src/dashboard/parametres/donnees/DonneesOrganigramme.js` | 45 | Table organigramme |
| `src/dashboard/parametres/donnees/DonneesEvenementsFormation.js` | 36 | Table catégories formation |
| `src/dashboard/parametres/donnees/DonneesSituationsEmploi.js` | 54 | Table situations |
| `src/dashboard/parametres/donnees/DonneesFormation.js` | 96 | Table types de formation |
| `src/dashboard/parametres/donnees/DonneesFormation.js` | 116 | Table types de paiement |
| `src/dashboard/parametres/autorisations/AutorisationsRoles.js` | 47 | Table rôles |
| `src/dashboard/parametres/donnees/DonneesRemuneration.js` | 119 | Table types rémunération |
| `src/dashboard/parametres/donnees/DonneesRemuneration.js` | 146 | Table motifs rémunération |
| `src/dashboard/parametres/materiel/MaterielCategories.js` | 55 | Table catégories matériel |
| `src/dashboard/parametres/SettingsAnnonces.js` | 93 | Table sujets annonces |

---

## 4. Boutons de suppression sans onClick

Boutons avec icône corbeille (`cicon-trash`) qui n'ont aucun handler.

| Fichier | Ligne | Contexte |
|---|---|---|
| `src/dashboard/parametres/donnees/DonneesEvenementsFormation.js` | 37 | Table catégories |
| `src/dashboard/parametres/donnees/DonneesSituationsEmploi.js` | 55 | Table situations |
| `src/dashboard/parametres/SettingsAnnonces.js` | 94 | Table sujets annonces |

---

## 5. Liens placeholder cassés (href="#...")

Liens utilisant `href="#"` ou `href="#quelquechose"` qui ne mènent nulle part.

### Dashboard.js (lignes 339-346)
- `href="#logo"` - Logo
- `href="#info"` - Infos entreprise
- `href="#paie"` - Paie
- `href="#app"` - Application
- `href="#kb"` - Base de connaissances

### DocumentsPage.js (lignes 182-194)
- `href="#apercu"` - Aperçu
- `href="#user"` - Utilisateur
- `href="#partage"` - Partage
- `href="#statut"` - Statut

### rapports/JournauxAcces.js (lignes 13-27)
- `href="#details"` - Détails
- `href="#sessions"` - Sessions

### entreprise/EmployeeProfile.js (lignes 246-293)
- `href="#changements"` - Changements de situation d'emploi
- `href="#planifier"` - Planifier un changement
- `href="#equipes"` - Changements d'équipes
- `href="#planifier-equipe"` - Planifier changement d'équipe

---

## 6. Texte anglais dans l'application française

| Fichier | Ligne | Texte anglais | Correction française |
|---|---|---|---|
| `src/dashboard/parametres/donnees/DonneesEvenementsFormation.js` | 6-10 | "Employee handbook", "Mentoring", "Online course", "On-site training", "Seminar" | "Manuel de l'employé", "Mentorat", "Cours en ligne", "Formation sur site", "Séminaire" |
| `src/dashboard/parametres/SettingsGeneral.js` | 51 | "English" | "Anglais" |
| `src/dashboard/entreprise/SignDocumentWizard.js` | 344 | "Initials" | "Initiales" |

---

## 7. Composants paramètres sans hook useSettings

Ces composants sous `src/dashboard/parametres/` ne sont pas connectés à l'API via le hook `useSettings`. Leurs données sont hardcodées et ne sont pas persistées.

| Fichier | Statut actuel |
|---|---|
| `donnees/DonneesEvenementsFormation.js` | Données hardcodées, pas de persistance |
| `donnees/DonneesCategoriesEmploi.js` | Composant minimal, callback modale uniquement |
| `donnees/DonneesEmplacements.js` | Composant minimal, callback modale uniquement |
| `donnees/DonneesDocumentsTracables.js` | Composant presque vide |
| `donnees/DonneesModelesDocument.js` | Boutons d'ajout sans gestion de données |
| `donnees/DonneesChampsPersonnalises.js` | Boutons d'ajout sans gestion de données |
| `donnees/DonneesDiversite.js` | Composant informatif avec bouton d'ajout |
| `donnees/DonneesSituationsEmploi.js` | Données hardcodées (SITUATIONS_DEFAUT, REGIMES_DEFAUT) |
| `donnees/DonneesPostes.js` | UI placeholder |
| `donnees/DonneesDocuments.js` | Catégories hardcodées |
| `donnees/DonneesOrganigramme.js` | Reçoit employes en prop, pas d'édition |
| `donnees/DonneesEditionMasse.js` | Reçoit employes en prop, pas de sauvegarde |

---

## 8. Données non-persistantes (useState hardcodé)

Composants qui utilisent `useState` avec des données initiales hardcodées sans jamais les sauvegarder via API.

| Fichier | Lignes | Données concernées |
|---|---|---|
| `donnees/DonneesDocuments.js` | 4-8 | Tableau de catégories de documents |
| `donnees/DonneesEvenementsFormation.js` | 5-11 | Tableau de catégories de formation (en anglais) |
| `donnees/DonneesSituationsEmploi.js` | 3-13 | `SITUATIONS_DEFAUT` et `REGIMES_DEFAUT` |

---

## 9. Sections profil employé non connectées

Dans `src/dashboard/entreprise/EmployeeProfile.js` :

| Ligne | Élément | Problème |
|---|---|---|
| 194 | Bouton "+ Nouveau poste" | Pas de onClick - impossible d'ajouter un poste |
| 246 | Lien "Tous les changements de situation" | Lien cassé (`#changements`) |
| 247 | Lien "Planifier un changement" | Lien cassé (`#planifier`) |
| 292 | Lien "Tous les changements d'équipes" | Lien cassé (`#equipes`) |
| 293 | Lien "Planifier un changement d'équipe" | Lien cassé (`#planifier-equipe`) |

> **Note** : La sauvegarde des informations de base de l'employé fonctionne (`handleEnregistrer` ligne 52).

---

## Recommandations prioritaires

### Priorité CRITIQUE
1. **Corriger les modales** (SettingsDonneesEmployes.js:72, MaterielChampsPersonnalises.js:52) - Les boutons "Ajouter" doivent appeler l'API avant de fermer

### Priorité HAUTE
2. **Connecter les 12 composants** au hook `useSettings` pour la persistance des données
3. **Ajouter les handlers onClick** aux 10 boutons d'édition et 3 boutons de suppression
4. **Remplacer les handlers vides** dans DocumentsPage.js et DocumentsSection.js

### Priorité MOYENNE
5. **Traduire le texte anglais** en français (3 occurrences)
6. **Remplacer les liens href="#..."** par une navigation fonctionnelle ou des handlers onClick
7. **Connecter les sections profil employé** à l'API (postes, situations, équipes)

---

## Ce qui fonctionne correctement

- Authentification complète (inscription, connexion, OTP, mot de passe oublié, réinitialisation)
- Mode développement OTP (affichage du code quand SMTP non configuré)
- Infrastructure backend modulaire (routes/auth.js, employees.js, settings.js, annonces.js, documents.js)
- CRUD employés (ajout, modification, suppression, invitation)
- Persistance des paramètres via useSettings pour 15+ composants
- CRUD annonces (création, publication, suppression)
- CRUD documents (téléchargement de métadonnées, suppression)
- Navigation complète du dashboard avec sidebar et sous-menus
- Interface entièrement en français (sauf 3 exceptions notées)
- Table settings PostgreSQL avec JSONB pour stockage flexible
- Tables dédiées pour annonces et documents
