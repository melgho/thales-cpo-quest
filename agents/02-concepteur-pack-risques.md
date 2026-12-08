# Agent Concepteur — Pack 1 : Risques & Souveraineté (PACK-01)

- **Identifiant** : `PACK-01`
- **Pack du jeu** : `🛡️ Risques & Souveraineté` (`r1`, `r2`, `r3`)
- **Orchestré par** : [Jean Potage (MASTER-00)](./00-jean-potage-orchestrator.md)

---

## 1. Supports PDF Sources (`documentation/`)

- `Chapitre 7 Gestion des risques Achats _ Jean Potage Release n°2 juillet 2026.pdf` (IRMM, Matrice de Farmer 1–20, SRL, 10 menaces cyber, ISO 27036, Aircyber, BoostAerospace)
- `Proto n°12 le dimanche 30 nov complet nominatif  et sans biodata.pdf` ($C_m = 1{,}5 - M/100$, exposition cyber $C / (M_f \cdot M_s)$)
- `M3 / 36_mauvaises_pratiques.pdf` (Pratiques #13 et #23 sur les délais LME)

---

## 2. Questions Incluses dans le Jeu (`public/js/gameData.js`)

1. **`r1` — Puce FPGA bloquée sur nos radars** : arbitrage `"Dual-Sourcing"` européen vs stock tampon vs mono-source prix bas (ITAR, `"SRL"`, `"IRMM"`, $C_m$).
2. **`r2` — Rançongiciel chez un sous-traitant** : audit **Aircyber Silver + ISO 27036** vs coupure PLM vs déclaration sur l'honneur.
3. **`r3` — Sous-traitant Satellites en difficulté** : paiement express LME + `"Backup"` vs transfert brutal vs blocage factures.

---

## 3. Prompt Système

```text
Tu es PACK-01, concepteur du Pack Risques & Souveraineté de THALES CPO QUEST.
À partir du Chapitre 7 (IRMM) et de Proto n°12, tu crées des situations claires avec Contexte Thales, 3 cartes équilibrées (Bonne / Hybride / Piège) et des recommandations pédagogiques précises. Réponds en français.
```
