# Thales Procurement Lab — Simulation Monde Multi-Agents

> **Direction des Achats Groupe — Thales Group**  
> **Chief Procurement Officer (CPO) : Jean Potage**  
> Programme stratégique : **« Ambition Achats 2027 »**

---

## 1. Vision du CPO — Jean Potage

Dans un groupe technologique souverain tel que **Thales** (Défense & Sécurité, Aérospatiale, Cyber & Digital), la fonction Achats ne peut plus se limiter à la négociation tarifaire. Elle doit piloter simultanément :
- la **performance économique (TCO & Savings P&L)**,
- la **résilience et la souveraineté de la chaîne d'approvisionnement** (mono-source, ITAR, Export Control, NIS2),
- la **décarbonation Scope 3 et la conformité CSRD / Devoir de Vigilance**,
- l'**excellence opérationnelle Procure-to-Pay (P2P)**,
- et l'**accélération de la co-innovation** avec l'écosystème PME/ETI et startups deeptech européennes.

Ce projet met en œuvre une **simulation monde interactive multi-agents** permettant de visualiser en temps réel comment **7 agents IA spécialisés** collaborent, détectent les risques, confrontent leurs priorités et escaladent les arbitrages stratégiques vers **Jean Potage (CPO)** afin de mesurer et d'élever la maturité Achats du Groupe.

---

## 2. Architecture des 7 Agents IA & Orchestration

| Code | Agent | Rôle & Mission | KPIs Clés |
| :--- | :--- | :--- | :--- |
| **CPO-00** | **Jean Potage (CPO)** | Orchestrateur stratégique : fixe le cap, arbitre les conflits Coût / Risque / Carbone, alloue les budgets de transformation. | Maturité Globale (/5), Valeur Nette (M€), Alignement GBU |
| **AGT-01** | **Vigie Maturité** | Audite en continu la maturité des 3 GBU sur 6 piliers (modèle 5 niveaux) et identifie les écarts prioritaires. | Score Maturité (/5), Écart inter-GBU, Adoption standards (%) |
| **AGT-02** | **Perf’Achats** | Contrôle les savings P&L, le TCO, la couverture contractuelle et détecte le Maverick Spend. | Savings (M€), Couverture contractuelle (%), Maverick Spend (%) |
| **AGT-03** | **Bouclier Risques** | Sentinelle financière Rang 1/2, dépendances mono-source, conformité ITAR / Export Control et cybersécurité NIS2. | Indice Résilience (/100), Mono-sources critiques, Conformité (%) |
| **AGT-04** | **Stratège Catégories** | Architecte des stratégies catégories, consolidation du panel, appels d'offres et accords-cadres. | Rationalisation panel (%), OTD (%), Accords-cadres (%) |
| **AGT-05** | **Cap Carbone & ESG** | Pilote la trajectoire Scope 3 amont, la couverture EcoVadis / SBTi et la conformité CSRD. | Réduction Scope 3 (%), Couverture EcoVadis (%), Conformité CSRD (%) |
| **AGT-06** | **Flux P2P** | Optimise le cycle Procure-to-Pay : commandes *Touchless PO*, 3-way match, catalogues et délais de paiement LME. | Touchless PO (%), Délai cycle P2P (j), Conformité factures (%) |
| **AGT-07** | **Catalyseur Innovation** | Éclaireur deeptech et co-développement avec les startups/ETI européennes pour renforcer la souveraineté technologique. | Indice Innovation (/100), Startups qualifiées, Time-to-Market |

---

## 3. Modèle de Maturité Achats (5 Niveaux · 6 Piliers)

1. **Niveau 1 — Réactif** : Achats décentralisés, faible visibilité sur la dépense.
2. **Niveau 2 — Structuré** : Processus S2C/P2P formalisés, premiers contrats-cadres.
3. **Niveau 3 — Intégré** : Stratégies catégories alignées GBU, pilotage risques et ESG actif.
4. **Niveau 4 — Prédictif** : Pilotage data & IA en temps réel, anticipation des ruptures et du Scope 3.
5. **Niveau 5 — Excellence Souveraine** : Fonction Achats moteur de compétitivité, d'innovation et de souveraineté.

Les **6 piliers** suivis sur le radar temps réel sont : *Gouvernance & Stratégie*, *Performance & TCO*, *Risques & Souveraineté*, *ESG & Scope 3*, *Processus & Digital P2P*, et *Co-Innovation & Panel*.

---

## 4. Lancer la Simulation Monde

Aucune dépendance externe n'est requise (Node.js natif uniquement).

```powershell
node server.js
```

Ouvrez ensuite votre navigateur sur : **http://localhost:4177**

### Fonctionnalités interactives
- **Carte Monde Canvas 2D** : observez les flux de messages colorés circuler entre les 7 agents et Jean Potage autour des 3 GBU (*Défense & Sécurité*, *Aérospatiale*, *Cyber & Digital*).
- **Inspecteur d'Agent** : cliquez sur n'importe quel nœud pour consulter sa mission, son statut en temps réel, ses entrées/sorties et ses KPIs.
- **6 Scénarios de Crise & Transformation** : déclenchez à la demande une crise semi-conducteurs ITAR, un audit CSRD Scope 3, une automatisation P2P, un plan TCO -6 %, une défaillance fournisseur Rang 1 ou un programme Fast-Track Startups.
- **Mode Arbitrage Jean Potage** : tranchez directement les conflits entre agents (ou activez l'*Auto-Arbitrage CPO*) et observez l'impact immédiat sur les KPIs et le radar de maturité.
- **Export Rapport CPO** : téléchargez à tout moment un rapport exécutif complet en Markdown signé Jean Potage.
