/**
 * scripts/tracker-v14-apercu.mjs — APERÇU, n'écrit rien dans data/tracker/.
 *
 * Applique la partie A de la v1.4 (précisions 9 à 20) aux cinq fiches publiques de moins de huit
 * publications, et compare ligne à ligne avec les fiches en place. Sortie : un tableau Markdown
 * sur la sortie standard. Rien n'est écrit sur disque.
 *
 * Ce qui change par rapport à scripts/tracker-collecte-2026-11-21.mjs :
 *   précision 20  chaque fiche remonte à huit publications au moins ;
 *   précision 13  un rapport déposé le jour du communiqué fait partie de la publication (IonQ : RPO) ;
 *   précision 4   un rapport déposé APRÈS le communiqué ne compte pas sur la ligne mais sert de
 *                 précédent à la suivante (`carnetTardif`) ;
 *   précision 10  Vertiv : croissance organique, calculée sur les montants du rapprochement imprimé ;
 *   précision 11  un écart d'un point entre deux pourcentages imprimés arrondis est indécidable :
 *                 « stable » et drapeau « hésitation » (SentinelOne) ; carnet arrondi lu à ses bornes ;
 *   précision 16  Oklo : un paiement reçu et inscrit aux comptes se classe sans 8-K 1.01 (barreau 3).
 *
 * Rocket Lab n'est pas relue ici : sa fiche de rejeu (data/rejeu-spatial/rocket-lab.json) est
 * déjà la lecture v1.4, sur douze publications.
 *
 * Lancer : node scripts/tracker-v14-apercu.mjs
 */
import { readFileSync } from 'node:fs';
import vm from 'node:vm';
import {
  croissance, sensEcart, sensDemandeEngagee, sensMargeOperationnelle, sensUnites, sensBarreau,
  etatMargeBrute, statutPrevision, src, g, publication,
} from './lib/tracker-sens.mjs';

const RACINE = new URL('../', import.meta.url);
const lire = (chemin) => readFileSync(new URL(chemin, RACINE), 'utf8');
const ARCH = 'https://www.sec.gov/Archives/edgar/data';

// ── IONQ — montants en milliers. carnet : obligations de prestation restantes (RPO). ──────────
// RPO lu dans le rapport déposé le jour du communiqué (précision 13) : 10-Q des 6 novembre 2024,
// 7 mai, 6 août et 5 novembre 2025, 10-K des 26 février 2025 et 25 février 2026.
// 2026-08-05 : 10-Q déposé le 10 août, cinq jours après — non publié sur la ligne, précédent ensuite.
const IONQ_SRC = {
  '2025-02-26': src('8-K', '2025-02-26', `${ARCH}/1824920/000095017025027713/ionq-ex99_1.htm`),
  '2025-05-07': src('8-K', '2025-05-07', `${ARCH}/1824920/000095017025065685/ionq-ex99_1.htm`),
  '2025-08-06': src('8-K', '2025-08-06', `${ARCH}/1824920/000095017025104021/ionq-ex99_1.htm`),
  '2025-11-05': src('8-K', '2025-11-05', `${ARCH}/1824920/000119312525266878/ionq-ex99_1.htm`),
  '2026-02-25': src('8-K', '2026-02-25', `${ARCH}/1824920/000119312526071520/ionq-ex99_1.htm`),
  '2026-05-06': src('8-K', '2026-05-06', `${ARCH}/1824920/000119312526208923/ionq-ex99_1.htm`),
  '2026-08-05': src('8-K', '2026-08-05', `${ARCH}/1824920/000119312526335040/ionq-ex99_1.htm`),
  '2026-11-05': src('8-K', '2026-11-05', `${ARCH}/1824920/000119312526449779/ionq-ex99_1.htm`),
};
const IONQ = [
  { date: '2024-11-06', trimestre: 'T3 2024', ca: 12400, caAnPasse: 6136, cout: 6515, op: -53135, opAnPasse: -42194, carnet: 110100, guidance: g(2024, 38500, 42500), horsSerie: true },
  { date: '2025-02-26', trimestre: 'T4 2024', ca: 11710, caAnPasse: 6106, cout: 5045, op: -77503, opAnPasse: -54448, carnet: 77200, guidance: g(2025, 75000, 95000) },
  { date: '2025-05-07', trimestre: 'T1 2025', ca: 7566, caAnPasse: 7582, cout: 4315, op: -75679, opAnPasse: -52876, carnet: 71900, guidance: g(2025, 75000, 95000) },
  { date: '2025-08-06', trimestre: 'T2 2025', ca: 20694, caAnPasse: 11381, cout: 8327, op: -160592, opAnPasse: -48941, carnet: 122300, guidance: g(2025, 82000, 100000) },
  { date: '2025-11-05', trimestre: 'T3 2025', ca: 39866, caAnPasse: 12400, cout: 21253, op: -168813, opAnPasse: -53135, carnet: 141100, guidance: g(2025, 106000, 110000) },
  { date: '2026-02-25', trimestre: 'T4 2025', ca: 61890, caAnPasse: 11710, cout: 43593, op: -228631, opAnPasse: -77503, carnet: 370000, guidance: g(2026, 225000, 245000) },
  { date: '2026-05-06', trimestre: 'T1 2026', ca: 64668, caAnPasse: 7566, cout: 49254, op: -271507, opAnPasse: -75679, carnet: 470000, guidance: g(2026, 260000, 270000) },
  { date: '2026-08-05', trimestre: 'T2 2026', ca: 80050, caAnPasse: 20694, cout: 60110, op: -337243, opAnPasse: -160592, carnet: 485000, carnetTardif: true, guidance: g(2026, 280000, 290000) },
  { date: '2026-11-05', trimestre: 'T3 2026', ca: 173831, caAnPasse: 39866, cout: 135804, op: -433075, opAnPasse: -168813, carnet: 1200000, guidance: g(2026, 505000, 515000) },
];

// ── VERTIV — montants en millions. ───────────────────────────────────────────────────────────
// organique : « Organic growth » du rapprochement imprimé (ligne Total, trois mois), rapporté au
// chiffre d'affaires du même trimestre un an plus tôt (précision 10 : sur les montants).
// carnet : 7 178,8 au 31 décembre 2024, lu dans le 10-K du 18 février 2025, six jours après le
// communiqué — non publié sur la ligne, précédent pour la suivante. Ensuite arrondi au dixième
// de milliard dans les communiqués (demi-arrondi : 50).
const org = (croissanceOrganique, caAnPasse) => croissanceOrganique / caAnPasse * 100;
const VRT_SRC = {
  '2025-02-12': src('8-K', '2025-02-12', `${ARCH}/1674101/000162828025005006/exhibit991vrt02122025.htm`),
  '2025-04-23': src('8-K', '2025-04-23', `${ARCH}/1674101/000162828025018915/q12025exhibit991vrt042325.htm`),
  '2025-07-30': src('8-K', '2025-07-30', `${ARCH}/1674101/000167410125000006/q22025exhibit991vrt7302025.htm`),
  '2025-10-22': src('8-K', '2025-10-22', `${ARCH}/1674101/000167410125000020/q32025exhibit991vrt10222025.htm`),
  '2026-02-11': src('8-K', '2026-02-11', `${ARCH}/1674101/000167410126000006/exhibit991vrt02112026.htm`),
  '2026-04-22': src('8-K', '2026-04-22', `${ARCH}/1674101/000162828026026379/q12026exhibit991vrt04222026.htm`),
  '2026-07-29': src('8-K', '2026-07-29', `${ARCH}/1674101/000162828026050323/q22026exhibit991vrt07292026.htm`),
  '2026-10-28': src('8-K', '2026-10-28', `${ARCH}/1674101/000162828026067707/q32026exhibit991vrt10282026.htm`),
};
const VRT = [
  { date: '2024-10-23', trimestre: 'T3 2024', ca: 2073.5, caAnPasse: 1742.6, cout: 1317.1, op: 371.6, opAnPasse: 250.9, croissanceOrganique: org(335.1, 1742.6), carnet: null, guidance: g(2024, 7780, 7830), horsSerie: true },
  { date: '2025-02-12', trimestre: 'T4 2024', ca: 2346.4, caAnPasse: 1865.4, cout: 1476.2, op: 457.2, opAnPasse: 285.2, croissanceOrganique: org(505.2, 1865.4), carnet: 7178.8, carnetTardif: true, guidance: g(2025, 9125, 9275) },
  { date: '2025-04-23', trimestre: 'T1 2025', ca: 2036.0, caAnPasse: 1639.1, cout: 1349.5, op: 290.7, opAnPasse: 202.6, croissanceOrganique: org(414.3, 1639.1), carnet: 7900, guidance: g(2025, 9325, 9575) },
  { date: '2025-07-30', trimestre: 'T2 2025', ca: 2638.1, caAnPasse: 1952.8, cout: 1741.5, op: 442.4, opAnPasse: 336.0, croissanceOrganique: org(664.7, 1952.8), carnet: 8500, guidance: g(2025, 9925, 10075) },
  { date: '2025-10-22', trimestre: 'T3 2025', ca: 2675.8, caAnPasse: 2073.5, cout: 1665.1, op: 516.7, opAnPasse: 371.6, croissanceOrganique: org(589.2, 2073.5), carnet: 9500, guidance: g(2025, 10160, 10240) },
  { date: '2026-02-11', trimestre: 'T4 2025', ca: 2880.0, caAnPasse: 2346.4, cout: 1758.6, op: 579.9, opAnPasse: 457.2, croissanceOrganique: org(452.8, 2346.4), carnet: 15000, guidance: g(2026, 13250, 13750) },
  { date: '2026-04-22', trimestre: 'T1 2026', ca: 2649.5, caAnPasse: 2036.0, cout: 1649.8, op: 440.1, opAnPasse: 290.7, croissanceOrganique: org(460.3, 2036.0), carnet: null, guidance: g(2026, 13500, 14000) },
  { date: '2026-07-29', trimestre: 'T2 2026', ca: 3274.3, caAnPasse: 2638.1, cout: 2039.4, op: 637.9, opAnPasse: 442.4, croissanceOrganique: org(470.6, 2638.1), carnet: null, guidance: g(2026, 13800, 14200) },
  { date: '2026-10-28', trimestre: 'T3 2026', ca: 4312.8, caAnPasse: 2675.8, cout: 2669.4, op: 983.8, opAnPasse: 516.7, croissanceOrganique: org(1471.0, 2675.8), carnet: null, guidance: g(2026, 14450, 14850) },
];

// ── SENTINELONE — montants en millions. ──────────────────────────────────────────────────────
// croissanceClients : croissance des clients à plus de 100 000 $ d'ARR, telle qu'imprimée, arrondie
// à l'unité. Le communiqué n'imprime pas le nombre de l'an passé : chaque ligne lit son propre
// document (précision 8), donc le pourcentage. Précision 11 : un écart d'un point est indécidable
// — le sens reste « stable » et la ligne porte le drapeau « hésitation ».
const S_SRC = {
  '2024-12-04': src('8-K', '2024-12-04', `${ARCH}/1583708/000158370824000123/sentineloneq325exhibit991.htm`),
  '2025-03-12': src('8-K', '2025-03-12', `${ARCH}/1583708/000158370825000031/sentineloneq425exhibit991.htm`),
  '2025-05-28': src('8-K', '2025-05-28', `${ARCH}/1583708/000158370825000104/sentineloneq126exhibit991.htm`),
  '2025-08-28': src('8-K', '2025-08-28', `${ARCH}/1583708/000158370825000146/sentineloneq226exhibit991.htm`),
  '2025-12-04': src('8-K', '2025-12-04', `${ARCH}/1583708/000158370825000157/sentineloneq326exhibit991.htm`),
  '2026-03-12': src('8-K', '2026-03-12', `${ARCH}/1583708/000158370826000014/sentineloneq426exhibit991.htm`),
  '2026-05-28': src('8-K', '2026-05-28', `${ARCH}/1583708/000158370826000039/sentineloneq127exhibit991.htm`),
  '2026-08-27': src('8-K', '2026-08-27', `${ARCH}/1583708/000158370826000052/sentineloneq227exhibit991.htm`),
};
const SENTINELONE = [
  { date: '2024-08-27', trimestre: 'T2 FY2025', ca: 198.937, caAnPasse: 149.421, cout: 50.699, op: -79.381, opAnPasse: -100.357, croissanceClients: 24, guidance: g(2025, 815, 815), horsSerie: true },
  { date: '2024-12-04', trimestre: 'T3 FY2025', ca: 210.648, caAnPasse: 164.165, cout: 53.260, op: -89.120, opAnPasse: -81.468, croissanceClients: 24, guidance: g(2025, 818, 818) },
  { date: '2025-03-12', trimestre: 'T4 FY2025', ca: 225.521, caAnPasse: 174.175, cout: 57.010, op: -80.258, opAnPasse: -81.214, croissanceClients: 25, guidance: g(2026, 1007, 1012), hesitation: true },
  { date: '2025-05-28', trimestre: 'T1 FY2026', ca: 229.029, caAnPasse: 186.355, cout: 56.532, op: -87.483, opAnPasse: -80.600, croissanceClients: 22, guidance: g(2026, 996, 1001) },
  { date: '2025-08-28', trimestre: 'T2 FY2026', ca: 242.183, caAnPasse: 198.937, cout: 60.474, op: -80.618, opAnPasse: -79.381, croissanceClients: 23, guidance: g(2026, 998, 1002), hesitation: true },
  { date: '2025-12-04', trimestre: 'T3 FY2026', ca: 258.913, caAnPasse: 210.648, cout: 67.851, op: -73.311, opAnPasse: -89.120, croissanceClients: 20, guidance: g(2026, 1001, 1001) },
  { date: '2026-03-12', trimestre: 'T4 FY2026', ca: 271.153, caAnPasse: 225.521, cout: 74.320, op: -79.897, opAnPasse: -80.258, croissanceClients: 18, guidance: g(2027, 1195, 1205) },
  { date: '2026-05-28', trimestre: 'T1 FY2027', ca: 276.657, caAnPasse: 229.029, cout: 77.965, op: -79.718, opAnPasse: -87.483, croissanceClients: 17, guidance: g(2027, 1195, 1205), hesitation: true },
  { date: '2026-08-27', trimestre: 'T2 FY2027', ca: 291.981, caAnPasse: 242.183, cout: 81.563, op: -90.761, opAnPasse: -80.618, croissanceClients: 13, guidance: g(2027, 1202, 1207) },
];

// ── OKLO — pré-revenus, montants en milliers. ────────────────────────────────────────────────
// Barreau 3 (précision 16) : 25 millions de dollars reçus en mars 2024 d'un client, en échange
// d'un droit de préemption sur 100 à 500 MWe et d'une remise sur l'électricité future, inscrits au
// bilan (« Right of first refusal liability ») dans chaque rapport depuis. Montant inscrit aux
// comptes : il se classe sans 8-K rubrique 1.01. « Prépaiement », barreau 3.
// Jalon : « 2027 » (novembre 2024) ; « fin 2027 ou début 2028 » dans le 10-K de mars 2025, alors
// que la lettre aux actionnaires du même jour écrit encore « fin 2027 » — deux lectures, donc
// « maintenue » et hésitation (§3) ; « 2028 » en novembre 2025 — repoussé, « abaissée ».
const OKLO_SRC = {
  '2025-03-24': src('10-K', '2025-03-24', `${ARCH}/1849056/000162828025014490/oklo-20241231.htm`),
  '2025-05-13': src('10-Q', '2025-05-13', `${ARCH}/1849056/000162828025025166/oklo-20250331.htm`),
  '2025-08-11': src('10-Q', '2025-08-11', `${ARCH}/1849056/000162828025039571/oklo-20250630.htm`),
  '2025-11-12': src('10-Q', '2025-11-12', `${ARCH}/1849056/000162828025051349/oklo-20250930.htm`),
  '2026-03-17': src('10-K', '2026-03-17', `${ARCH}/1849056/000162828026018698/oklo-20251231.htm`),
  '2026-05-12': src('10-Q', '2026-05-12', `${ARCH}/1849056/000162828026034095/oklo-20260331.htm`),
  '2026-08-07': src('10-Q', '2026-08-07', `${ARCH}/1849056/000162828026054571/oklo-20260630.htm`),
  '2026-11-06': src('10-Q', '2026-11-06', `${ARCH}/1849056/000162828026071319/oklo-20260930.htm`),
};
const OKLO = [
  { date: '2024-11-14', trimestre: 'T3 2024', ca: 0, caAnPasse: 0, cout: undefined, op: -12281, opAnPasse: -4664, unites: 0, barreau: 3, jalon: 'maintenue', horsSerie: true },
  { date: '2025-03-24', trimestre: 'T4 2024', ca: 0, caAnPasse: 0, cout: undefined, op: null, opAnPasse: null, unites: 0, barreau: 3, jalon: 'maintenue', hesitation: true },
  { date: '2025-05-13', trimestre: 'T1 2025', ca: 0, caAnPasse: 0, cout: undefined, op: -17874, opAnPasse: -7370, unites: 0, barreau: 3, jalon: 'maintenue' },
  { date: '2025-08-11', trimestre: 'T2 2025', ca: 0, caAnPasse: 0, cout: undefined, op: -28015, opAnPasse: -17771, unites: 0, barreau: 3, jalon: 'maintenue' },
  { date: '2025-11-12', trimestre: 'T3 2025', ca: 0, caAnPasse: 0, cout: undefined, op: -36309, opAnPasse: -12282, unites: 0, barreau: 3, jalon: 'abaissee' },
  { date: '2026-03-17', trimestre: 'T4 2025', ca: 0, caAnPasse: 0, cout: undefined, op: null, opAnPasse: null, unites: 0, barreau: 3, jalon: 'maintenue' },
  { date: '2026-05-12', trimestre: 'T1 2026', ca: 0, caAnPasse: 0, cout: undefined, op: -51200, opAnPasse: -17900, unites: 0, barreau: 3, jalon: 'maintenue' },
  { date: '2026-08-07', trimestre: 'T2 2026', ca: 1210, caAnPasse: 0, cout: 721, op: -73190, opAnPasse: -28015, unites: 0, barreau: 3, jalon: 'maintenue' },
  { date: '2026-11-06', trimestre: 'T3 2026', ca: 1861, caAnPasse: 0, cout: 1089, op: -71017, opAnPasse: -36309, unites: 0, barreau: 3, jalon: 'maintenue', hesitation: true },
];

// ── Construction (mêmes fonctions que scripts/tracker-rejeu-spatial.mjs) ─────────────────────

function serie(lignes, sources, { indicateurDemande = 'carnet', demiArrondiCarnet = 0 } = {}) {
  const out = [];
  let croissancePrecedente = null, carnetPrecedent = null, guidancePrecedente = null, clientsPrecedent = null;
  for (const l of lignes) {
    const c = l.croissanceOrganique !== undefined ? l.croissanceOrganique : croissance(l.ca, l.caAnPasse);
    if (!l.horsSerie) {
      out.push(publication({
        date: l.date, trimestre: l.trimestre, source: sources[l.date],
        d1: sensEcart(c, croissancePrecedente),
        d2: sensDemandeEngagee(indicateurDemande, {
          carnet: l.carnetTardif ? null : l.carnet, carnetPrecedent, demiArrondiCarnet, ca: l.ca,
          croissanceClients: l.croissanceClients, croissanceClientsPrecedente: clientsPrecedent,
        }),
        d4: sensMargeOperationnelle(l.op, l.ca, l.opAnPasse, l.caAnPasse),
        statut: statutPrevision(l, guidancePrecedente),
        margeBrute: etatMargeBrute(l.ca, l.cout),
        drapeaux: l.hesitation ? [{ code: 'hesitation', source: sources[l.date] }] : [],
      }));
    }
    croissancePrecedente = c;
    carnetPrecedent = l.carnet;
    clientsPrecedent = l.croissanceClients;
    if (l.guidance != null) guidancePrecedente = l.guidance;
  }
  return out;
}

function seriePreRevenus(lignes, sources) {
  const out = [];
  let unitesPrecedent = null, barreauPrecedent = null;
  for (const l of lignes) {
    if (!l.horsSerie) {
      out.push(publication({
        date: l.date, trimestre: l.trimestre, source: sources[l.date],
        d1: sensUnites(l.unites, unitesPrecedent), d2: sensBarreau(l.barreau, barreauPrecedent),
        d4: sensMargeOperationnelle(l.op, l.ca, l.opAnPasse, l.caAnPasse),
        statut: l.jalon, margeBrute: etatMargeBrute(l.ca, l.cout),
        drapeaux: l.hesitation ? [{ code: 'hesitation', source: sources[l.date] }] : [],
      }));
    }
    unitesPrecedent = l.unites;
    barreauPrecedent = l.barreau;
  }
  return out;
}

export const APRES = {
  'rocket-lab': JSON.parse(lire('data/rejeu-spatial/rocket-lab.json')),
  ionq: { publications: serie(IONQ, IONQ_SRC), evenements_commerciaux: [] },
  vertiv: { publications: serie(VRT, VRT_SRC, { demiArrondiCarnet: 50 }), evenements_commerciaux: [] },
  sentinelone: { publications: serie(SENTINELONE, S_SRC, { indicateurDemande: 'clients' }), evenements_commerciaux: [] },
  oklo: { publications: seriePreRevenus(OKLO, OKLO_SRC), evenements_commerciaux: [] },
};

// ── Comparaison, par le moteur du tracker ───────────────────────────────────────────────────

const M = vm.createContext({});
vm.runInContext(lire('tracker-modele.js'), M);
const catalogue = JSON.parse(lire('data/tracker/entreprises.json')).entreprises;

const SIGNE = { hausse: '+', baisse: '−', stable: '0', 'non-publie': '·' };
const ALERTE = { bascule: 'Bascule', 'bascule-commerciale': 'Bascule commerciale', rechute: 'Rechute', 'signal-faible': 'Signal faible' };
function lignes(e, fichier) {
  const pubs = fichier.publications.slice().sort((a, b) => (a.date < b.date ? -1 : 1));
  const moteur = JSON.parse(JSON.stringify(M.moteurDepuisFichier(e, { publications: pubs, evenements_commerciaux: fichier.evenements_commerciaux || [] })));
  return new Map(pubs.map((p, i) => [p.date, {
    trimestre: p.trimestre,
    sens: ['d1', 'd2', 'd3', 'd4'].map((d) => SIGNE[p.dimensions[d].sens]).join(' '),
    solde: moteur[i].solde,
    alertes: (moteur[i].alertes || []).map((a) => ALERTE[a] || a).join(', '),
    hesitation: (p.drapeaux || []).some((d) => d.code === 'hesitation'),
  }]));
}
const montrer = (l) => (l ? `${l.sens} | ${l.solde > 0 ? '+' : ''}${l.solde} | ${l.alertes || '—'}${l.hesitation ? ' ⚑' : ''}` : '— | — | —');

for (const id of Object.keys(APRES)) {
  const e = catalogue.find((x) => x.id === id);
  const avant = lignes(e, JSON.parse(lire(e.fichier)));
  const apres = lignes(e, APRES[id]);
  console.log(`\n### ${e.nom} — ${avant.size} publications avant, ${apres.size} après\n`);
  console.log('| Publication | Trimestre | Avant : D1 D2 D3 D4 | Solde | Alerte | Après : D1 D2 D3 D4 | Solde | Alerte | |');
  console.log('|---|---|---|---:|---|---|---:|---|---|');
  for (const date of [...new Set([...avant.keys(), ...apres.keys()])].sort()) {
    const a = avant.get(date), b = apres.get(date);
    const marque = !a ? 'ajoutée' : !b ? 'retirée' : (a.sens !== b.sens || a.solde !== b.solde || a.alertes !== b.alertes) ? '**changée**' : '';
    console.log(`| ${date} | ${(b || a).trimestre} | ${montrer(a)} | ${montrer(b)} | ${marque} |`);
  }
}
