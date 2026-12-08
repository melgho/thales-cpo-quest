/**
 * Génère le fichier Excel natif : Corpus_Cours_Jean_Potage_Questions_Jeu.xlsx
 * - Onglet 1 : Les 61 supports PDF de documentation/ -> Extrait du corpus -> Question incluse dans le jeu
 * - Onglet 2 : La banque complète des 12 questions du jeu THALES CPO QUEST
 */

import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { execSync } from 'node:child_process';
import { PACKS, PACK_SCENARIOS } from '../public/js/gameData.js';

const ROOT = path.resolve(process.cwd());
const DOC_DIR = path.join(ROOT, 'documentation');
const OUT_XLSX = path.join(ROOT, 'Corpus_Cours_Jean_Potage_Questions_Jeu.xlsx');

function cleanText(t) {
  return String(t || '').replace(/\[\[([A-Za-z0-9]+)\|([^\]]+)\]\]/g, '$2');
}

// Index des 12 questions du jeu
const QUESTION_MAP = {};
const ALL_QUESTIONS = [];
for (const [packId, list] of Object.entries(PACK_SCENARIOS)) {
  const pack = PACKS.find((p) => p.id === packId);
  for (const q of list) {
    const entry = { ...q, packLabel: pack ? `${pack.icon} ${pack.name}` : packId };
    QUESTION_MAP[q.id] = entry;
    ALL_QUESTIONS.push(entry);
  }
}

// Liste récursive de tous les PDF dans documentation/
function listPdfs(dir) {
  const res = [];
  for (const item of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, item.name);
    if (item.isDirectory()) {
      res.push(...listPdfs(full));
    } else if (item.name.toLowerCase().endsWith('.pdf')) {
      res.push(full);
    }
  }
  return res.sort((a, b) => a.localeCompare(b, 'fr'));
}

// Associe chaque support PDF à son extrait exact du corpus et à la question adéquate du jeu
function mapPdfToCorpusAndQuestion(relPath, fileName) {
  const f = fileName.toLowerCase();
  const p = relPath.toLowerCase();

  if (f.includes('chapitre 7')) {
    return {
      corpus: 'Modèle IRMM (risques endogènes certains niv. 5, exogènes intrinsèques [Finance, SRL, RSE/RFAR, Contrat, Corruption] & extrinsèques [ITAR, Géopolitique, TRL], 10 menaces Cyber), Matrice de Farmer (1–20), BoostAerospace & Aircyber.',
      qId: 'r1'
    };
  }
  if (f.includes('proto n°12') || f.includes('proto n')) {
    return {
      corpus: 'IPSERA 2026 "Maturity as a Driver of Purchasing Risk Management" : Coefficient de maturité Cm = 1,5 - M/100 ; Exposition au risque Cyber = C / (Mf × Ms) ; Matrice Maturité Achats × Maturité Cyber.',
      qId: 'r2'
    };
  }
  if (f.includes('delphi study on ai')) {
    return {
      corpus: 'Étude Delphi IA Achats (IPSERA 2026) : Intelligence Hybride (Humain + IA), 3 niveaux d’autonomie (Augmentation, Automation, Autonomization), 7 étapes Van Weele, qualité des données et transparence algorithmique.',
      qId: 'd2'
    };
  }
  if (f.includes('eha13') || f.includes('excellence ha n°13') || f.includes('excellence ha n° 13')) {
    return {
      corpus: 'TDHA (Digital in/as a business), 3 briques ERP + PLM + Plateforme S2C/P2P (sinon 80 % de perte), "Malédiction des 70 %" (Philippart), Plateformisation / méta-fournisseurs (anti "Open Bar"), 9 compétences 4.0 PERSIST.',
      qId: 'd1'
    };
  }
  if (f.includes('36_mauvaises_pratiques')) {
    return {
      corpus: 'Les 36 mauvaises pratiques du Médiateur (J.-C. Volot, 2010) : retards LME (#23), non-paiement (#13), modification CDC sans prix (#10), avoirs d’office (#28), "Quick Savings" sans contrepartie (#36).',
      qId: 's1'
    };
  }
  if (f.includes('business case de la digitalisation')) {
    return {
      corpus: 'Business Case TDHA d’une ETI (100 M€ achats) : Option 1 (réduire 30 % ETP = 2,41 M€ net) vs Option 2 (réallouer les 30 % vers Δ2 Confiance, Δ1 & Data Lake = 3,58 M€, 1,5× plus rentable).',
      qId: 'd1'
    };
  }
  if (f.includes('cost killer') || f.includes('excellence ha n°6')) {
    return {
      corpus: 'Passage de "Cost Killer" à "Business Partner" : 3 scénarios d’évolution (Cost Killer forever, Tambourine Man, Direction des Ressources Fournisseurs DRF) et abaques de création de valeur brute vs nette.',
      qId: 's1'
    };
  }
  if (f.includes('thomson-csf')) {
    return {
      corpus: 'Thomson-CSF (1998, 17 GF d’achats, 15 000 fournisseurs) : lancement de ThomPRICE V1.0 (7 Domaines Clés), PACT (aval 5 %), COMPACT (amont 12 %) et plan ACHATS 2000.',
      qId: 'h3'
    };
  }
  if (f.includes('2002-02-13') || f.includes('ecole de paris du management')) {
    return {
      corpus: 'REX Thales à l’École de Paris (2002) : sensibilité résultat (-2 % achats = +12 % résultat), sensibilité amont (20–30 % en Make-Team-Buy), programmes PACT (1990), COMPACT (1993), CET-P (1995) et ThalPRICE.',
      qId: 'h2'
    };
  }
  if (f.includes('pimm') || f.includes('maturity model') || f.includes('modele de maturite') || f.includes('modèle de maturité')) {
    return {
      corpus: 'Modèle PIMM© (5 niveaux × 8 KPA en 3 sous-matrices : Pratiques 60 %, Moyens 30 %, Parties Prenantes 10 %), règle éliminatoire min(KPA), constantes de temps (~2 ans/palier), profils Frequent/Assertive/Insufficient Pupil.',
      qId: f.includes('2017') ? 'h3' : 'd3'
    };
  }
  if (f.includes('le nouveau srm') || f.includes('together')) {
    return {
      corpus: 'Segmentation 3Δ (Δ3 Compétitivité, Δ2 Confiance, Δ1 Croissance), projet Thales Aerospace "Together 08", BoostAéro, SPACE (plan D/I/C), cibles 100 % OTD et ≤ 1 000 ppm.',
      qId: 's1'
    };
  }
  if (p.includes('m6 pilotage de la tdha')) {
    return {
      corpus: 'Transformation Digitale des Achats (TDHA) : 36 % temps amont / 64 % temps aval, gain productivité -30 %, abaissement du seuil Breakeven PIMM, Data Lake Achats, Industrie 4.0, Plateformisation par cluster 3C.',
      qId: f.includes('2019') || f.includes('2021') ? 'd1' : 'd2'
    };
  }
  if (p.includes('m7 une fonction interrelationnelle')) {
    return {
      corpus: 'Fonction Achats interrelationnelle (8 axes A–H) : passage de 1-à-1 à N-à-N, 2e asymétrie ("by-pass" des prescripteurs), jalons Make/Team/Buy, gouvernance projet et carrefour Ventes / Achats / Fournisseurs.',
      qId: 's2'
    };
  }
  if (p.includes('m8 pilotage srm') || p.includes('m9 classe')) {
    return {
      corpus: 'Modèle PRIME© (6 couches OSI : 1. Comptable → 2. Transactions → 3. Contrat → 4. Communication → 5. Politique → 6. Valeurs/RSE), évaluation croisée client/fournisseur ("bruit SRM"), passage "Papillon" → "Losange" (SKAM + RACI).',
      qId: f.includes('m9') ? 's3' : 's2'
    };
  }
  if (p.includes('m10 le dilemme')) {
    return {
      corpus: 'Dilemme achats en SRM de co-innovation : cercle vicieux du "Cost Killer" (attrition marge → baisse R&D), Effet Kerberos face aux startups/PME, passage à la Direction des Ressources Fournisseurs.',
      qId: 'i1'
    };
  }
  if (p.includes('m11 focus')) {
    return {
      corpus: '5 particularités du SRM de co-innovation : Exploration vs Exploitation, Innovation disruptive (Clayton Christensen — The Innovator’s Dilemma), Make/Team/Buy, cycle de vie et écosystèmes.',
      qId: 'i1'
    };
  }
  if (f.includes('bourget 2013')) {
    return {
      corpus: 'Guide des Bonnes Pratiques Achats en Co-Innovation (GIFAS Bourget 2013) : relation tripartite RACI, Point Focal PME, séparation "Background IP" vs "Foreground IP" et Check-list PI en 11 points.',
      qId: 'i2'
    };
  }
  if (f.includes('trl')) {
    return {
      corpus: 'Échelle "TRL" (Technology Readiness Level 1 à 9) couplée au "SRL" (Supplier Readiness Level) pour aligner maturité technologique et capacité industrielle avant passage en série.',
      qId: 'i3'
    };
  }
  if (f.includes('station f') || f.includes('bpifrance') || f.includes('michelin') || f.includes('start-up') || f.includes('pme') || f.includes('perrin')) {
    return {
      corpus: 'Collaboration Grands Groupes / Startups & PME : programme Thales Cyber@STATION F (9 startups, 6 mois), POC idéal 3–6 mois orienté déploiement, procédure "Fast-Track" (Michelin), Pacte PME & Bpifrance.',
      qId: 'i1'
    };
  }
  if (p.includes('m12 dix pratiques')) {
    return {
      corpus: 'Les 10 pratiques clés en SRM de co-innovation (M12) : Reverse Purchasing, captation d’idées Thales, PUSH-PULL, 7 critères SIM/GII, PI 11 points, et 2 Gates Achats initiales (Go Innovation + TRL/SRL).',
      qId: 'i3'
    };
  }
  if (p.includes('m13 benchmarking')) {
    return {
      corpus: 'Benchmarking industriel en SRM de co-innovation (GIFAS, Safran MaGIC, PSA, Sanofi Plan PME 13 %, Accor) et programme Thales GERIS (Relations Fournisseurs Responsables & Label RFAR).',
      qId: 's3'
    };
  }
  if (f.includes('ictic')) {
    return {
      corpus: 'Nouveaux modèles de management achats (3C, PRIME, PIMM) et 4 mauvaises pratiques spécifiques en Δ1 Croissance (Full Pareto, exclusivité PI abusive, absence de risk sharing, refus contrats long terme).',
      qId: 'i2'
    };
  }
  if (p.includes('m3 de 5 rex')) {
    return {
      corpus: 'Historiogramme des 3 vagues (B2P 1970 → B2S 1990 → B2I 2010), 5 REX → 4 modèles unifiés (3C, PRIME, PIMM, Valeur économique), programmes Thales PACT/COMPACT/CET-P.',
      qId: 'h1'
    };
  }
  if (p.includes('m4 classe') || p.includes('m5 pilotage')) {
    return {
      corpus: 'Référentiels de maturité et performance achats (ISO 9001, EFQM, CMMi, BSC, ThomPRICE, ThalPRICE, PIMM©) et pilotage de la création de valeur nette (Global Procurement Rate 4 % Produits / 2 % IT).',
      qId: 'd3'
    };
  }
  // M1, M2 (cadrage général, parcours historique CPO Thales Jean Potage)
  return {
    corpus: 'Parcours historique de Jean Potage (R&D Thales 1973–1995, CPO Groupe 1995–2005, 5 Md€ achats, 800 acheteurs) : évolution de la fonction Achats vers une Direction des Ressources Fournisseurs (DRF).',
    qId: 'h1'
  };
}

// Échappement XML OpenXML
function escXml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function colLetter(n) {
  let s = '';
  while (n >= 0) {
    s = String.fromCharCode((n % 26) + 65) + s;
    n = Math.floor(n / 26) - 1;
  }
  return s;
}

function buildSheetXml(headers, rows, colWidths) {
  const colsXml = colWidths
    .map((w, i) => `<col min="${i + 1}" max="${i + 1}" width="${w}" customWidth="1"/>`)
    .join('');

  const allRows = [headers, ...rows];
  const rowsXml = allRows
    .map((row, rIdx) => {
      const styleId = rIdx === 0 ? 1 : rIdx % 2 === 0 ? 3 : 2;
      const height = rIdx === 0 ? 28 : 54;
      const cellsXml = row
        .map((val, cIdx) => {
          const ref = `${colLetter(cIdx)}${rIdx + 1}`;
          if (typeof val === 'number') {
            return `<c r="${ref}" s="${styleId}"><v>${val}</v></c>`;
          }
          return `<c r="${ref}" t="inlineStr" s="${styleId}"><is><t>${escXml(val)}</t></is></c>`;
        })
        .join('');
      return `<row r="${rIdx + 1}" ht="${height}" customHeight="1">${cellsXml}</row>`;
    })
    .join('');

  const lastCol = colLetter(headers.length - 1);
  const lastRow = allRows.length;

  return `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">
  <sheetViews>
    <sheetView workbookViewId="0">
      <pane ySplit="1" topLeftCell="A2" activePane="bottomLeft" state="frozen"/>
    </sheetView>
  </sheetViews>
  <sheetFormatPr defaultRowHeight="22"/>
  <cols>${colsXml}</cols>
  <sheetData>${rowsXml}</sheetData>
  <autoFilter ref="A1:${lastCol}${lastRow}"/>
</worksheet>`;
}

// 1. Construction des lignes de l'Onglet 1 (tous les supports PDF)
const pdfFiles = listPdfs(DOC_DIR);
const sheet1Headers = [
  'N°',
  'Module / Dossier',
  'Support PDF (documentation/)',
  'Extrait du Corpus du Cours (Modèles, Formules & Notions)',
  'Pack du Jeu',
  'ID',
  'Question adéquate incluse dans le jeu',
  'Bonne Réponse (+15 pts)',
  'Inclus dans le jeu'
];

const sheet1Rows = pdfFiles.map((fullPath, idx) => {
  const rel = path.relative(DOC_DIR, fullPath).replace(/\\/g, '/');
  const fileName = path.basename(fullPath);
  const folder = path.dirname(rel) === '.' ? 'Racine (Travaux 2026)' : rel.split('/').slice(0, 2).join(' / ');
  const mapped = mapPdfToCorpusAndQuestion(rel, fileName);
  const q = QUESTION_MAP[mapped.qId];
  const goodCard = q.choices.find((c) => c.quality === 'good') || q.choices[0];

  return [
    idx + 1,
    folder,
    fileName,
    mapped.corpus,
    q.packLabel,
    q.id,
    `${q.title} — ${cleanText(q.question)}`,
    `${goodCard.title} : ${cleanText(goodCard.explain)}`,
    '✅ Oui'
  ];
});

// 2. Construction des lignes de l'Onglet 2 (Banque complète des 12 questions)
const sheet2Headers = [
  'ID',
  'Pack du Jeu',
  'Titre',
  'Contexte Thales (pour les étudiants)',
  'Question posée dans le jeu',
  'Carte Optimale (+15 pts)',
  'Carte Compromis (+8 pts)',
  'Carte Piège (+2 pts)',
  'Débriefing Jean Potage',
  'Nb supports PDF liés'
];

const sheet2Rows = ALL_QUESTIONS.map((q) => {
  const good = q.choices.find((c) => c.quality === 'good') || q.choices[0];
  const med = q.choices.find((c) => c.quality === 'medium') || q.choices[1];
  const bad = q.choices.find((c) => c.quality === 'bad') || q.choices[2];
  const linkedCount = sheet1Rows.filter((r) => r[5] === q.id).length;

  return [
    q.id,
    q.packLabel,
    q.title,
    q.context,
    cleanText(q.question),
    `${good.title} (${good.cost} M€) — ${cleanText(good.explain)}`,
    `${med.title} (${med.cost} M€) — ${cleanText(med.explain)}`,
    `${bad.title} (${bad.cost} M€) — ${cleanText(bad.explain)}`,
    cleanText(good.debrief),
    linkedCount
  ];
});

// Assemblage du classeur OpenXML (.xlsx)
const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'thales-xlsx-'));
fs.mkdirSync(path.join(tmpDir, '_rels'), { recursive: true });
fs.mkdirSync(path.join(tmpDir, 'xl', '_rels'), { recursive: true });
fs.mkdirSync(path.join(tmpDir, 'xl', 'worksheets'), { recursive: true });

fs.writeFileSync(
  path.join(tmpDir, '[Content_Types].xml'),
  `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">
  <Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>
  <Default Extension="xml" ContentType="application/xml"/>
  <Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/>
  <Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/>
  <Override PartName="/xl/worksheets/sheet1.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>
  <Override PartName="/xl/worksheets/sheet2.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>
</Types>`
);

fs.writeFileSync(
  path.join(tmpDir, '_rels', '.rels'),
  `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/>
</Relationships>`
);

fs.writeFileSync(
  path.join(tmpDir, 'xl', 'workbook.xml'),
  `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships">
  <sheets>
    <sheet name="Supports PDF - Questions" sheetId="1" r:id="rId1"/>
    <sheet name="Banque 15 Questions Jeu" sheetId="2" r:id="rId2"/>
  </sheets>
</workbook>`
);

fs.writeFileSync(
  path.join(tmpDir, 'xl', '_rels', 'workbook.xml.rels'),
  `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet1.xml"/>
  <Relationship Id="rId2" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet2.xml"/>
  <Relationship Id="rId3" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/>
</Relationships>`
);

fs.writeFileSync(
  path.join(tmpDir, 'xl', 'styles.xml'),
  `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<styleSheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">
  <fonts count="2">
    <font><sz val="10"/><name val="Calibri"/><color rgb="FF0F172A"/></font>
    <font><b/><sz val="11"/><name val="Calibri"/><color rgb="FFFFFFFF"/></font>
  </fonts>
  <fills count="4">
    <fill><patternFill patternType="none"/></fill>
    <fill><patternFill patternType="gray125"/></fill>
    <fill><patternFill patternType="solid"><fgColor rgb="FF0F294A"/></patternFill></fill>
    <fill><patternFill patternType="solid"><fgColor rgb="FFF1F5F9"/></patternFill></fill>
  </fills>
  <borders count="2">
    <border><left/><right/><top/><bottom/><diagonal/></border>
    <border>
      <left style="thin"><color rgb="FFCBD5E1"/></left>
      <right style="thin"><color rgb="FFCBD5E1"/></right>
      <top style="thin"><color rgb="FFCBD5E1"/></top>
      <bottom style="thin"><color rgb="FFCBD5E1"/></bottom>
    </border>
  </borders>
  <cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs>
  <cellXfs count="4">
    <xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0"/>
    <xf numFmtId="0" fontId="1" fillId="2" borderId="1" xfId="0" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="center" vertical="center" wrapText="1"/></xf>
    <xf numFmtId="0" fontId="0" fillId="0" borderId="1" xfId="0" applyBorder="1" applyAlignment="1"><alignment vertical="top" wrapText="1"/></xf>
    <xf numFmtId="0" fontId="0" fillId="3" borderId="1" xfId="0" applyFill="1" applyBorder="1" applyAlignment="1"><alignment vertical="top" wrapText="1"/></xf>
  </cellXfs>
</styleSheet>`
);

fs.writeFileSync(
  path.join(tmpDir, 'xl', 'worksheets', 'sheet1.xml'),
  buildSheetXml(sheet1Headers, sheet1Rows, [6, 30, 42, 54, 24, 8, 46, 42, 16])
);

fs.writeFileSync(
  path.join(tmpDir, 'xl', 'worksheets', 'sheet2.xml'),
  buildSheetXml(sheet2Headers, sheet2Rows, [8, 24, 30, 42, 42, 36, 36, 36, 40, 16])
);

if (fs.existsSync(OUT_XLSX)) fs.unlinkSync(OUT_XLSX);
execSync(
  `powershell -NoProfile -Command "Add-Type -AssemblyName System.IO.Compression.FileSystem; [System.IO.Compression.ZipFile]::CreateFromDirectory('${tmpDir}', '${OUT_XLSX}')"`,
  { stdio: 'inherit' }
);
fs.rmSync(tmpDir, { recursive: true, force: true });

console.log(`Excel genere avec succes : ${OUT_XLSX}`);
console.log(`- Onglet 1 : ${sheet1Rows.length} supports PDF mappes`);
console.log(`- Onglet 2 : ${sheet2Rows.length} questions incluses dans le jeu`);
