/**
 * scripts/tracker-collecte-2026-11-21.mjs — Génère data/tracker/ à partir des MONTANTS BRUTS
 * relevés sur EDGAR le 21 novembre 2026 et relus le 1er décembre 2026, en appliquant la méthode
 * v1.4 (docs/tracker-methode.md : la v1.3 plus les précisions 9 à 20).
 *
 * Pourquoi un script plutôt que des JSON écrits à la main : les sens de §4 se DÉDUISENT des
 * montants (croissances, marges, ratios). Les écrire à la main, c'est recopier un calcul sans
 * laisser de trace. Ici, chaque montant est celui qu'imprime le communiqué cité en source, et
 * chaque sens est calculé devant vous — relancer le script reproduit les fichiers à l'identique.
 *
 * Règles appliquées, et seulement elles :
 *   §4 D1  croissance sur un an du CA de la thèse, comparée à la même croissance à la publication
 *          précédente ; écart strictement supérieur à 1,0 point ; calcul sur les MONTANTS (précision 3).
 *   §4 D1 pré-revenus : unités livrées ; zéro puis zéro vaut « stable ».
 *   §4 D2  carnet : commandes = variation du carnet sur le trimestre + chiffre d'affaires du trimestre ;
 *          ratio commandes / chiffre d'affaires ; > 1,05 hausse, < 0,95 baisse.
 *   §4 D2  à défaut de commandes : croissance sur un an du nombre de clients, comparée à la
 *          publication précédente (même seuil d'un point).
 *   §4 D2 pré-revenus : barreau le plus haut atteint et réservations.
 *   §4 D4  marge opérationnelle GAAP du trimestre contre le même trimestre un an plus tôt ;
 *          seuil 2 points, ou 5 points si la marge du trimestre est négative.
 *   §4 précision 1 : marge non calculable si le CA est nul ou négatif, ou si la perte
 *          opérationnelle dépasse cent fois ce CA. Même critère pour D4 et pour la marge brute.
 *   §5     statut de prévision. Une prévision qui porte sur un AUTRE exercice que la précédente est
 *          « nouvelle » : « elle ne se compare pas à celle de l'exercice précédent ».
 *          Règle du trimestre seul (±2 %) pour qui ne guide pas l'année.
 *   §6     marge brute = (CA − coût des ventes) / CA.
 *
 * Lancer : node scripts/tracker-collecte-2026-11-21.mjs
 */
import { writeFileSync } from 'node:fs';
import {
  croissance, sensEcart, sensDemandeEngagee, sensMargeOperationnelle, sensUnites, sensBarreau,
  etatMargeBrute, statutPrevision, src, g, publication,
} from './lib/tracker-sens.mjs';

const RACINE = new URL('../', import.meta.url);
const JOUR = '2026-11-21'; // jour de la collecte : entrée des sociétés dans le tracker

// ── Outils de calcul : §4, §5 et §6 vivent dans un module partagé avec le rejeu de l'univers
// spatial (scripts/tracker-rejeu-spatial.mjs). Une seconde copie dériverait, et le rejeu ne
// mesurerait plus la méthode que le tracker applique.

// ── Sources : un document par publication, cité tel qu'il est déposé ─────────

const ARCH = 'https://www.sec.gov/Archives/edgar/data';

// ─────────────────────────────────────────────────────────────────────────────
// CENTRUS ENERGY (LEU) — uranium et cycle du combustible — industriel
// CA de la thèse : segment LEU. Indicateur de demande : carnet de commandes.
// Montants en millions de dollars ; carnet total en millions.
// Centrus ne ventile pas son segment LEU au quatrième trimestre : D1 y est non publié.
// ─────────────────────────────────────────────────────────────────────────────

const CENTRUS_SRC = {
  '2024-10-28': src('8-K', '2024-10-28', `${ARCH}/1065059/000106505924000086/ex991-10q2024_10x28.htm`),
  '2025-02-06': src('8-K', '2025-02-06', `${ARCH}/1065059/000106505925000004/ex991-10k2025_02x06.htm`),
  '2025-05-07': src('8-K', '2025-05-07', `${ARCH}/1065059/000106505925000022/ex991-10q2025_05x07.htm`),
  '2025-08-05': src('8-K', '2025-08-05', `${ARCH}/1065059/000106505925000056/ex991-10q2025_08x05.htm`),
  '2025-11-05': src('8-K', '2025-11-05', `${ARCH}/1065059/000162828025049679/ex991-10q2025_11x05.htm`),
  '2026-02-10': src('8-K', '2026-02-10', `${ARCH}/1065059/000162828026006909/ex991-10k2026_02x10.htm`),
  '2026-05-05': src('8-K', '2026-05-05', `${ARCH}/1065059/000162828026030674/ex991-10q2026_05x05.htm`),
  '2026-08-05': src('8-K', '2026-08-05', `${ARCH}/1065059/000162828026053433/ex991-10q2026_08x05.htm`),
  '2026-11-04': src('8-K', '2026-11-04', `${ARCH}/1065059/000162828026070229/ex991-10q2026_11x04.htm`),
};

const CENTRUS = [
  { date: '2024-10-28', trimestre: 'T3 2024', caThese: 34.8, caTheseAnPasse: 40.5, ca: 57.7, caAnPasse: 51.3, cout: 48.8, op: -7.6, opAnPasse: null, carnet: 3800, guidance: null, horsSerie: true },
  { date: '2025-02-06', trimestre: 'T4 2024', caThese: null, caTheseAnPasse: null, ca: 151.6, caAnPasse: 103.6, cout: 89.8, op: 45.1, opAnPasse: 32.6, carnet: 3700, guidance: null },
  { date: '2025-05-07', trimestre: 'T1 2025', caThese: 51.3, caTheseAnPasse: 23.6, ca: 73.1, caAnPasse: 43.7, cout: 40.2, op: 20.5, opAnPasse: -10.6, carnet: 3800, guidance: null },
  { date: '2025-08-05', trimestre: 'T2 2025', caThese: 125.7, caTheseAnPasse: 169.6, ca: 154.5, caAnPasse: 189.0, cout: 100.6, op: 33.5, opAnPasse: 21.1, carnet: 3600, guidance: null },
  { date: '2025-11-05', trimestre: 'T3 2025', caThese: 44.8, caTheseAnPasse: 34.8, ca: 74.9, caAnPasse: 57.7, cout: 79.2, op: -16.6, opAnPasse: -7.6, carnet: 3900, guidance: null },
  { date: '2026-02-10', trimestre: 'T4 2025', caThese: null, caTheseAnPasse: null, ca: 146.2, caAnPasse: 151.6, cout: 111.2, op: 12.8, opAnPasse: 45.1, carnet: 3800, guidance: g(2026, 425, 475) },
  { date: '2026-05-05', trimestre: 'T1 2026', caThese: 44.6, caTheseAnPasse: 51.3, ca: 76.7, caAnPasse: 73.1, cout: 45.2, op: 0.8, opAnPasse: 20.5, carnet: 3900, guidance: g(2026, 450, 500) },
  { date: '2026-08-05', trimestre: 'T2 2026', caThese: 153.4, caTheseAnPasse: 125.7, ca: 176.1, caAnPasse: 154.5, cout: 126.2, op: 10.4, opAnPasse: 33.5, carnet: 4500, guidance: g(2026, 450, 500) },
  { date: '2026-11-04', trimestre: 'T3 2026', caThese: 31.8, caTheseAnPasse: 44.8, ca: 55.5, caAnPasse: 74.9, cout: 66.1, op: -29.7, opAnPasse: -16.6, carnet: 7000, guidance: g(2026, 450, 500) },
];

// ─────────────────────────────────────────────────────────────────────────────
// ROCKET LAB (RKLB) — spatial — industriel
// CA de la thèse : chiffre d'affaires total. Ne guide qu'un trimestre : §5, règle du trimestre seul.
// Carnet : obligations restantes du rapport déposé le jour du communiqué (précision 13). Seul le
// 10-K de 2023 est tardif (28 février 2024, un jour après) : précédent seulement (précision 4).
// Fiche relue le 1er décembre 2026 sur douze publications : c'est la lecture du rejeu spatial.
// Montants en milliers de dollars.
// ─────────────────────────────────────────────────────────────────────────────

const RKLB_SRC = {
  '2023-11-08': src('8-K', '2023-11-08', `${ARCH}/1819994/000095017023061155/rklb-ex99_1.htm`),
  '2024-02-27': src('8-K', '2024-02-27', `${ARCH}/1819994/000095017024021114/rklb-ex99_1.htm`),
  '2024-05-06': src('8-K', '2024-05-06', `${ARCH}/1819994/000095017024053620/rklb-ex99_1.htm`),
  '2024-08-08': src('8-K', '2024-08-08', `${ARCH}/1819994/000095017024094034/rklb-ex99_1.htm`),
  '2024-11-12': src('8-K', '2024-11-12', `${ARCH}/1819994/000095017024125448/rklb-ex99_1.htm`),
  '2025-02-27': src('8-K', '2025-02-27', `${ARCH}/1819994/000162828025008658/rklb-ex99_1.htm`),
  '2025-05-08': src('8-K', '2025-05-08', `${ARCH}/1819994/000162828025023816/rklb-05082025ex991.htm`),
  '2025-08-07': src('8-K', '2025-08-07', `${ARCH}/1819994/000162828025038900/rklb-08072025ex991.htm`),
  '2025-11-10': src('8-K', '2025-11-10', `${ARCH}/1819994/000181999425000020/rklb-11102025ex991.htm`),
  '2026-02-26': src('8-K', '2026-02-26', `${ARCH}/1819994/000181999426000012/rklb-02262026ex991.htm`),
  '2026-05-07': src('8-K', '2026-05-07', `${ARCH}/1819994/000181999426000027/rklb-05072026ex991.htm`),
  '2026-08-10': src('8-K', '2026-08-10', `${ARCH}/1819994/000181999426000061/rklb-08102026ex991.htm`),
  '2026-11-09': src('8-K', '2026-11-09', `${ARCH}/1819994/000181999426000073/rklb-11092026ex991.htm`),
};

// carnet : obligations restantes du rapport déposé le jour du communiqué.
const RKLB = [
  { date: '2023-11-08', trimestre: 'T3 2023', ca: 67661, caAnPasse: 63057, cout: 52694, op: -38859, opAnPasse: -32002, carnet: 582442, guidanceT: [65000, 69000], horsSerie: true },
  // 10-K déposé le 28 février 2024, un jour après : non publié sur la ligne (précision 4).
  { date: '2024-02-27', retro: true, trimestre: 'T4 2023', ca: 59991, caAnPasse: 51762, cout: 44499, op: -47883, opAnPasse: -37223, carnet: 1046126, carnetTardif: true, guidanceT: [92000, 98000] },
  { date: '2024-05-06', retro: true, trimestre: 'T1 2024', ca: 92767, caAnPasse: 54895, cout: 68593, op: -43079, opAnPasse: -46017, carnet: 1015339, guidanceT: [105000, 110000] },
  { date: '2024-08-08', retro: true, trimestre: 'T2 2024', ca: 106251, caAnPasse: 62045, cout: 79089, op: -43274, opAnPasse: -45159, carnet: 1066627, guidanceT: [100000, 105000] },
  { date: '2024-11-12', retro: true, trimestre: 'T3 2024', ca: 104808, caAnPasse: 67661, cout: 76812, op: -51899, opAnPasse: -38859, carnet: 1047555, guidanceT: [125000, 135000] },
  { date: '2025-02-27', retro: true, trimestre: 'T4 2024', ca: 132388, caAnPasse: 59991, cout: 95571, op: -51549, opAnPasse: -47883, carnet: 1067037, guidanceT: [117000, 123000] },
  { date: '2025-05-08', trimestre: 'T1 2025', ca: 122569, caAnPasse: 92767, cout: 87322, op: -59188, opAnPasse: -43079, carnet: 1066946, guidanceT: [130000, 140000] },
  { date: '2025-08-07', trimestre: 'T2 2025', ca: 144498, caAnPasse: 106251, cout: 98110, op: -59639, opAnPasse: -43274, carnet: 995410, guidanceT: [145000, 155000] },
  { date: '2025-11-10', trimestre: 'T3 2025', ca: 155080, caAnPasse: 104808, cout: 97766, op: -58969, opAnPasse: -51899, carnet: 1095977, guidanceT: [170000, 180000] },
  { date: '2026-02-26', trimestre: 'T4 2025', ca: 179652, caAnPasse: 132388, cout: 111420, op: -51042, opAnPasse: -51549, carnet: 1847322, guidanceT: [185000, 200000] },
  { date: '2026-05-07', trimestre: 'T1 2026', ca: 200348, caAnPasse: 122569, cout: 123855, op: -55969, opAnPasse: -59188, carnet: 2219756, guidanceT: [225000, 240000] },
  { date: '2026-08-10', trimestre: 'T2 2026', ca: 234066, caAnPasse: 144498, cout: 149490, op: -57514, opAnPasse: -59639, carnet: 2355949, guidanceT: [250000, 265000] },
  { date: '2026-11-09', trimestre: 'T3 2026', ca: 267834, caAnPasse: 155080, cout: 177763, op: -79189, opAnPasse: -58969, carnet: 3572965, guidanceT: [270000, 290000] },
];

// Lignes marquées `retro` : relues le 1er décembre 2026 (v1.4, partie A), après l'entrée des
// sociétés au tracker. Une alerte qu'elles portent s'affiche « date établie rétrospectivement ».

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
  { date: '2025-02-26', retro: true, trimestre: 'T4 2024', ca: 11710, caAnPasse: 6106, cout: 5045, op: -77503, opAnPasse: -54448, carnet: 77200, guidance: g(2025, 75000, 95000) },
  { date: '2025-05-07', retro: true, trimestre: 'T1 2025', ca: 7566, caAnPasse: 7582, cout: 4315, op: -75679, opAnPasse: -52876, carnet: 71900, guidance: g(2025, 75000, 95000) },
  { date: '2025-08-06', retro: true, trimestre: 'T2 2025', ca: 20694, caAnPasse: 11381, cout: 8327, op: -160592, opAnPasse: -48941, carnet: 122300, guidance: g(2025, 82000, 100000) },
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
  { date: '2025-02-12', retro: true, trimestre: 'T4 2024', ca: 2346.4, caAnPasse: 1865.4, cout: 1476.2, op: 457.2, opAnPasse: 285.2, croissanceOrganique: org(505.2, 1865.4), carnet: 7178.8, carnetTardif: true, guidance: g(2025, 9125, 9275) },
  { date: '2025-04-23', retro: true, trimestre: 'T1 2025', ca: 2036.0, caAnPasse: 1639.1, cout: 1349.5, op: 290.7, opAnPasse: 202.6, croissanceOrganique: org(414.3, 1639.1), carnet: 7900, guidance: g(2025, 9325, 9575) },
  { date: '2025-07-30', retro: true, trimestre: 'T2 2025', ca: 2638.1, caAnPasse: 1952.8, cout: 1741.5, op: 442.4, opAnPasse: 336.0, croissanceOrganique: org(664.7, 1952.8), carnet: 8500, guidance: g(2025, 9925, 10075) },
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
  { date: '2024-12-04', retro: true, trimestre: 'T3 FY2025', ca: 210.648, caAnPasse: 164.165, cout: 53.260, op: -89.120, opAnPasse: -81.468, croissanceClients: 24, guidance: g(2025, 818, 818) },
  { date: '2025-03-12', retro: true, trimestre: 'T4 FY2025', ca: 225.521, caAnPasse: 174.175, cout: 57.010, op: -80.258, opAnPasse: -81.214, croissanceClients: 25, guidance: g(2026, 1007, 1012), hesitation: true },
  { date: '2025-05-28', retro: true, trimestre: 'T1 FY2026', ca: 229.029, caAnPasse: 186.355, cout: 56.532, op: -87.483, opAnPasse: -80.600, croissanceClients: 22, guidance: g(2026, 996, 1001) },
  { date: '2025-08-28', retro: true, trimestre: 'T2 FY2026', ca: 242.183, caAnPasse: 198.937, cout: 60.474, op: -80.618, opAnPasse: -79.381, croissanceClients: 23, guidance: g(2026, 998, 1002), hesitation: true },
  { date: '2025-12-04', trimestre: 'T3 FY2026', ca: 258.913, caAnPasse: 210.648, cout: 67.851, op: -73.311, opAnPasse: -89.120, croissanceClients: 20, guidance: g(2026, 1001, 1001) },
  { date: '2026-03-12', trimestre: 'T4 FY2026', ca: 271.153, caAnPasse: 225.521, cout: 74.320, op: -79.897, opAnPasse: -80.258, croissanceClients: 18, guidance: g(2027, 1195, 1205) },
  { date: '2026-05-28', trimestre: 'T1 FY2027', ca: 276.657, caAnPasse: 229.029, cout: 77.965, op: -79.718, opAnPasse: -87.483, croissanceClients: 17, guidance: g(2027, 1195, 1205), hesitation: true },
  { date: '2026-08-27', trimestre: 'T2 FY2027', ca: 291.981, caAnPasse: 242.183, cout: 81.563, op: -90.761, opAnPasse: -80.618, croissanceClients: 13, guidance: g(2027, 1202, 1207) },
];

// ── OKLO — pré-revenus, montants en milliers. ────────────────────────────────────────────────
// Barreau 2. Un client a versé 25 millions de dollars en mars 2024 contre un droit de préemption
// sur 100 à 500 MWe et une remise sur l'électricité future, inscrits au bilan (« Right of first
// refusal liability ») dans chaque rapport depuis. La précision 16 lève le plafond de §8 pour un
// montant inscrit aux comptes ; reste à le classer. Le barreau 3 nomme le « prépaiement », sous le
// titre « accord définitif sous conditions ». Le rapport ne parle ni de prépaiement ni d'accord
// définitif : il décrit un versement fait au titre d'une lettre d'intention, en échange d'un droit.
// La définition écrite ne le couvre pas : barreau 2. Candidat pour une v1.5.
// Jalon : « 2027 » (novembre 2024). En mars 2025, le 10-K écrit « fin 2027 ou début 2028 » et la
// lettre aux actionnaires du même jour « fin 2027 » : deux lectures, donc la plus neutre,
// « maintenue », avec le drapeau d'hésitation (§3). « 2028 » seul en novembre 2025, contre « fin
// 2027 ou début 2028 » : une seule lecture, le jalon est repoussé — « abaissée ».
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
  { date: '2024-11-14', trimestre: 'T3 2024', ca: 0, caAnPasse: 0, cout: undefined, op: -12281, opAnPasse: -4664, unites: 0, barreau: 2, jalon: 'maintenue', horsSerie: true },
  { date: '2025-03-24', retro: true, trimestre: 'T4 2024', ca: 0, caAnPasse: 0, cout: undefined, op: null, opAnPasse: null, unites: 0, barreau: 2, jalon: 'maintenue', hesitation: true, remarques: ['Jalon : le rapport annuel écrit « fin 2027 ou début 2028 », la lettre aux actionnaires du même jour « fin 2027 ». Entre « repoussé » et « répété », la lecture la plus neutre est retenue : « maintenue ».'] },
  { date: '2025-05-13', retro: true, trimestre: 'T1 2025', ca: 0, caAnPasse: 0, cout: undefined, op: -17874, opAnPasse: -7370, unites: 0, barreau: 2, jalon: 'maintenue' },
  { date: '2025-08-11', retro: true, trimestre: 'T2 2025', ca: 0, caAnPasse: 0, cout: undefined, op: -28015, opAnPasse: -17771, unites: 0, barreau: 2, jalon: 'maintenue' },
  { date: '2025-11-12', retro: true, trimestre: 'T3 2025', ca: 0, caAnPasse: 0, cout: undefined, op: -36309, opAnPasse: -12282, unites: 0, barreau: 2, jalon: 'abaissee', remarques: ['Jalon : « 2028 », contre « fin 2027 ou début 2028 » à la publication précédente — repoussé.'] },
  { date: '2026-03-17', trimestre: 'T4 2025', ca: 0, caAnPasse: 0, cout: undefined, op: null, opAnPasse: null, unites: 0, barreau: 2, jalon: 'maintenue' },
  { date: '2026-05-12', trimestre: 'T1 2026', ca: 0, caAnPasse: 0, cout: undefined, op: -51200, opAnPasse: -17900, unites: 0, barreau: 2, jalon: 'maintenue' },
  { date: '2026-08-07', trimestre: 'T2 2026', ca: 1210, caAnPasse: 0, cout: 721, op: -73190, opAnPasse: -28015, unites: 0, barreau: 2, jalon: 'maintenue' },
  { date: '2026-11-06', trimestre: 'T3 2026', ca: 1861, caAnPasse: 0, cout: 1089, op: -71017, opAnPasse: -36309, unites: 0, barreau: 2, jalon: 'maintenue', hesitation: true },
];

// ── Construction des publications ────────────────────────────────────────────

const RELECTURE = '2026-12-01'; // jour de la relecture v1.4 des cinq fiches

/** Champs facultatifs d'une ligne : relecture rétrospective, remarques sourcées. */
function completer(pub, l, source) {
  if (l.retro) pub.lecture_retrospective = RELECTURE;
  if (l.remarques) pub.remarques = l.remarques.map((texte) => ({ texte, source }));
  return pub;
}

const pts = (n) => n.toFixed(2).replace('.', ',');

/** Série d'un industriel ou d'une plateforme. indicateurDemande : §2, fixé à l'entrée. */
function serie(lignes, sources, { caThese = false, indicateurDemande = 'carnet', demiArrondiCarnet = 0 } = {}) {
  const out = [];
  let croissancePrecedente = null, carnetPrecedent = null, guidancePrecedente = null, clientsPrecedent = null;
  for (const l of lignes) {
    // Précision 10 : la croissance organique remplace la croissance publiée quand le communiqué
    // l'imprime pour le chiffre d'affaires de la thèse.
    const c = l.croissanceOrganique !== undefined
      ? l.croissanceOrganique
      : croissance(caThese ? l.caThese : l.ca, caThese ? l.caTheseAnPasse : l.caAnPasse);
    if (!l.horsSerie) {
      const sensD1 = sensEcart(c, croissancePrecedente);
      // Un sens de D1 obtenu à moins d'un quart de point du seuil est écrit sur la ligne, avec
      // les deux taux : le lecteur doit voir qu'il tient à peu.
      const ecart = c !== null && croissancePrecedente !== null ? Math.abs(c - croissancePrecedente) : null;
      const remarques = (l.remarques || []).slice();
      if (ecart !== null && sensD1 !== 'stable' && ecart - 1 < 0.25) {
        remarques.push(`D1 : croissance de ${pts(c)} % contre ${pts(croissancePrecedente)} % à la publication précédente, soit ${pts(ecart)} point d’écart pour un seuil de 1 point : le sens tient à ${pts(ecart - 1)} point.`);
      }
      out.push(completer(publication({
        date: l.date, trimestre: l.trimestre, source: sources[l.date],
        d1: sensD1,
        d2: sensDemandeEngagee(indicateurDemande, {
          // Précision 4 : un rapport déposé APRÈS le communiqué ne compte pas sur la ligne, mais
          // sert de précédent à la suivante (`carnetTardif`).
          carnet: l.carnetTardif ? null : l.carnet, carnetPrecedent, demiArrondiCarnet, ca: l.ca,
          croissanceClients: l.croissanceClients, croissanceClientsPrecedente: clientsPrecedent,
        }),
        d4: sensMargeOperationnelle(l.op, l.ca, l.opAnPasse, l.caAnPasse),
        statut: statutPrevision(l, guidancePrecedente), margeBrute: etatMargeBrute(l.ca, l.cout),
        drapeaux: l.hesitation ? [{ code: 'hesitation', source: sources[l.date] }] : [],
      }), { ...l, remarques: remarques.length ? remarques : undefined }, sources[l.date]));
    }
    croissancePrecedente = c;
    carnetPrecedent = l.carnet;
    clientsPrecedent = l.croissanceClients;
    if (l.guidance != null) guidancePrecedente = l.guidance;
  }
  return out;
}

/** Série « pré-revenus » : D1 par unités livrées, D2 par barreau. */
function seriePreRevenus(lignes, sources) {
  const out = [];
  let unitesPrecedent = null, barreauPrecedent = null;
  for (const l of lignes) {
    // §4 : « Zéro livraison puis zéro livraison vaut stable » ; sans trimestre précédent, non publié.
    const d1 = sensUnites(l.unites, unitesPrecedent);
    // §4 : barreau gagné → hausse, barreau perdu → baisse ; sans publication précédente, non publié.
    const d2 = sensBarreau(l.barreau, barreauPrecedent);
    if (!l.horsSerie) {
      out.push(completer(publication({
        date: l.date, trimestre: l.trimestre, source: sources[l.date],
        d1, d2, d4: sensMargeOperationnelle(l.op, l.ca, l.opAnPasse, l.caAnPasse),
        statut: l.jalon, margeBrute: etatMargeBrute(l.ca, l.cout),
        drapeaux: l.hesitation ? [{ code: 'hesitation', source: sources[l.date] }] : [],
      }), l, sources[l.date]));
    }
    unitesPrecedent = l.unites;
    barreauPrecedent = l.barreau;
  }
  return out;
}

// ── Catalogue ────────────────────────────────────────────────────────────────

const ENTREPRISES = [
  {
    id: 'centrus-energy', nom: 'Centrus Energy', recit: 'Uranium et cycle du combustible — enrichissement américain, dont le HALEU', archetype: 'industriel',
    ca_these: { valeur: 'Chiffre d’affaires du segment LEU (uranium faiblement enrichi)', source: CENTRUS_SRC['2026-11-04'] },
    indicateur_demande: { type: 'carnet', valeur: 'Carnet de commandes publié à chaque trimestre', source: CENTRUS_SRC['2026-11-04'] },
  },
  {
    id: 'rocket-lab', nom: 'Rocket Lab', recit: 'Spatial — lanceurs et systèmes spatiaux', archetype: 'industriel',
    ca_these: { valeur: 'Chiffre d’affaires total (lancement et systèmes spatiaux)', source: RKLB_SRC['2026-11-09'] },
    indicateur_demande: { type: 'carnet', valeur: 'Carnet de commandes (obligations restantes du rapport déposé le jour du communiqué)', source: RKLB_SRC['2026-11-09'] },
  },
  {
    id: 'ionq', nom: 'IonQ', recit: 'Informatique quantique — systèmes à ions piégés et accès infonuagique', archetype: 'industriel',
    ca_these: { valeur: 'Chiffre d’affaires total (informatique quantique)', source: IONQ_SRC['2026-11-05'] },
    indicateur_demande: { type: 'carnet', valeur: 'Obligations de prestation restantes (RPO), lues dans le rapport déposé le jour du communiqué', source: IONQ_SRC['2026-11-05'] },
  },
  {
    id: 'vertiv', nom: 'Vertiv', recit: 'Refroidissement liquide et infrastructure de centre de données', archetype: 'industriel',
    ca_these: { valeur: 'Chiffre d’affaires total (infrastructure de centre de données), en croissance organique', source: VRT_SRC['2026-10-28'] },
    indicateur_demande: { type: 'carnet', valeur: 'Carnet de commandes, publié par intermittence et arrondi au dixième de milliard ; les commandes ne le sont qu’en croissance', source: VRT_SRC['2026-02-11'] },
  },
  {
    id: 'sentinelone', nom: 'SentinelOne', recit: 'Cybersécurité — protection des terminaux pilotée par l’IA', archetype: 'plateforme',
    ca_these: { valeur: 'Chiffre d’affaires total (plateforme Singularity)', source: S_SRC['2026-08-27'] },
    indicateur_demande: { type: 'clients', valeur: 'Nombre de clients à plus de 100 000 dollars d’ARR', source: S_SRC['2026-08-27'] },
  },
  {
    id: 'oklo', nom: 'Oklo', recit: 'Petits réacteurs nucléaires — centrale Aurora', archetype: 'pre-revenus',
    ca_these: { valeur: 'Unités livrées — aucun réacteur mis en service à ce jour', source: OKLO_SRC['2026-11-06'] },
    indicateur_demande: { type: 'barreau-reservations', valeur: 'Barreau d’engagement et réservations', source: OKLO_SRC['2026-11-06'] },
  },
  {
    id: 'agility-robotics', nom: 'Agility Robotics', recit: 'Robotique humanoïde — robot Digit pour la logistique', archetype: 'pre-revenus',
    ca_these: { valeur: 'Unités livrées — aucune publication de résultats propre à ce jour', source: src('10-Q', '2026-11-13', `${ARCH}/2074973/000121390026119801/ea0311936-10q_agility.htm`) },
    indicateur_demande: { type: 'non-publie' },
  },
];

const FICHIERS = {
  'centrus-energy': { publications: serie(CENTRUS, CENTRUS_SRC, { caThese: true }), evenements_commerciaux: [] },
  'rocket-lab': { publications: serie(RKLB, RKLB_SRC, {}), evenements_commerciaux: [] },
  ionq: { publications: serie(IONQ, IONQ_SRC, {}), evenements_commerciaux: [] },
  vertiv: { publications: serie(VRT, VRT_SRC, { demiArrondiCarnet: 50 }), evenements_commerciaux: [] },
  sentinelone: { publications: serie(SENTINELONE, S_SRC, { indicateurDemande: 'clients' }), evenements_commerciaux: [] },
  // Les engagements d'Oklo (Switch, Meta) sont décrits dans les 10-Q mais leurs dates de signature
  // exactes ne figurent pas dans les documents lus : aucun événement n'est daté ici plutôt que d'en
  // inventer la date. Le barreau 2 qu'ils établissent est sous le seuil de la Bascule commerciale (4).
  oklo: { publications: seriePreRevenus(OKLO, OKLO_SRC), evenements_commerciaux: [] },
  // Agility : le 10-Q du 13 novembre 2026 couvre la SPAC d'avant fusion (clôture le 4 novembre 2026),
  // pas Agility Robotics. Aucune publication de résultats propre à lire à ce jour.
  'agility-robotics': { publications: [], evenements_commerciaux: [] },
};

// ── Écriture ─────────────────────────────────────────────────────────────────

const catalogue = {
  methode_version: '1.4',
  methode_document: 'docs/tracker-methode.md',
  entreprises: ENTREPRISES.map((e) => ({ ...e, entree_tracker: JOUR, fichier: `data/tracker/${e.id}.json` })),
};
writeFileSync(new URL('data/tracker/entreprises.json', RACINE), JSON.stringify(catalogue, null, 2) + '\n');

for (const e of ENTREPRISES) {
  const f = FICHIERS[e.id];
  writeFileSync(new URL(`data/tracker/${e.id}.json`, RACINE),
    JSON.stringify({ entreprise: e.id, methode_version: '1.4', ...f }, null, 2) + '\n');
}

const total = ENTREPRISES.reduce((n, e) => n + FICHIERS[e.id].publications.length, 0);
console.log(`${ENTREPRISES.length} sociétés, ${total} publications écrites dans data/tracker/`);
for (const e of ENTREPRISES) console.log(`  ${e.id.padEnd(18)} ${String(FICHIERS[e.id].publications.length).padStart(2)} publication(s)`);
