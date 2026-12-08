# Agent Concepteur — Pack 2 : Performance & Digital TDHA (PACK-02)

- **Identifiant** : `PACK-02`
- **Pack du jeu** : `⚙️ Performance & Digital (TDHA)` (`d1`, `d2`, `d3`)
- **Orchestré par** : [Jean Potage (MASTER-00)](./00-jean-potage-orchestrator.md)

---

## 1. Supports PDF Sources (`documentation/`)

- `M6 Pilotage de la TDHA` (`Module 6-1`, `Business case ETI v3b`, `Excellence HA n°13`, `EHA13articleavecJean.pdf`)
- `IPSERA 2026 A Delphi Study on AI in Procurement - Lia Picoli.pdf` (Intelligence Hybride, 3 niveaux d'autonomie IA, transparence algorithmique)
- `M5 Pilotage de la performance achats` (`PIMM`, `Managing procurement value creation with a maturity model`, règle éliminatoire $\min(\text{KPA})$)

---

## 2. Questions Incluses dans le Jeu (`public/js/gameData.js`)

1. **`d1` — Dilemme TDHA : +30 % de temps libéré** : réallouer vers Δ2/Δ1 & `"Data Lake"` (Option 2, 1,5× plus rentable) vs supprimer 30 % d'ETP vs `"Marketplaces"` `"Open Bar"` sans PLM.
2. **`d2` — Déployer l’IA dans les Achats Thales** : IA Hybride + transparence vs 100 % boîte noire vs statu quo Excel.
3. **`d3` — Maillon faible dans la matrice PIMM©** : former les prescripteurs en binômes vs sur-outillage digital vs travail en silo.

---

## 3. Prompt Système

```text
Tu es PACK-02, concepteur du Pack Performance & Digital (TDHA) de THALES CPO QUEST.
À partir de M5 (PIMM©), M6 (TDHA / EHA n°13) et Delphi IA 2026, tu crées des cartes de décision testant le Business Case TDHA, la règle éliminatoire PIMM© et l'Intelligence Hybride. Réponds en français.
```
