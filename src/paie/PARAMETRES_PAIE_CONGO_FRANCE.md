# Parametres Paie 2026 : Congo vs France

## Wizard Etablissement - Adaptations par pays

### Etapes communes (les deux pays)
| Etape | Contenu |
|-------|---------|
| Identite | Raison sociale, forme juridique, activite |
| Adresse | Numero, voie, complement, code postal, ville, pays |
| Banques | Designation, IBAN |
| Contacts | Nom, prenom, telephone, email, qualite |
| Paiement | Jour de paiement, mode de paiement |
| Planning | Jours ouvrables, heures par jour |

### Identite - Differences
| Champ | France | Congo |
|-------|--------|-------|
| Identifiant | SIRET (14 chiffres) | NUI (Numero Unique d'Identification) |
| APE | Oui (code NAF, ex: 6920Z, 4321A) | Non |
| Convention collective | 400+ conventions (code IDCC) | 16 conventions UNICONGO |

### Adresse - Differences
| Champ | France | Congo |
|-------|--------|-------|
| Code INSEE commune | Oui (ex: 94038) | Non |
| Code distribution etranger | Oui | Non |
| Departement | Oui (Region/Prefecture Congo non obligatoire) | Non |

---

## Constantes de reference 2026

### France (source kipaye)
| Parametre | Valeur |
|-----------|--------|
| SMIC horaire brut | 12,02 EUR |
| SMIC mensuel (35h) | 1 823,07 EUR (151,67h x 12,02) |
| SMIC annuel | 21 876,84 EUR |
| Heures legales mois | 151,67h |
| Heures legales semaine | 35h |
| PMSS (Plafond Mensuel SS) | 4 005 EUR (+2,04% vs 2025) |
| PASS (Plafond Annuel SS) | 48 060 EUR |
| 2 x PMSS | 8 010 EUR |
| 4 x PMSS (base chomage) | 16 020 EUR |
| 8 x PMSS (base T2/CET) | 32 040 EUR |
| PSS journalier | 185 EUR |
| PSS horaire | 24 EUR |
| PSS semaine | 924 EUR |
| PSS quinzaine | 2 003 EUR |
| PSS trimestre | 12 015 EUR |
| Plafond abattement CSG (4xPASS) | 192 240 EUR/an |
| Seuil RGDU (3 x SMIC mensuel) | 5 469,09 EUR/mois |
| Minimum Garanti (MG) | 4,25 EUR |

### Congo
| Parametre | Valeur |
|-----------|--------|
| SMIG mensuel | 90 000 FCFA |
| Heures legales mois | 173,33h |
| Heures legales semaine | 40h |
| Plafond CNSS PVID | 1 200 000 FCFA/mois |
| Plafond CNSS AF/AT | 600 000 FCFA/mois |

---

## Organismes sociaux

### France
| Organisme | Role |
|-----------|------|
| URSSAF | Securite sociale (maladie, vieillesse, AF, AT/MP, CSA, FNAL, CSG/CRDS) |
| France Travail | Assurance chomage, AGS |
| AGIRC-ARRCO | Retraite complementaire (T1, T2, CEG, CET) |
| APEC | Cadres uniquement |
| Prevoyance | IID cadres (minimum 1,50% patronal T1) |
| Mutuelle | Complementaire sante (obligatoire 50/50) |
| DGFIP | Prelevement a la source (PAS) |
| Caisse de conges payes | BTP et autres |

### Congo
| Organisme | Role |
|-----------|------|
| CNSS | Securite sociale (PVID, AF, AT) |
| ONEMO | Contribution chomage |
| Direction des Impots | ITS (Impot sur Traitements et Salaires) |

**A faire** : Quand pays = Congo, afficher CNSS + ONEMO + Direction des Impots.
Quand pays = France, afficher la liste complete (URSSAF, France Travail, AGIRC-ARRCO, etc.).

---

## Cotisations et Taux 2026

### France - Sante / URSSAF

| Branche | Salarial | Patronal | Base | Condition |
|---------|----------|----------|------|-----------|
| Maladie | 0% | **13,00%** | Brut total | Taux unique 2026 (suppression taux reduit 7%) |
| Regime local Alsace-Moselle | **1,30%** | 0% | Brut total | Uniquement regime local |
| Prevoyance IID cadres (minimum) | 0% | **1,50%** | Brut plafonne T1 | Cadres uniquement |
| Mutuelle | **~2,01%** | **~2,01%** | PMSS | Partage 50/50 minimum |
| AT/MP | 0% | **Variable** | Brut total | Taux notifie CARSAT |

### France - Retraite base

| Branche | Salarial | Patronal | Base |
|---------|----------|----------|------|
| Vieillesse plafonnee | **6,90%** | **8,55%** | min(brut ; PMSS = 4 005) |
| Vieillesse deplafonnee | **0,40%** | **2,11%** | Brut total |

Note : vieillesse deplafonnee patronale passe de 2,02% a **2,11%** en 2026 (+0,09 pt).

### France - Retraite complementaire AGIRC-ARRCO

| Cotisation | Base | Salarial | Patronal | Total |
|------------|------|----------|----------|-------|
| RC T1 | 0 a PMSS | **3,15%** | **4,72%** | 7,87% |
| CEG T1 | 0 a PMSS | **0,86%** | **1,29%** | 2,15% |
| **Total T1** | | **4,01%** | **6,01%** | **10,02%** |
| RC T2 | PMSS a 8xPMSS | **8,64%** | **12,95%** | 21,59% |
| CEG T2 | Tranche 2 | **1,08%** | **1,62%** | 2,70% |
| **Total T2** | | **9,72%** | **14,57%** | **24,29%** |
| CET | 0 a 8xPMSS si brut>PMSS | **0,14%** | **0,21%** | 0,35% |
| APEC (cadres) | 0 a 4xPMSS | **0,024%** | **0,036%** | 0,06% |

Taux AGIRC-ARRCO **inchanges** en 2026.

### France - Famille

| Branche | Salarial | Patronal | Base |
|---------|----------|----------|------|
| Allocations familiales | 0% | **5,25%** | Brut total |

Note : taux reduit AF 3,45% **supprime** depuis 01/01/2026 (LFSS 2026, art.8). Taux unique 5,25%.

### France - Chomage / AGS / APEC

| Branche | Salarial | Patronal | Base | Condition |
|---------|----------|----------|------|-----------|
| Chomage | 0% | **4,05%** | min(brut ; 4xPMSS = 16 020) | Depuis 01/05/2025 |
| AGS | 0% | **0,25%** | min(brut ; 4xPMSS) | |
| APEC | **0,024%** | **0,036%** | min(brut ; 4xPMSS) | Cadres uniquement |

### France - CSG / CRDS

| Contribution | Taux | Deductibilite |
|--------------|------|---------------|
| CSG deductible | **6,80%** | Deductible du revenu imposable |
| CSG non deductible | **2,40%** | Non deductible |
| CRDS | **0,50%** | Non deductible |
| **Total** | **9,70%** | 6,80% deductible + 2,90% non deductible |

Base CSG = 98,25% du brut (abattement 1,75% pour frais professionnels) + part patronale mutuelle + part patronale prevoyance.
Plafond abattement : 4 x PASS = 192 240 EUR/an.

### France - Autres cotisations patronales

| Branche | Patronal | Base | Condition |
|---------|----------|------|-----------|
| FNAL | **0,10%** | Brut plafonne | < 50 salaries |
| FNAL | **0,50%** | Brut total | >= 50 salaries |
| CSA (Contribution Solidarite Autonomie) | **0,30%** | Brut total | Tous |
| Taxe d'apprentissage | **0,68%** | Brut total | 0,44+0,09+0,15 |
| CFP Formation pro | **0,55%** | Brut total | < 11 salaries |
| CFP Formation pro | **1,00%** | Brut total | >= 11 salaries |
| Versement mobilite | Variable | Brut total | >= 11 sal., selon zone |
| Dialogue social | **0,016%** | Brut total | |

### France - Taux speciaux

| Element | Taux | Note |
|---------|------|------|
| Contribution rupture conventionnelle | **40%** | Depuis 01/01/2026 (etait 30% en 2025) |
| Forfait social (prevoyance/sante) | **8%** | >= 11 salaries |
| Forfait social (participation, interessement) | **20%** | |
| Cotisation penibilite C2P | **0,01%** patronal | |
| Reduction salariale HS | **11,31%** | Art. L241-17 CSS |
| Deduction TEPA patronale (< 20 sal.) | 1,50 EUR/h | |
| Deduction TEPA patronale (>= 20 sal.) | 0,50 EUR/h | |

### France - AT/MP (exemples)
| Secteur | Code risque | Taux |
|---------|------------|------|
| Cabinets comptables (IDCC 0787) | 621AA | **1,10%** |
| BTP Electricite (IDCC 1597) | 453AF | **3,77%** |
| Defaut schema | — | **1,54%** |
| Taux moyen national 2026 | — | **2,08%** |
| Plafond AT/MP dans RGDU | — | **0,46%** |

### France - DFS (Deduction Forfaitaire Specifique)
| Secteur | Taux DFS |
|---------|----------|
| BTP | **8%** |
| Proprete | **5%** |
| Transport routier marchandises | **18%** |
| Aviation civile | **27%** |
| Journalisme / Presse | **26%** |
| VRP | **26%** |
| Casinos et cercles de jeux | **6%** |
| Spectacle vivant / enregistre | **10%** |

---

### Congo - CNSS
| Branche | Salarial | Patronal | Plafond mensuel |
|---------|----------|----------|-----------------|
| PVID (retraite) | 4,00% | 8,00% | 1 200 000 FCFA |
| Allocations familiales | 0% | 10,03% | 600 000 FCFA |
| Accident du Travail | 0% | 2,25% | 600 000 FCFA |
| TUS CNSS | 0% | 3,375% | Sans plafond |
| **Total** | **4,00%** | **23,655%** | |

### Congo - ONEMO
| Branche | Salarial | Patronal | Plafond |
|---------|----------|----------|---------|
| Contribution chomage | 1,00% | 2,00% | Sans plafond |

### Congo - Taxes annexes
| Taxe | Type | Montant/Taux | Retenue |
|------|------|--------------|---------|
| TUS Impot | % | 4,125% du brut | Employeur |
| TOL (Taxe sur Occupation des Locaux) | Forfait | 5 000 / 1 000 FCFA | Salarie |
| CAMU | % | 0,5% sur exces 500 000 | Salarie |
| Taxe regionale | Forfait | 2 400 FCFA | Salarie |

### Congo - ITS 2026 (Impot sur Traitements et Salaires)
| Tranche annuelle | Taux |
|------------------|------|
| 0 - 615 000 | Forfait 1 200 FCFA |
| 615 001 - 1 500 000 | 10% |
| 1 500 001 - 3 500 000 | 15% |
| 3 500 001 - 5 000 000 | 20% |
| > 5 000 000 | 30% |

---

## RGDU 2026 (Reduction Generale Degressive Unique) - France uniquement

Remplace la reduction Fillon. Decret n2025-1446 du 31/12/2025.

### Parametres
| Parametre | Valeur |
|-----------|--------|
| Tmin (plancher exoneration) | **0,0200** (2%) |
| Exposant P | **1,75** |
| Facteur d'echelle | **0,5** |
| Seuil eligibilite | **3 x SMIC** |
| Plafond AT/MP dans T | 0,49% |
| Plafond IRC imputable | 6,01% |

### Tmax par taille d'entreprise
| Parametre | < 50 salaries (FNAL 0,10%) | >= 50 salaries (FNAL 0,50%) |
|-----------|---------------------------|----------------------------|
| Tdelta | 0,3781 | 0,3821 |
| Tmax (coeffMax) | **0,3981** | **0,4021** |

### Formule
```
C = Tmin + (Tdelta x [(1/2) x (3 x SMIC_ajuste / Remuneration_brute - 1)]^1.75)
C plafonne a Tmax
C = 0 si Remuneration >= 3 x SMIC

Montant RGDU = C x Remuneration_brute_mensuelle

Imputation :
  Part IRC = min(0.0601 / Tmax x C, 0.0601) x remuneration
  Part URSSAF = RGDU total - Part IRC
```

### Comparaison Fillon vs RGDU
| Critere | Fillon (avant 2026) | RGDU (2026) |
|---------|---------------------|-------------|
| coeffMax < 50 sal. | 0,3194 | **0,3981** |
| coeffMax >= 50 sal. | 0,3234 | **0,4021** |
| Point de sortie | 1,6 x SMIC | **3 x SMIC** |
| Formule | Lineaire | **Non lineaire (exposant 1,75)** |

---

## Heures supplementaires

### Congo (Code du Travail)
| Tranche | Majoration |
|---------|------------|
| 41e-48e heure (jour) | +15% |
| > 48h (jour) | +30% |
| Nuit (jours ouvrables) | +60% |
| Dimanche/Ferie (jour) | +100% |
| Dimanche/Ferie (nuit) | +110% |
| **Heures legales semaine** | **40h** |
| **Heures legales mois** | **173,33h** |

### France (Code du Travail)
| Tranche | Majoration |
|---------|------------|
| 36e-43e heure | +25% |
| > 43h | +50% |
| **Heures legales semaine** | **35h** |
| **Heures legales mois** | **151,67h** |
| Contingent annuel | **220h** |
| Plafond exoneration IR | **7 500 EUR nets/an** |
| Reduction salariale | **11,31%** |

---

## Conventions collectives

### Congo - 16 conventions UNICONGO
1. Agriculture-Elevage-Foret
2. Auxiliaires de Transports
3. Banque-Assurances
4. Batiment-TP
5. Commerce
6. Compagnies Aeriennes
7. Entreprises Forestieres
8. Industrie-Metallurgie
9. Hotellerie
10. Marine Peche
11. Personnel Domestique
12. Prospection Miniere
13. Hydrocarbures
14. Services Petroliers
15. TIC
16. Telecommunication-Numerique

### France - Principales (code IDCC)
| IDCC | Convention | Secteur |
|------|-----------|---------|
| 0787 | Experts-comptables et commissaires aux comptes | Services pro |
| 1486 | Bureaux d'etudes techniques (Syntec) | Services pro |
| 2098 | Prestataires de services tertiaire | Services pro |
| 2216 | Commerce de detail alimentaire | Commerce |
| 0573 | Commerce de gros | Commerce |
| 1596 | Batiment ouvriers (<= 10 sal.) | BTP |
| 1597 | Batiment ouvriers (> 10 sal.) | BTP |
| 1979 | Hotels, cafes, restaurants (HCR) | Hotellerie |
| 3248 | Metallurgie | Industrie |
| 0016 | Transport routier | Transport |
| 2120 | Banque | Finance |
| 0086 | Publicite | Services |
| 1527 | Immobilier | Immobilier |
| 2264 | Hospitalisation privee | Sante |
| 0413 | Hebergement medico-social | Sante |
| 2596 | Coiffure et soins de beaute | Services |
| 3043 | Proprete | Proprete-Securite |
| 2691 | Enseignement prive independant | Enseignement |

(400+ conventions au total)

---

## DSN (Declaration Sociale Nominative) - France uniquement

Norme : **NEODeS CT2026.1.2 (P26V01)**

### Blocs principaux
| Bloc | Code | Cardinalite |
|------|------|-------------|
| Entreprise | S21.G00.06 | 1 par declaration |
| Etablissement | S21.G00.11 | 1..N par entreprise |
| Individu | S21.G00.30 | 1..N par etablissement |
| Contrat | S21.G00.40 | 1..N par individu |
| Remuneration | S21.G00.51 | 1..N par contrat |
| Versement individu (PAS) | S21.G00.50 | 1..N par individu |
| Bordereau cotisation CTP | S21.G00.22 | 1..N par etablissement |
| Cotisation individuelle | S21.G00.81 | 0..N par contrat |

### CTP principaux (Codes Type de Personnel)
| CTP | Libelle | Pat % | Sal % |
|-----|---------|-------|-------|
| 100 | RG cas general plafonne | 8,55 | 6,90 |
| 100 | RG cas general deplafonne | — | — |
| 236 | FNAL plafonne (< 50 sal.) | 0,10 | — |
| 332 | FNAL deplafonne (>= 50 sal.) | 0,50 | — |
| 260 | CSG-CRDS | — | 9,70 |
| 772 | Assurance chomage | 4,05 | — |
| 937 | AGS | 0,20 | — |
| 900 | Versement mobilite | — | — |
| 027 | Contribution dialogue social | 0,016 | — |
| 971 | Formation pro (>= 11 sal.) | 1,00 | — |
| 959 | Formation pro (< 11 sal.) | 0,55 | — |
| 992 | Taxe apprentissage part principale | 0,59 | — |
| 668 | Reduction generale URSSAF | — | — |
| 671 | Reduction generale chomage | — | — |
| 003 | Deduction heures supplementaires | — | — |
| 381 | Cotisation Alsace-Moselle | — | 1,30 |

### Codes statut conventionnel (S21.G00.40.002)
| Code | Libelle |
|------|---------|
| 03 | Cadre dirigeant |
| 04 | Autres cadres |
| 05 | Profession intermediaire (technicien, AM) |
| 06 | Employe administratif, de commerce |
| 07 | Ouvriers qualifies et non qualifies |

### Statut categoriel RC (S21.G00.40.003)
| Code | Libelle |
|------|---------|
| 01 | Cadre (article 4 et 4bis) |
| 02 | Extension cadre pour retraite complementaire |
| 04 | Non cadre |

### Nature du contrat (S21.G00.40.007)
| Code | Libelle |
|------|---------|
| 01 | CDI droit prive |
| 02 | CDD droit prive |
| 07 | CDI intermittent |
| 29 | Convention de stage |
| 80 | Mandat social |

---

## PAS (Prelevement A la Source) - France uniquement

### Grille taux neutre metropole (janvier 2026)
Taux : 0%, 0.5%, 1.3%, 2.1%, 2.9%, 3.5%, 4.1%, 5.3%, 7.5%, 9.9%, 11.9%, 13.8%, 15.8%, 17.9%, 20%, 24%, 28%, 33%, 38%, 43%

Plafonds mensuels net imposable : 1620, 1683, 1791, 1911, 2042, 2151, 2294, 2714, 3107, 3539, 3983, 4648, 5574, 6974, 8711, 12091, 16376, 25706, 55062, infini

3 zones (metropole, DOM1, DOM2) x 2 periodes (janvier-avril / mai-avril).

---

## Indemnites et forfaits - France 2026

| Element | Montant |
|---------|---------|
| Forfait nourriture general URSSAF | 5,50 EUR/repas |
| Forfait nourriture MG (HCR/BTP) | 4,25 EUR/repas |
| Seuil participation repas (exo) | 2,75 EUR |
| Panier hors locaux sans restaurant | 10,40 EUR/repas |
| Indemnite repas transport deplacement | 21,40 EUR |
| Nuitee grand deplacement Paris/92/93/94 | 76,60 EUR |
| Nuitee grand deplacement province | 56,80 EUR |
| Indemnite panier BTP chantier | 7,50 EUR/repas |
| Gratification stagiaire | 4,50 EUR/h |

---

## Exemples etablissements (test kipaye)

### DUVAL & ASSOCIES SARL - Services
| Parametre | Valeur |
|-----------|--------|
| SIRET | 73282932000074 |
| Code NAF | 6920Z |
| Convention | IDCC 0787 (Cabinets comptables) |
| Effectif | 12 salaries |
| Code risque AT | 621AA |
| Taux AT/MP | **1,10%** |
| Taux mutuelle sal. | 1,50% |
| Taux mutuelle pat. | 2,50% |
| Base mutuelle | PMSS |
| Prevoyance cadre pat. | 1,50% (base T1) |
| CFP | 1,00% (>= 11 sal.) |
| FNAL | 0,10% plafonne (< 50) |
| DFS | Aucune |

### SARL OULYOU - BTP Electricite
| Parametre | Valeur |
|-----------|--------|
| SIRET | 52923695200014 |
| Code NAF | 4321A |
| Convention | IDCC 1597 (Batiment ouvriers >10 sal.) |
| Effectif | 5 salaries |
| Code risque AT | 453AF |
| Taux AT/MP | **3,77%** |
| DFS BTP | **8,00%** |
| Versement mobilite | 1,28% |
| FNAL | 0,10% plafonne (< 50) |
| Code INSEE commune | 94038 (L'Hay-les-Roses) |

---

## Apprentis - France 2026

| Parametre | Contrats avant 01/03/2025 | Contrats apres 01/03/2025 |
|-----------|--------------------------|--------------------------|
| Seuil exoneration cotisations sal. | 79% du SMIC (1 440,19 EUR) | 50% du SMIC (911,52 EUR) |
| Exoneration IR | Jusqu'a 1 SMIC annuel | Jusqu'a 1 SMIC annuel |

---

## Etapes wizard : ce qui change selon le pays

### Taux (etape 7)
| France | Congo |
|--------|-------|
| Taux AT/MP (variable par risque) | Taux AT CNSS fixe (2,25%) |
| Taux retraite apprenti | Non applicable |

### Parametres (etape 8)
| Section | France | Congo |
|---------|--------|-------|
| Planning | 35h/semaine, 7h/jour | 40h/semaine, 8h/jour |
| DSN | Oui (obligatoire, norme NEODeS) | **Non** (pas de DSN au Congo) |
| Paiement | SEPA, ISO 20022 | Virement local, especes |
| Formation pro | OPCA, CPF (0,55% ou 1,00%) | Non applicable |
| Taxe apprentissage | Oui (0,68%) | Non |
| Conges payes declaratifs | Oui | Non |
| Chomage bonus/malus | Oui | Non |

### Specificites (etape 10)
| France | Congo |
|--------|-------|
| 17 sections accordeon (MSA, BTP, etc.) | **A simplifier** : Effectifs, heures sup Congo, taux CNSS |

### Retraite et Prevoyance (etape 9)
| France | Congo |
|--------|-------|
| AGIRC-ARRCO (T1/T2/CEG/CET) + prevoyance | **CNSS uniquement** (PVID = retraite) |

### Service de sante (etape 11)
| France | Congo |
|--------|-------|
| Service interne (MT999) / externe | Non obligatoire |

---

## Resume : ce qu'il faut masquer pour le Congo

### Etapes a masquer completement
- **DSN** (section dans Parametres)
- **Taxe d'apprentissage** (section dans Parametres)
- **Formation professionnelle OPCA** (section dans Parametres)
- **Conges payes declaratifs** (section dans Parametres)
- **Chomage bonus/malus** (section dans Parametres)
- **Service de sante** (etape complete)
- **Specificites** (remplacer par version Congo simplifiee)
- **RGDU** (reduction generale - France uniquement)
- **PAS** (prelevement a la source - France uniquement)

### Champs a adapter
- SIRET → NUI
- APE → Masquer
- Code INSEE → Masquer
- Code distribution etranger → Masquer
- Convention collective → Liste UNICONGO (16 conventions)
- Organismes → CNSS + ONEMO + Direction des Impots
- Planning → 40h/semaine, 8h/jour
- Paiement → Retirer norme SEPA
- Devise → XAF (FCFA) au lieu de EUR

### Etapes a ajouter pour le Congo
- **Taux CNSS** (PVID, AF, AT, TUS) avec plafonds
- **Taux ONEMO** (contribution chomage)
- **Taxes annexes** (TUS Impot, TOL, CAMU, Taxe regionale)
- **Heures supplementaires** (majorations Congo)
- **ITS 2026** (bareme fiscal)
