# Traçabilité Exacte — Cours de Jean Potage → Questions du Jeu THALES CPO QUEST

Ce document référence, pour **chacune des 12 questions** des 4 Packs du jeu (`public/js/gameData.js`), **le(s) fichier(s) PDF exact(s)** du dossier `documentation/` et **la partie précise du cours** (modèle, formule, section, slide ou étude de cas) qui a servi à la concevoir.

---

## 🛡️ Pack 1 — Risques & Souveraineté (`risques`)

### Question `r1` — *Puce FPGA bloquée sur nos radars*
- **Notion testée** : Risques exogènes (ITAR / géopolitique), **SRL (*Supplier Readiness Level*)**, matrice de **Farmer (1–20)**, modération par le **coefficient de maturité $C_m = 1{,}5 - M/100$**, et **dual-sourcing Δ2**.
- **Sources exactes dans `documentation/`** :
  1. `Chapitre 7 Gestion des risques Achats _ Jean Potage Release n°2 juillet 2026.pdf` — **Typologie IRMM** (risques exogènes intrinsèques : *SRL* créé par J. Potage ; risques exogènes extrinsèques : *géopolitiques / embargos / pénuries*), **Matrice de Farmer Fig. 4 & 5** (Criticité `8 à 16` = *Inacceptable / Task Force*), et **Mutualisation Aerospace (BoostAerospace / SPACE Aero)**.
  2. `Proto n°12 le dimanche 30 nov complet nominatif  et sans biodata.pdf` (*IPSERA 2026 — Maturity as a Driver of Purchasing Risk Management*) — **Formule du coefficient de maturité** $R = (P \times I) \times C_m$ avec $C_m = 1{,}5 - \frac{M}{100}$.

### Question `r2` — *Rançongiciel chez un sous-traitant*
- **Notion testée** : Risques Cyber transversaux (10 menaces dont rançongiciel), **4 zones sensibles** (accès SI/PLM), normes **ISO 27005 / ISO 27036**, qualification **Aircyber (Bronze / Silver / Gold)** et formule d'exposition cyber.
- **Sources exactes dans `documentation/`** :
  1. `Proto n°12 le dimanche 30 nov complet nominatif  et sans biodata.pdf` (pp. 9–10) — **Équation d'exposition au risque cyber** $\text{Cyber Risk Exposure} = C \times \frac{1}{M_f} \times \frac{1}{M_s}$ et **matrice croisée Maturité Achats × Maturité Cyber**.
  2. `Chapitre 7 Gestion des risques Achats _ Jean Potage Release n°2 juillet 2026.pdf` — **Tableau 6 (10 menaces cyber)**, **4 zones sensibles** (données, fournisseurs connectés au SI, outils achats, SaaS), **ISO 27000/27005/27036**, et **Aircyber** (filière GIFAS).

### Question `r3` — *Sous-traitant Satellites en difficulté*
- **Notion testée** : Risque exogène intrinsèque d'**instabilité financière fournisseur**, respect des **délais de paiement (Loi LME)**, interdiction des **36 mauvaises pratiques**, et préservation du **Label RFAR**.
- **Sources exactes dans `documentation/`** :
  1. `Chapitre 7 Gestion des risques Achats _ Jean Potage Release n°2 juillet 2026.pdf` — **Risques exogènes intrinsèques #1 (Instabilité financière / cessation d'activité)** et **#3 (RSE / Label RFAR)**.
  2. `J Potage Campus Redon 2024-10/M3 De 5 REX à 4 modèles 37 s/B Doc en stock/36_mauvaises_pratiques.pdf` — **Pratique #13** (non-paiement de fournitures réceptionnées sans réserve) et **Pratique #23** (non-respect des délais de paiement LME, art. L. 441-6).

---

## ⚙️ Pack 2 — Performance & Digital (`digital`)

### Question `d1` — *Dilemme TDHA : +30 % de temps libéré*
- **Notion testée** : **Business Case TDHA** (Option 1 : réduire 30 % d'ETP vs Option 2 : **réallouer la bande passante vers Δ2 Confiance, Δ1 Croissance & Data Lake**, 1,5× plus rentable), architecture **3 briques ERP + PLM + S2C** (sans laquelle 80 % de l'apport est perdu), et effet **« Open Bar »** des marketplaces.
- **Sources exactes dans `documentation/`** :
  1. `J Potage Campus Redon 2024-10/M6 Pilotage de la TDHA/B Doc en stock/Publications texte/2022-09-19 Business case de la digitalisation des achats _ le cas d_une ETI v3b.pdf` — **Comparaison chiffrée Option 1 (2,41 M€ / -6 ETP) vs Option 2 (3,58 M€, 1,5× plus rentable + 3 effets d'aubaine)**.
  2. `EHA13articleavecJean.pdf` & `M6 Pilotage de la TDHA/A Slides prof/Module 6-1  Pilotage de la TDHA 54s.pdf` — **Répartition 36 % amont / 64 % aval**, **3 briques ERP + PLM + Plateforme Achats**, **Plateformisation / méta-fournisseurs** et **effet « Open Bar »**.

### Question `d2` — *Déployer l’IA dans les Achats Thales*
- **Notion testée** : **Intelligence Hybride (*Human + AI*)**, **3 niveaux d'autonomie IA** (*Augmentation / Automation / Autonomization*), **transparence algorithmique**, **cycle du Hype de Gartner**, et passage au stade **DRF**.
- **Sources exactes dans `documentation/`** :
  1. `IPSERA 2026 A Delphi Study on AI in Procurement - Lia Picoli.pdf` — **Concept d'Intelligence Hybride**, **3 niveaux d'autonomie IA**, cartographie sur les **7 étapes d'achat (Van Weele)**, et défis majeurs (**qualité des données**, **compétences**, **transparence algorithmique**).
  2. `J Potage Campus Redon 2024-10/M6 Pilotage de la TDHA/A Slides prof/Module 6-1  Pilotage de la TDHA 54s.pdf` — **Cycle du Hype de Gartner** (« remplacer les acheteurs par des robots ») et **Data Lake Achats**.

### Question `d3` — *Maillon faible dans la matrice PIMM©*
- **Notion testée** : **Règle éliminatoire PIMM©** ($\text{Maturité Globale} = \min(\text{KPA}_1 \dots \text{KPA}_8)$), **3 sous-matrices PIMM** (Pratiques 60 %, Moyens 30 %, Parties Prenantes Internes 10 %), **profils diagnostiques** (*Assertive* = achats isolés), et **« Malédiction des 70 % »**.
- **Sources exactes dans `documentation/`** :
  1. `J Potage Campus Redon 2024-10/M5 Pilotage de la performance achats/B Doc en stock/2011-09 Profession Achats J Potage article  PIMM.pdf` & `2018  Logistique & Management Managing procurement value creation with a maturity model.pdf` — **Matrice PIMM 5×8**, **règle éliminatoire $\min(\text{KPA})$**, et **profils *Frequent / Assertive / Insufficient Pupil***.
  2. `J Potage Campus Redon 2024-10/M6 Pilotage de la TDHA/B Doc en stock/Excellence HA n° 13 sur la TDHA/2021-06-01 excellence HA n°13 dif.pdf` — **« Malédiction des 70 % »** (M. Philippart : 70 % des échecs digitaux liés au pilotage/humain vs 30 % à la techno).

---

## 🤝 Pack 3 — SRM PRIME© & RSE (`srm`)

### Question `s1` — *Pression -8 % du DAF & 36 Mauvaises Pratiques*
- **Notion testée** : **Pyramide 3C / 3Δ** (Δ3 Compétitivité 5 %×M, Δ2 Confiance 12 %×M, Δ1 Croissance), **cercle vicieux du *Cost Killer***, **3 scénarios d'évolution** (*Cost Killer forever / Tambourine Man / DRF*), et **36 mauvaises pratiques (Volot)**.
- **Sources exactes dans `documentation/`** :
  1. `J Potage Campus Redon 2024-10/M5 Pilotage de la performance achats/B Doc en stock/2016-01 excellence HA n°6 J Potage De Cost Killer à Business Partner Modèles et outils pour praticiens.pdf` — **Les 3 scénarios d'évolution** et **étalonnage PACT (5 %) / COMPACT (12 %)**.
  2. `J Potage Campus Redon 2024-10/M3 De 5 REX à 4 modèles 37 s/B Doc en stock/36_mauvaises_pratiques.pdf` — **Pratiques #23 (LME)**, **#28 (avoir d'office)** et **#36 (*quick saving* sans contrepartie)**.
  3. `J Potage Campus Redon 2024-10/M10 Le dilemme achats en SRM de co-innovation/A Slides prof/Module 10 Le dilemme achats en SRM de co-innovation 9s.pdf` — **Cercle vicieux du *cost killer*** (attrition marge → baisse R&D fournisseur).

### Question `s2` — *Bruit sur la ligne SRM (PRIME©)*
- **Notion testée** : **Modèle PRIME© en 6 couches** (notamment Couche 4 *Communication* et Couche 5 *Politique*), **évaluation croisée Client/Fournisseur** (« bruit sur la ligne du SRM »), passage du modèle **« Papillon »** au modèle **« Losange »** (*SKAM + RACI + DirCom Fournisseurs*), et **2e asymétrie (by-pass des prescripteurs)**.
- **Sources exactes dans `documentation/`** :
  1. `J Potage Campus Redon 2024-10/M8 Pilotage SRM avec  PRIME/A Slides prof/Module 8 Pilotage SRM avec  PRIME  43s.pdf` & `2010-03-01 PRIME Modèle de SRM le concept  Profession Achats  J Potage.pdf` — **6 couches PRIME©**, **évaluation croisée en radar 1–5**, **« bruit sur la ligne du SRM »**, rôle **« DirCom Fournisseurs »**, et **RACI**.
  2. `J Potage Campus Redon 2024-10/M7 Une fonction interrelationnelle/A Slides prof/Module 7 Une fonction interrelationnelle 15s.pdf` — **Axe B : Passage de 1-à-1 à N-à-N** et **2e asymétrie (by-pass des achats)**.

### Question `s3` — *Décarbonation Scope 3 sur nos Satellites*
- **Notion testée** : **Couche 6 de PRIME© (Valeurs & RSE comme socle)**, **E-réputation / *Name and Shame***, **ISO 26000 / CSRD**, programme Thales **GERIS** et **Label RFAR**.
- **Sources exactes dans `documentation/`** :
  1. `J Potage Campus Redon 2024-10/M8 Pilotage SRM avec  PRIME/A Slides prof/Module 8 Pilotage SRM avec  PRIME  43s.pdf` — **Couche 6 (Valeurs)** : RSE comme socle pilotant la relation « par le haut », agences extra-financières.
  2. `Chapitre 7 Gestion des risques Achats _ Jean Potage Release n°2 juillet 2026.pdf` — **Risque RSE (ISO 26000, *Name and Shame*, Label RFAR)**.
  3. `J Potage Campus Redon 2024-10/M13 Benchmarking industriel en SRM de co-innovation/A Slides prof/Module 13 Benchmarking industriel en SRM de co-innovation 11s.pdf` — **Cas Thales : programme GERIS** (*Relations Fournisseurs Responsables*).

---

## 🚀 Pack 4 — Co-Innovation & Startups (`innovation`)

### Question `i1` — *9 Startups bloquées à Cyber@STATION F*
- **Notion testée** : **Effet Kerberos (Cerbère)**, programme Thales **Cyber@STATION F**, **POC de 3 à 6 mois orienté déploiement** (éviter les POC « vitrine » et la « vallée de la mort »), procédures **Fast-Track** (modèle Michelin Innovation Lab), et **dilemme de Clayton Christensen**.
- **Sources exactes dans `documentation/`** :
  1. `J Potage Campus Redon 2024-10/M10 Le dilemme achats en SRM de co-innovation/A Slides prof/Module 10 Le dilemme achats en SRM de co-innovation 9s.pdf` — **Effet Kerberos** face aux startups/PME.
  2. `J Potage Campus Redon 2024-10/M12 Dix pratiques clés en SRM de co-innovation/B Doc en stock/Thales accueille 9 start-ups dans son programme Cyber@STATION F _ Thales Group.pdf` — **9 startups Cybersécurité sur 6 mois chez Thales Digital Factory**.
  3. `M12 / B Doc en stock/Bpifrance favorise la relation entre start-up et grands groupes.pdf` & `Michelin innovation lab.pdf` — **POC idéal 3–6 mois**, **procédure Fast-Track**, et **vallée de la mort**.
  4. `M11 Focus sur 5 particularités du SRM de co-innovation/A Slides prof/Module 11 Focus sur 5 particularités du SRM de co-innovation 34s.pdf` — **Particularité #2 : Clayton Christensen (*The Innovator's Dilemma*)**.

### Question `i2` — *Bataille sur la Propriété Intellectuelle*
- **Notion testée** : **Pratique clé #8 (M12)**, **Guide Bourget 2013 (GIFAS)**, **Check-list PI en 11 points**, séparation stricte **Background IP vs Foreground IP**, et **4 mauvaises pratiques spécifiques en Δ1**.
- **Sources exactes dans `documentation/`** :
  1. `J Potage Campus Redon 2024-10/M12 Dix pratiques clés en SRM de co-innovation/A Slides prof/Module 12 Dix pratiques clés en SRM de co-innovation 28s.pdf` — **Pratique #8 : Établir des relations contractuelles équilibrées**.
  2. `J Potage Campus Redon 2024-10/M12 Dix pratiques clés en SRM de co-innovation/B Doc en stock/Bonnes Pratiques JP pour Bourget 2013.pdf` — **Définitions Background IP / Foreground IP** et **Check-list PI en 11 points**.
  3. `J Potage Campus Redon 2024-10/M3 De 5 REX à 4 modèles 37 s/B Doc en stock/2016-03-21 ICTIC Slovakia New_models_for_Purchasing_Management J Potage.pdf` — **4 mauvaises pratiques Δ1** (dont clauses d'exclusivité abusives sur la PI).

### Question `i3` — *Technologie prometteuse mais non industrielle*
- **Notion testée** : **Pratique clé #10 (M12)**, alignement **TRL (1–9) & SRL (*Supplier Readiness Level*)**, et **4 architectures de « Gates » Achats** (dont les **2 Gates initiales** en innovation ouverte/de rupture : *Go Innovation Selection* → *TRL & SRL Roadmap Approval*).
- **Sources exactes dans `documentation/`** :
  1. `J Potage Campus Redon 2024-10/M12 Dix pratiques clés en SRM de co-innovation/A Slides prof/Module 12 Dix pratiques clés en SRM de co-innovation 28s.pdf` — **Mission III / Pratique #10 : Ajouter les « gates » achats appropriées (4 architectures de gates + règle d'or TRL/SRL)**.
  2. `M12 / B Doc en stock/Lien vidéo TRL n°1.pdf` & `Lien vidéo TRL n°2.pdf` — **Échelle TRL 1 à 9** couplée au **SRL**.
