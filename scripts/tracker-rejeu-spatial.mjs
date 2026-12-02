/**
 * scripts/tracker-rejeu-spatial.mjs — Rejeu de l'univers spatial tiré par règle.
 *
 * Univers, filtres et règles de mesure : docs/tracker-univers-spatial.md, publié le 22 novembre
 * 2026 AVANT toute lecture. Méthode appliquée : v1.3 figée (docs/tracker-methode.md), par les
 * mêmes calculateurs que la collecte publique (scripts/lib/tracker-sens.mjs).
 *
 * CES FICHES NE SONT PAS PUBLIÉES. Elles vivent dans data/rejeu-spatial/, que le site ne lit pas.
 * La règle d'hygiène du protocole l'exige : publier une société de l'univers parce qu'elle a bonne
 * mine reviendrait à choisir ses cas en connaissant leur sort — le défaut même qu'on corrige.
 * Seule exception, inscrite au protocole : Rocket Lab, entrée au tracker la veille du tirage.
 *
 * Lancer : node scripts/tracker-rejeu-spatial.mjs
 */
import { writeFileSync, mkdirSync } from 'node:fs';
import {
  croissance, sensEcart, sensDemandeEngagee, sensMargeOperationnelle, sensUnites, sensBarreau,
  etatMargeBrute, statutPrevision, src, g, publication,
} from './lib/tracker-sens.mjs';

const RACINE = new URL('../', import.meta.url);
const ARCH = 'https://www.sec.gov/Archives/edgar/data';

// ═════════════════════════════════════════════════════════════════════════════
// VIRGIN GALACTIC (SPCE) — pré-revenus
//
// Ce que la société publie, et ce qu'elle ne publie pas — constaté sur douze publications :
//  · AUCUNE ligne de coût des ventes au compte de résultat → garde-fou de marge brute SANS OBJET
//    sur toute la série (§6, « si la société ne présente aucune ligne de coût des ventes »).
//  · Aucun décompte trimestriel de vols spatiaux. Le seul chiffre publié est annuel
//    (« six vols en six mois en 2023 ») → D1, qui compte les unités livrées, reste muet partout.
//  · Aucun nombre de réservations ni de futurs astronautes, jusqu'au T3 2026 (« 100+ astronautes »,
//    réouverture des ventes à 850 000 dollars le siège) → D2 ne bouge que par le barreau.
//  · Le barreau reste 3 sur toute la série : des particuliers ont versé des acomptes et la société
//    les mentionne à chaque communiqué (« membership fees » puis « access fees related to future
//    astronauts »). §8, barreau 3 : « réservations de particuliers avec acompte ». Les ventes ont
//    été fermées puis rouvertes, mais le barreau est « le plus haut atteint » : il ne redescend pas.
//  · D3 porte donc presque seule la série, par le jalon daté du premier vol commercial.
//
// Montants en milliers de dollars, tels qu'imprimés dans l'annexe 99.1 de chaque 8-K.
// `cout: undefined` = aucune ligne de coût des ventes présentée.
// ═════════════════════════════════════════════════════════════════════════════

const SPCE_SRC = {
  '2023-11-08': src('8-K', '2023-11-08', `${ARCH}/1706946/000170694623000133/spce-2023q3_8kprexhibit991.htm`),
  '2024-02-27': src('8-K', '2024-02-27', `${ARCH}/1706946/000170694624000036/spce-20231231_991pressrele.htm`),
  '2024-05-07': src('8-K', '2024-05-07', `${ARCH}/1706946/000170694624000102/spce-2024q1_8kprexhibit991.htm`),
  '2024-08-07': src('8-K', '2024-08-07', `${ARCH}/1706946/000170694624000173/spce-2024q2_8kprexhibit991.htm`),
  '2024-11-06': src('8-K', '2024-11-06', `${ARCH}/1706946/000170694624000234/spce-2024q3_8kprexhibit991.htm`),
  '2025-02-26': src('8-K', '2025-02-26', `${ARCH}/1706946/000170694625000036/spce-20241231_991pressrele.htm`),
  '2025-05-15': src('8-K', '2025-05-15', `${ARCH}/1706946/000170694625000077/spce-2025q1_8kprexhibit991.htm`),
  '2025-08-06': src('8-K', '2025-08-06', `${ARCH}/1706946/000170694625000130/spce-2025q2_8kprexhibit991.htm`),
  '2025-11-13': src('8-K', '2025-11-13', `${ARCH}/1706946/000170694625000149/spce-2025q3_8kprexhibit991.htm`),
  '2026-03-30': src('8-K', '2026-03-30', `${ARCH}/1706946/000170694626000017/spce-20251231_991pressrele.htm`),
  '2026-05-14': src('8-K', '2026-05-14', `${ARCH}/1706946/000170694626000067/spce-2026q1_8kprexhibit991.htm`),
  '2026-08-12': src('8-K', '2026-08-12', `${ARCH}/1706946/000170694626000126/spce-2026q2_8kprexhibit991.htm`),
  '2026-11-12': src('8-K', '2026-11-12', `${ARCH}/1706946/000119312526458580/d183696dex991.htm`),
};

// jalon : la date annoncée pour le premier vol commercial, telle qu'imprimée.
// statut : le statut de prévision qui en découle (§5) — un jalon repoussé vaut « abaissée ».
const SPCE = [
  { date: '2023-11-08', trimestre: 'T3 2023', ca: 1700, caAnPasse: 800, cout: undefined, op: -114272, opAnPasse: -145561, unites: null, barreau: 3, jalon: '2026', statut: 'maintenue', horsSerie: true },
  { date: '2024-02-27', trimestre: 'T4 2023', ca: 2809, caAnPasse: 869, cout: undefined, op: -114265, opAnPasse: -153311, unites: null, barreau: 3, jalon: '2026', statut: 'maintenue' },
  { date: '2024-05-07', trimestre: 'T1 2024', ca: 1985, caAnPasse: 392, cout: undefined, op: -111158, opAnPasse: -163406, unites: null, barreau: 3, jalon: '2026', statut: 'maintenue' },
  { date: '2024-08-07', trimestre: 'T2 2024', ca: 4220, caAnPasse: 1871, cout: undefined, op: -101790, opAnPasse: -139566, unites: null, barreau: 3, jalon: '2026', statut: 'maintenue' },
  { date: '2024-11-06', trimestre: 'T3 2024', ca: 402, caAnPasse: 1728, cout: undefined, op: -81728, opAnPasse: -114272, unites: null, barreau: 3, jalon: '2026', statut: 'maintenue' },
  { date: '2025-02-26', trimestre: 'T4 2024', ca: 400, caAnPasse: 2800, cout: undefined, op: -81953, opAnPasse: -114265, unites: null, barreau: 3, jalon: '2026', statut: 'maintenue' },
  // « Summer 2026 » précise l'année sans la repousser : un jalon précisé n'est pas un jalon avancé.
  { date: '2025-05-15', trimestre: 'T1 2025', ca: 500, caAnPasse: 2000, cout: undefined, op: -88448, opAnPasse: -111158, unites: null, barreau: 3, jalon: 'été 2026', statut: 'maintenue' },
  // « Fall of 2026 » après « Summer 2026 » : jalon repoussé, sans ambiguïté.
  { date: '2025-08-06', trimestre: 'T2 2025', ca: 400, caAnPasse: 4200, cout: undefined, op: -69942, opAnPasse: -101790, unites: null, barreau: 3, jalon: 'automne 2026', statut: 'abaissee' },
  // « Q4 2026 » après « fall of 2026 » : l'automne commence le 22 septembre, le quatrième trimestre
  // le 1er octobre. Les deux lectures — repoussé de quelques jours, ou simplement reformulé — se
  // défendent. §3 : on retient la plus neutre, et la ligne porte le drapeau « hésitation ».
  { date: '2025-11-13', trimestre: 'T3 2025', ca: 400, caAnPasse: 400, cout: undefined, op: -66166, opAnPasse: -81728, unites: null, barreau: 3, jalon: 'T4 2026', statut: 'maintenue', hesitation: true },
  { date: '2026-03-30', trimestre: 'T4 2025', ca: 300, caAnPasse: 400, cout: undefined, op: -60787, opAnPasse: -81953, unites: null, barreau: 3, jalon: 'T4 2026', statut: 'maintenue' },
  { date: '2026-05-14', trimestre: 'T1 2026', ca: 227, caAnPasse: 461, cout: undefined, op: -65592, opAnPasse: -88448, unites: null, barreau: 3, jalon: 'T4 2026', statut: 'maintenue' },
  // « February 2027 rather than the fourth quarter of 2026 » : la société dit elle-même le report.
  { date: '2026-08-12', trimestre: 'T2 2026', ca: 100, caAnPasse: 400, cout: undefined, op: -64926, opAnPasse: -69942, unites: null, barreau: 3, jalon: 'février 2027', statut: 'abaissee' },
  { date: '2026-11-12', trimestre: 'T3 2026', ca: 427, caAnPasse: 365, cout: undefined, op: -58994, opAnPasse: -66166, unites: null, barreau: 3, jalon: 'début T2 2027', statut: 'abaissee' },
];

// ═════════════════════════════════════════════════════════════════════════════
// AST SPACEMOBILE (ASTS) — pré-revenus
//
// ARCHÉTYPE FIXÉ AVANT LECTURE (§2, « ils ne changent plus ensuite ») : au tirage de l'univers,
// le 31 janvier 2024, AST n'avait aucun revenu lié à sa thèse. C'est donc un pré-revenus, et il
// le reste quand le chiffre d'affaires apparaît puis atteint 42 millions au T3 2026.
//
// DIX-SEPT 8-K RUBRIQUE 2.02, DOUZE LIGNES. Cinq de ces dépôts ne sont pas des résultats
// trimestriels : quatre annonces de financement (22 janvier 2025, 24 juillet 2025, 21 octobre
// 2025, 15 juillet 2026) et une liste de facteurs de risque (11 février 2026). Précision 2 :
// « une pré-annonce ou un point d'activité publié entre deux publications de résultats ne crée
// pas de ligne ». Vérifié un par un, aucun ne porte de prévision ni de jalon qui ne soit repris
// à la publication de résultats suivante.
//
// LE BARREAU MONTE DEUX FOIS, 2 → 3 → 4, ET LE PLAFOND PAR DÉFAUT DE §8 NE VAUT QUE POUR LES
// ANNONCES. C'est le point qu'une première lecture, le 22 novembre 2026, avait manqué.
//
// Ce que les huit 8-K rubrique 1.01 déposés depuis février 2024 contiennent, chacun ouvert et sa
// rubrique 1.01 lue : deux pactes d'actionnaires (7 juin 2024, 7 février 2025), trois conventions
// de placement d'actions au fil de l'eau (5 septembre 2024, 13 mai 2025, 7 octobre 2025 —
// « Equity Distribution Agreement », textuellement) et trois pièces de l'acquisition du spectre
// Ligado, où AST est l'ACHETEUR (7 janvier, 24 mars et 26 juin 2025). AUCUN accord côté client.
// Donc les accords commerciaux annoncés — « 6-year definitive commercial agreement » avec AT&T en
// mai 2024, « definitive commercial agreement through 2034 » avec Vodafone en mars 2025 — restent
// plafonnés au barreau 2 : « par défaut, une ANNONCE qui n'a pas donné lieu au dépôt d'un 8-K
// rubrique 1.01 ne dépasse pas le barreau 2 ».
//
// Mais le plafond porte sur des annonces, et les COMPTES ne sont pas des annonces. Le 10-K de
// l'exercice 2024, déposé le 3 mars 2025 — la veille du communiqué du T4 2024, donc admissible
// (précision 4) —, porte trois faits que le barreau 3 nomme mot pour mot :
//  · « As of December 31, 2024, $42.0 million of contract liabilities were recorded for ADVANCE
//    PAYMENTS RECEIVED but associated performance obligations not yet satisfied related to the
//    Company's SpaceMobile Service and resale of gateway equipment. There were NO contract
//    liabilities as of December 31, 2023. » → « prépaiement », et apparu dans l'exercice.
//  · « Verizon will make (i) an initial $20.0 million commercial payment for prepaid service
//    revenue […] and (ii) a second $45.0 million commercial payment ». → prépaiement encore.
//  · « AST LLC and AT&T entered into the AT&T Commercial Agreement for AST LLC to provide, and
//    AT&T TO PURCHASE access to and utilize our network ». → obligation d'achat, mais le service
//    attendait encore l'autorisation de la FCC : « signé mais suspendu à […] une licence ».
// Les deux membres du barreau 3 — prépaiement ET accord définitif sous conditions — sont donc
// réunis au T4 2024. Le barreau 3, et non 4 : §8 réserve le 4 au « contrat ferme », et une
// obligation d'achat suspendue à une licence n'est pas ferme.
//
// LA CONDITION TOMBE AU T1 2026. Le communiqué du 11 mai 2026 : « FCC authorizes commercial
// SpaceMobile Service in the United States with grant of Supplemental Coverage from Space ».
// L'obligation d'achat d'AT&T n'est plus suspendue à une licence → barreau 4, et la BASCULE
// COMMERCIALE est émise ce jour-là. Première du rejeu.
//
// LE BARREAU 5 N'EST PAS ATTEINT, et c'est la société qui le dit. Il exige un chiffre d'affaires
// « lié à la thèse » ; or AST répète dans chaque dépôt, jusqu'au T3 2026 inclus : « to date, the
// Company has not generated any revenues from its SpaceMobile Service ». Ses 42 millions du
// T3 2026 sont 20,6 de passerelles revendues aux opérateurs et 21,8 de prestations pour l'État
// américain — de l'argent reçu de plusieurs clients, mais pas du service de la thèse.
//
// D1 N'EST RELEVÉ QUE LÀ OÙ UN ÉNONCÉ IMPRIMÉ FIXE LE COMPTE DU TRIMESTRE. AST ne publie ni
// décompte trimestriel de lancements, ni total en orbite à la date de clôture. La règle tenue,
// uniforme sur les douze lignes : le compte est relevé quand le communiqué du jour imprime soit
// un lancement accompli DANS le trimestre, soit une date de lancement POSTÉRIEURE à la clôture —
// ce dernier cas fixant le compte à zéro sans ambiguïté. Partout ailleurs, non publié.
//
//  · T2 2024 : « first 5 commercial satellites on target for […] launch in first half of
//    September » — un lancement de septembre ne peut pas avoir eu lieu au 30 juin. Zéro.
//  · T3 2024 : « first five commercial BlueBird satellites achieved successful initial
//    operations », « all five satellites successfully unfolded as of late October ». Cinq.
//  · T4 2024 : « the first five BlueBird satellites in orbit today » — les mêmes cinq. Zéro.
//  · T1 2025 : « first Block 2 BlueBird […] orbital launch scheduled during July 2025 ». Zéro.
//  · T2 2025 : « FM1 […] expected to be ready to ship in August 2025 […] becoming AST
//    SpaceMobile's seventh satellite in orbit » — six en orbite, inchangé. Zéro.
//  · T3 2025 : « shipment of BlueBird 6 to India with launch expected in first half of
//    December ». Zéro.
//  · T4 2025 : « successfully completed unfolding of BlueBird 6 », lancé le 23 décembre. Un.
//  · T1 2026, T2 2026, T3 2026 : NON PUBLIÉ. Le communiqué du T2 2026 écrit « orbital launch of
//    BlueBird 8-13 marks six spacecraft launched within 50 days, increasing network to 13
//    in-orbit spacecraft » — six satellites à cheval sur la clôture du 30 juin, et les 13 sont
//    comptés à la date du communiqué, pas à celle de la clôture. Aucune répartition par
//    trimestre n'est imprimée, ni là ni dans les communiqués voisins. §3 : on retient la lecture
//    la plus neutre, donc la dimension ne compte pas.
//
// CORRECTION DU 23 NOVEMBRE 2026, consignée. La première lecture attribuait trois lancements au
// T2 2026 (BlueBirds 11, 12 et 13) sur la foi d'un résumé, là où le communiqué dit « recent » au
// 10 août — soit après la clôture — et ne répartit rien. Elle laissait par ailleurs muets quatre
// trimestres que des énoncés imprimés déterminent. Les deux corrections vont en sens contraire,
// et la seconde l'emporte : la Bascule quitte le T2 2026 pour le T4 2025, trois trimestres plus
// tôt. Relire au mécanique ce qu'un résumé avait rendu a déplacé l'alerte.
//
// PERTE D'EXPLOITATION = CA − TOTAL DES CHARGES D'EXPLOITATION, les deux balisés dans le 10-Q
// déposé le JOUR MÊME de la publication (précision 4 l'admet, précision 8 est satisfaite puisque
// c'est le document du jour). Source unique pour toute la série, au lieu d'un assemblage : AST a
// cessé de baliser `OperatingIncomeLoss` après 2021, et ses communiqués impriment par endroits
// la perte AVANT IMPÔT, qu'il ne faut pas confondre avec la perte d'exploitation. Contrôle fait :
// les charges comparatives sont identiques d'un dépôt à l'autre (aucun retraitement), et au T4
// 2025 la soustraction donne 54 305 − 126 582 = −72 277, la perte que la société imprime.
// Les trois quatrièmes trimestres viennent de la colonne trimestrielle du communiqué annuel.
//
// LA PRÉCISION 1 MUET D4 SUR SIX LIGNES. Tant que le trimestre comparatif est à zéro de chiffre
// d'affaires, la marge passée n'existe pas ; et au T1 2025 c'est le comparatif lui-même qui est
// non calculable (55 500 de perte pour 500 de chiffre d'affaires, soit cent onze fois).
//
// Montants en milliers de dollars. `cout: undefined` = aucune ligne de coût des ventes présentée
// — c'est le cas jusqu'au T2 2025 inclus ; la ligne apparaît au T3 2025 et le garde-fou de marge
// brute devient applicable en cours de série.
// ═════════════════════════════════════════════════════════════════════════════

const ASTS_SRC = {
  '2024-04-01': src('8-K', '2024-04-01', `${ARCH}/1780312/000095017024039386/asts-ex99_1.htm`),
  '2024-05-15': src('8-K', '2024-05-15', `${ARCH}/1780312/000095017024060494/asts-ex99_1.htm`),
  '2024-08-14': src('8-K', '2024-08-14', `${ARCH}/1780312/000095017024097095/asts-ex99_1.htm`),
  '2024-11-14': src('8-K', '2024-11-14', `${ARCH}/1780312/000095017024127096/asts-ex99_1.htm`),
  '2025-03-04': src('8-K', '2025-03-04', `${ARCH}/1780312/000095017025031954/asts-ex99_1.htm`),
  '2025-05-12': src('8-K', '2025-05-12', `${ARCH}/1780312/000095017025069317/asts-ex99_1.htm`),
  '2025-08-11': src('8-K', '2025-08-11', `${ARCH}/1780312/000095017025106610/asts-ex99_1.htm`),
  '2025-11-10': src('8-K', '2025-11-10', `${ARCH}/1780312/000119312525274360/asts-ex99_1.htm`),
  '2026-03-02': src('8-K', '2026-03-02', `${ARCH}/1780312/000178031226000005/asts-ex99_1.htm`),
  '2026-05-11': src('8-K', '2026-05-11', `${ARCH}/1780312/000119312526216946/asts-ex99_1.htm`),
  '2026-08-10': src('8-K', '2026-08-10', `${ARCH}/1780312/000119312526342540/asts-ex99_1.htm`),
  '2026-11-09': src('8-K', '2026-11-09', `${ARCH}/1780312/000119312526453758/asts-ex99_1.htm`),
};

// guidance : prévision chiffrée, avec la période qu'elle vise. AST chiffre pour la première fois
// le 12 mai 2025 (second semestre 2025), puis l'exercice 2026 le 11 mai 2026. Un changement de
// période donne « nouvelle » (§5). Avant cela, D3 s'appuierait sur un jalon daté — mais aucune
// des cinq premières publications n'annonce de DATE de début de service commercial : D3 est
// non publié, et `statut` le dit.
const ASTS = [
  { date: '2024-04-01', trimestre: 'T4 2023', ca: 0, caAnPasse: 0, cout: undefined, op: -60878, opAnPasse: -42607, unites: null, barreau: 2, statut: 'non-publie' },
  { date: '2024-05-15', trimestre: 'T1 2024', ca: 500, caAnPasse: 0, cout: undefined, op: -55500, opAnPasse: -44500, unites: null, barreau: 2, statut: 'non-publie' },
  // « Zero launches in Q2 2024 ; no operational satellites in orbit as of June 30 » : zéro énoncé.
  { date: '2024-08-14', trimestre: 'T2 2024', ca: 900, caAnPasse: 0, cout: undefined, op: -62993, opAnPasse: -50380, unites: 0, barreau: 2, statut: 'non-publie' },
  // Les cinq premiers Block 1 BlueBird lancés le 12 septembre 2024 : premières livraisons après zéro.
  { date: '2024-11-14', trimestre: 'T3 2024', ca: 1100, caAnPasse: 0, cout: undefined, op: -65546, opAnPasse: null, unites: 5, barreau: 2, statut: 'non-publie' },
  { date: '2025-03-04', trimestre: 'T4 2024', ca: 1918, caAnPasse: 0, cout: undefined, op: -58724, opAnPasse: -60878, unites: 0, barreau: 3, statut: 'non-publie' },
  // Première prévision chiffrée : « revenue of $50.0 million to $75.0 million in the second half 2025 ».
  { date: '2025-05-12', trimestre: 'T1 2025', ca: 718, caAnPasse: 500, cout: undefined, op: -62963, opAnPasse: -55500, unites: 0, barreau: 3, guidance: g('2025-S2', 50000, 75000) },
  // « No launches occurred during Q2 2025 » : zéro énoncé, mais le trimestre précédent ne l'était pas.
  { date: '2025-08-11', trimestre: 'T2 2025', ca: 1156, caAnPasse: 900, cout: undefined, op: -72797, opAnPasse: -62993, unites: 0, barreau: 3, guidance: g('2025-S2', 50000, 75000) },
  // Une ligne de coût des ventes apparaît ici (5 511) : le garde-fou devient applicable.
  { date: '2025-11-10', trimestre: 'T3 2025', ca: 14739, caAnPasse: 1100, cout: 5511, op: -79676, opAnPasse: -65546, unites: 0, barreau: 3, guidance: g('2025-S2', 50000, 75000) },
  // Coût des ventes du trimestre : 35 216 de l'exercice moins 5 511 des neuf mois publiés.
  // Aucune prévision chiffrée pour 2026 (« revenue expected to grow »), aucune date de service : D3 muet.
  { date: '2026-03-02', trimestre: 'T4 2025', ca: 54305, caAnPasse: 1918, cout: 29705, op: -72277, opAnPasse: -58724, unites: 1, barreau: 3, statut: 'non-publie' },
  { date: '2026-05-11', trimestre: 'T1 2026', ca: 14735, caAnPasse: 718, cout: 11649, op: -149412, opAnPasse: -62963, unites: null, barreau: 4, guidance: g(2026, 150000, 200000) },
  // « Orbital launch of BlueBird 8-13 marks six spacecraft launched within 50 days » : six
  // satellites à cheval sur la clôture du 30 juin, sans aucune répartition publiée. Non publié.
  { date: '2026-08-10', trimestre: 'T2 2026', ca: 31500, caAnPasse: 1156, cout: 23567, op: -297597, opAnPasse: -72797, unites: null, barreau: 4, guidance: g(2026, 150000, 200000) },
  { date: '2026-11-09', trimestre: 'T3 2026', ca: 42321, caAnPasse: 14739, cout: 25314, op: -168705, opAnPasse: -79676, unites: null, barreau: 4, guidance: g(2026, 150000, 200000) },
];

// ═════════════════════════════════════════════════════════════════════════════
// GLOBALSTAR (GSAT) — plateforme
//
// ARCHÉTYPE FIXÉ AVANT LECTURE : au tirage, Globalstar vendait déjà un service récurrent
// (224 millions de dollars en 2023). Plateforme, donc.
//
// CA DE LA THÈSE : le chiffre d'affaires de SERVICE, hors ventes de terminaux — « le segment qui
// porte le récit, hors activités annexes ». La capacité en gros vendue à Apple serait plus pure
// encore, mais elle n'est pas isolée dans chacun des douze communiqués : le retenir aurait
// demandé de reconstituer une série par recoupements. Le chiffre de service, lui, est imprimé
// partout, et c'est la ligne que la société met en avant. Choix de paramètre, consigné (§2).
//
// INDICATEUR DE DEMANDE : le nombre d'abonnés, et c'est le seul choix possible. Globalstar ne
// publie AUCUN carnet de commandes dans ses communiqués — vérifié sur les douze. Il ne publie pas
// non plus d'abonnés en fin de période : seulement des abonnés MOYENS du trimestre, par catégorie
// (Commercial IoT, SPOT, Duplex). Le total des trois est la seule mesure de demande disponible.
// Limite à connaître, qui ne se corrige pas : ces trois catégories sont les produits de détail
// historiques — la capacité en gros qui porte le récit n'y figure pas. D2 mesure donc la base
// d'abonnés héritée, pas la demande de la thèse.
//
// SUSPENSION DES PRÉVISIONS. Au T1 2026, « in connection with the pending Mergers with
// Amazon.com, Inc., Globalstar does not intend to […] provide updates to forward-looking
// guidance ». §3 traite ce cas nommément, par l'exemple ChargePoint : un RETRAIT de prévision
// annuelle vaut « abaissée ». La méthode ne distingue pas les motifs — elle lit le document, pas
// l'intention —, donc une suspension pour cause de fusion se classe comme une coupe. Le retrait
// ne vaut qu'UNE fois : les deux trimestres suivants n'ont plus aucune prévision, D3 y est
// « non publié ».
//
// CA TOTAL ET RÉSULTAT D'EXPLOITATION : balisés dans le 10-Q déposé le jour même (précisions 4
// et 8). Les trois quatrièmes trimestres viennent du communiqué annuel ; contrôle fait, la
// soustraction exercice moins neuf mois redonne exactement les chiffres imprimés (T4 2024 :
// perte d'exploitation de 4 249, CA de 61 177 ; T4 2025 : CA de 71 961).
//
// GARDE-FOU DE MARGE BRUTE : `cout` est le coût des services, comparé au CA TOTAL. L'appariement
// n'est pas exact — Globalstar présente aussi un coût des terminaux, non relevé ici — mais le
// verdict ne dépend pas de l'écart : le chiffre d'affaires de service dépasse à lui seul le coût
// des services d'un facteur trois sur les douze trimestres. La marge est robustement positive.
//
// Montants en milliers de dollars. Abonnés en unités. La ligne du 2 novembre 2023 est HORS SÉRIE
// (précision 7) : elle ne fournit que les valeurs précédentes de la première ligne.
// ═════════════════════════════════════════════════════════════════════════════

const GSAT_SRC = {
  '2023-11-02': src('8-K', '2023-11-02', `${ARCH}/1366868/000136686823000137/gsat20230930-ex991.htm`),
  '2024-02-28': src('8-K', '2024-02-28', `${ARCH}/1366868/000136686824000024/gsat20231231-ex991.htm`),
  '2024-05-08': src('8-K', '2024-05-08', `${ARCH}/1366868/000136686824000067/gsat20240331-ex991.htm`),
  '2024-08-08': src('8-K', '2024-08-08', `${ARCH}/1366868/000136686824000094/gsat20240630-ex991.htm`),
  '2024-11-07': src('8-K', '2024-11-07', `${ARCH}/1366868/000136686824000113/gsat20240930-ex991.htm`),
  '2025-02-27': src('8-K', '2025-02-27', `${ARCH}/1366868/000136686825000030/gsat20241231-ex991.htm`),
  '2025-05-08': src('8-K', '2025-05-08', `${ARCH}/1366868/000136686825000074/gsat20250331-ex991.htm`),
  '2025-08-07': src('8-K', '2025-08-07', `${ARCH}/1366868/000136686825000101/gsat20250630-ex991.htm`),
  '2025-11-06': src('8-K', '2025-11-06', `${ARCH}/1366868/000136686825000111/gsat20250930-ex991.htm`),
  '2026-02-27': src('8-K', '2026-02-27', `${ARCH}/1366868/000136686826000009/gsat20251231-ex991.htm`),
  '2026-05-07': src('8-K', '2026-05-07', `${ARCH}/1366868/000136686826000027/gsat20260331-ex991.htm`),
  '2026-08-06': src('8-K', '2026-08-06', `${ARCH}/1366868/000136686826000037/gsat20260630-ex991.htm`),
  '2026-11-05': src('8-K', '2026-11-05', `${ARCH}/1366868/000136686826000045/gsat20260930-ex991.htm`),
};

// croissanceClients : la croissance sur un an du total des abonnés moyens, calculée sur les
// effectifs publiés (précision 3) — jamais sur un pourcentage imprimé.
const GSAT = [
  { date: '2023-11-02', trimestre: 'T3 2023', caThese: 53643, caTheseAnPasse: 33301, ca: 57683, caAnPasse: null, cout: 13872, op: 2017, opAnPasse: null, croissanceClients: croissance(769706, 762232), guidance: null, horsSerie: true },
  { date: '2024-02-28', trimestre: 'T4 2023', caThese: 48951, caTheseAnPasse: 36375, ca: 52409, caAnPasse: 41306, cout: 15561, op: -11993, opAnPasse: -9320, croissanceClients: croissance(777945, 765285), guidance: g(2024, 225000, 250000) },
  { date: '2024-05-08', trimestre: 'T1 2024', caThese: 53465, caTheseAnPasse: 52954, ca: 56480, caAnPasse: 58644, cout: 16759, op: -4712, opAnPasse: 7191, croissanceClients: croissance(781812, 764760), guidance: g(2024, 225000, 250000) },
  { date: '2024-08-08', trimestre: 'T2 2024', caThese: 57635, caTheseAnPasse: 48648, ca: 60385, caAnPasse: 55072, cout: 18114, op: -1422, opAnPasse: 2620, croissanceClients: croissance(782593, 763317), guidance: g(2024, 235000, 250000) },
  { date: '2024-11-07', trimestre: 'T3 2024', caThese: 68908, caTheseAnPasse: 53643, ca: 72307, caAnPasse: 57683, cout: 19185, op: 9434, opAnPasse: 2017, croissanceClients: croissance(781215, 769706), guidance: g(2024, 245000, 250000) },
  { date: '2025-02-27', trimestre: 'T4 2024', caThese: 57681, caTheseAnPasse: 48951, ca: 61177, caAnPasse: 52409, cout: 19102, op: -4249, opAnPasse: -11993, croissanceClients: croissance(775556, 777945), guidance: g(2025, 260000, 285000) },
  { date: '2025-05-08', trimestre: 'T1 2025', caThese: 57067, caTheseAnPasse: 53465, ca: 60032, caAnPasse: 56480, cout: 18625, op: -8501, opAnPasse: -4712, croissanceClients: croissance(776050, 781812), guidance: g(2025, 260000, 285000) },
  { date: '2025-08-07', trimestre: 'T2 2025', caThese: 63216, caTheseAnPasse: 57635, ca: 67148, caAnPasse: 60385, cout: 19479, op: 6146, opAnPasse: -1422, croissanceClients: croissance(781231, 782593), guidance: g(2025, 260000, 285000) },
  { date: '2025-11-06', trimestre: 'T3 2025', caThese: 69635, caTheseAnPasse: 68908, ca: 73845, caAnPasse: 72307, cout: 22206, op: 10156, opAnPasse: 9434, croissanceClients: croissance(783544, 780929), guidance: g(2025, 260000, 285000) },
  { date: '2026-02-27', trimestre: 'T4 2025', caThese: 67391, caTheseAnPasse: 57681, ca: 71961, caAnPasse: 61177, cout: 22871, op: -371, opAnPasse: -4249, croissanceClients: croissance(786993, 775556), guidance: g(2026, 280000, 305000) },
  // Prévision 2026 RETIRÉE en raison de la fusion Amazon : « abaissée » (§3, exemple ChargePoint).
  { date: '2026-05-07', trimestre: 'T1 2026', caThese: 66701, caTheseAnPasse: 57067, ca: 70064, caAnPasse: 60032, cout: 23433, op: 8170, opAnPasse: -8501, croissanceClients: croissance(793745, 776050), guidance: null, statut: 'abaissee' },
  // Le retrait ne vaut qu'une fois : plus aucune prévision, donc D3 non publié.
  { date: '2026-08-06', trimestre: 'T2 2026', caThese: 59998, caTheseAnPasse: 63216, ca: 64772, caAnPasse: 67148, cout: 23602, op: -4775, opAnPasse: 6146, croissanceClients: croissance(803788, 781231), guidance: null },
  { date: '2026-11-05', trimestre: 'T3 2026', caThese: 65386, caTheseAnPasse: 69635, ca: 70903, caAnPasse: 73845, cout: 24939, op: 7611, opAnPasse: 10156, croissanceClients: croissance(808739, 783544), guidance: null },
];

// ═════════════════════════════════════════════════════════════════════════════
// ECHOSTAR (SATS) — plateforme — première ligne de l'univers (8,391 %)
//
// AUCUN 8-K RUBRIQUE 2.02. EchoStar ne dépose pas ses communiqués de résultats : elle publie et
// dépose le 10-Q ou le 10-K le même jour. La précision 4 l'admet — « un 10-Q ou un 10-K sert s'il
// est déposé au plus tard le jour de la publication » — et la parenthèse de §3 décrit l'usage
// américain, elle ne l'exige pas. La date de chaque ligne est donc celle du dépôt périodique.
// Douze dépôts entre le 1er février 2024 et aujourd'hui, donc douze lignes. Le 10-K/A du
// 30 avril 2026 est un amendement : il ne crée pas de ligne.
//
// SOCIÉTÉ EN RESTRUCTURATION VIOLENTE, et le rejeu ne l'écarte pas pour autant :
//  · Fusion inversée avec DISH au 31 décembre 2023 : DISH est le prédécesseur comptable, donc
//    l'historique présenté passe de 0,4 à 4,1 milliards par trimestre. La publication qui précède
//    la première ligne porte sur une AUTRE entité — comparer sa croissance à celle de la première
//    ligne mesurerait la fusion, pas l'activité. D1 et D2 sont donc non publiés sur la première
//    ligne, faute de valeur précédente comparable (§4, « pas de valeur précédente »).
//  · Dépréciation de 16,6 milliards au T3 2025 (abandon du réseau 5G après la cession du spectre).
//    D4 y lit une marge d'exploitation de −460 % : c'est ce que le document imprime.
//  · Cession de DISH TV en 2026 : au T3 2026 le chiffre d'affaires passe de 3,61 à 1,13 milliard
//    contre un comparatif NON retraité. D1 y lit −69 %. La méthode n'a aucune règle de périmètre
//    et en inventer une au milieu d'un rejeu l'invaliderait : le chiffre est consigné tel quel, et
//    le constat va au bilan du rejeu.
//
// CA DE LA THÈSE : le chiffre d'affaires TOTAL, par le repli de §2 (« à défaut, le chiffre
// d'affaires total »). Le segment satellite ne survit pas à la série : le 10-K de février 2024
// présente quatre segments dont « Broadband and Satellite Services », le 10-Q de novembre 2026
// n'en présente plus qu'UN SEUL. Un segment qui cesse d'être publié ne peut pas porter D1 sur
// douze trimestres, et §2 interdit de remplacer un paramètre en cours de route.
//
// INDICATEUR DE DEMANDE : le total des abonnés de fin de période des trois catégories publiées
// (Pay-TV, sans-fil, haut débit). Aucun carnet n'existe dans une activité d'abonnement. Au
// T3 2026, Pay-TV et haut débit TOMBENT À ZÉRO — cédés — et l'indicateur tel qu'il a été fixé
// cesse d'exister : §2, « la dimension devient non publié à partir de là. On ne le remplace pas ».
//
// LES QUATRIÈMES TRIMESTRES DE 2024 ET 2025 NE SONT PAS PUBLIÉS COMME TRIMESTRES. Vérifié sur les
// trois 10-K : celui de février 2024 porte des colonnes à trois mois (reliquat de la présentation
// de fusion), les deux suivants n'en portent aucune, et le balisage XBRL le confirme — aucun fait
// de 90 jours clos le 31 décembre 2024 ou 2025. Le chiffre serait calculable par soustraction
// (exercice moins neuf mois), mais rien ne permet de le vérifier contre un montant imprimé, à la
// différence de Globalstar et d'AST. Donc : CA, résultat d'exploitation et coût des ventes
// « non publié » sur ces deux lignes, et D1 non publié sur les lignes SUIVANTES, qui n'ont plus
// de croissance précédente. Les abonnés, eux, sont des soldes à une date : ils restent publiés.
//
// D3 EST MUET SUR LES DOUZE LIGNES, et c'est vérifié sur les douze. Contrôle du 24 novembre 2026,
// après la correction d'AST SpaceMobile : la première lecture ne s'appuyait que sur deux dépôts.
// Les douze ont été balayés à la recherche de tout énoncé prospectif chiffré — §5 n'exige pas une
// prévision de chiffre d'affaires, il accepte « la prévision annuelle qu'elle place en premier
// (livraisons, résultat, bénéfice par action) ». Récolte : deux occurrences, un calendrier de
// remboursement de dette (« we expect to fund this obligation from our current restricted cash »)
// et une note d'adoption de norme comptable. Aucune prévision, d'aucune grandeur. La clause du
// jalon daté de §5 ne vaut que pour un pré-revenus, donc elle ne joue pas ici — et EchoStar reste
// la seule société du rejeu à ne jamais donner le moindre chiffre prospectif.
//
// Montants en milliers de dollars, balisés dans le dépôt du jour. Abonnés en MILLIERS, tels
// qu'imprimés en millions à trois décimales dans la table de chaque dépôt.
// ═════════════════════════════════════════════════════════════════════════════

const SATS_SRC = {
  '2024-02-29': src('10-K', '2024-02-29', `${ARCH}/1415404/000155837024002209/tmb-20231231x10k.htm`),
  '2024-05-08': src('10-Q', '2024-05-08', `${ARCH}/1415404/000155837024007171/tmb-20240331x10q.htm`),
  '2024-08-09': src('10-Q', '2024-08-09', `${ARCH}/1415404/000155837024011672/tmb-20240630x10q.htm`),
  '2024-11-12': src('10-Q', '2024-11-12', `${ARCH}/1415404/000155837024015122/tmb-20240930x10q.htm`),
  '2025-02-27': src('10-K', '2025-02-27', `${ARCH}/1415404/000155837025001663/tmb-20241231x10k.htm`),
  '2025-05-09': src('10-Q', '2025-05-09', `${ARCH}/1415404/000155837025007050/tmb-20250331x10q.htm`),
  '2025-08-01': src('10-Q', '2025-08-01', `${ARCH}/1415404/000155837025009923/tmb-20250630x10q.htm`),
  '2025-11-06': src('10-Q', '2025-11-06', `${ARCH}/1415404/000110465925107277/tmb-20250930x10q.htm`),
  '2026-03-02': src('10-K', '2026-03-02', `${ARCH}/1415404/000110465926021817/tmb-20251231x10k.htm`),
  '2026-05-11': src('10-Q', '2026-05-11', `${ARCH}/1415404/000110465926058150/sats-20260331x10q.htm`),
  '2026-08-03': src('10-Q', '2026-08-03', `${ARCH}/1415404/000110465926089370/sats-20260630x10q.htm`),
  '2026-11-03': src('10-Q', '2026-11-03', `${ARCH}/1415404/000110465926121675/sats-20260930x10q.htm`),
};

// cout = coût des services + coût des ventes de matériel, les deux lignes du compte de résultat.
const SATS = [
  // Prédécesseur comptable changé : aucune valeur précédente comparable (D1 et D2 non publiés).
  { date: '2024-02-29', trimestre: 'T4 2023', ca: 4162596, caAnPasse: 4533017, cout: null, op: -852126, opAnPasse: 427514, croissanceClients: croissance(16908, 18961), guidance: null },
  { date: '2024-05-08', trimestre: 'T1 2024', ca: 4014843, caAnPasse: 4387666, cout: 2920265, op: -15244, opAnPasse: 353338, croissanceClients: croissance(16453, 18288), guidance: null },
  { date: '2024-08-09', trimestre: 'T2 2024', ca: 3952751, caAnPasse: 4356462, cout: 2915571, op: -65369, opAnPasse: 252229, croissanceClients: croissance(16310, 17751), guidance: null },
  { date: '2024-11-12', trimestre: 'T3 2024', ca: 3890984, caAnPasse: 4108874, cout: 2931173, op: -160767, opAnPasse: -31349, croissanceClients: croissance(15927, 17403), guidance: null },
  // 10-K sans colonne trimestrielle : le trimestre n'est pas publié. Les abonnés, eux, le sont.
  { date: '2025-02-27', trimestre: 'T4 2024', ca: null, caAnPasse: null, cout: null, op: null, opAnPasse: null, croissanceClients: croissance(15656, 16908), guidance: null },
  { date: '2025-05-09', trimestre: 'T1 2025', ca: 3869758, caAnPasse: 4014843, cout: 2871706, op: -88132, opAnPasse: -15244, croissanceClients: croissance(15395, 16453), guidance: null },
  { date: '2025-08-01', trimestre: 'T2 2025', ca: 3724959, caAnPasse: 3952751, cout: 2815818, op: -213408, opAnPasse: -65369, croissanceClients: croissance(15284, 16310), guidance: null },
  // Dépréciation de 16,6 milliards : marge d'exploitation de −460 %, telle qu'imprimée.
  { date: '2025-11-06', trimestre: 'T3 2025', ca: 3614258, caAnPasse: 3890984, cout: 2761887, op: -16641875, opAnPasse: -160767, croissanceClients: croissance(15469, 15927), guidance: null },
  { date: '2026-03-02', trimestre: 'T4 2025', ca: null, caAnPasse: null, cout: null, op: null, opAnPasse: null, croissanceClients: croissance(15248, 15656), guidance: null },
  { date: '2026-05-11', trimestre: 'T1 2026', ca: 3667489, caAnPasse: 3869758, cout: 2535175, op: 392847, opAnPasse: -88132, croissanceClients: croissance(14840, 15395), guidance: null },
  { date: '2026-08-03', trimestre: 'T2 2026', ca: 3576164, caAnPasse: 3724959, cout: 2347121, op: 512938, opAnPasse: -213408, croissanceClients: croissance(14388, 15284), guidance: null },
  // Pay-TV et haut débit cédés : l'indicateur de demande cesse d'exister (§2), D2 non publié.
  { date: '2026-11-03', trimestre: 'T3 2026', ca: 1127611, caAnPasse: 3614258, cout: 650839, op: 147750, opAnPasse: -16641875, croissanceClients: null, guidance: null },
];

// ═════════════════════════════════════════════════════════════════════════════
// TRIMBLE (TRMB) — plateforme — exercice 52/53 semaines, clos début janvier
//
// ARCHÉTYPE : plateforme. Au tirage, l'essentiel du chiffre d'affaires de Trimble était déjà du
// logiciel et de l'abonnement (chiffre d'affaires récurrent annualisé de près de 2 milliards sur
// 3,6), et sa stratégie affichée s'appelle « Connect & Scale ». Un fabricant d'antennes GNSS
// serait un industriel ; celui-ci vend surtout des licences.
//
// QUATORZE 8-K RUBRIQUE 2.02, DOUZE LIGNES. Deux dépôts ne sont pas des résultats trimestriels,
// vérifiés : le 12 avril 2024 est un RETRAITEMENT DE SEGMENTS (périodes antérieures recalculées
// sur le nouveau découpage), le 16 septembre 2024 annonce la cession de la télématique transport.
// Précision 2 : ni l'un ni l'autre ne crée de ligne.
//
// LES CHIFFRES VIENNENT DU COMMUNIQUÉ, PAS DU 10-Q. Trimble dépose ses 10-Q APRÈS le communiqué —
// et ceux des trois premiers trimestres de 2024 ont été déposés le 16 janvier 2025, soit des mois
// plus tard, après une revue comptable. Précision 4 : « déposé après, sa donnée est non publié
// pour cette ligne ». Le communiqué du jour fait donc foi partout. Contrôle fait : là où le 10-Q
// existe, ses montants balisés recoupent exactement ceux du communiqué.
//
// CA DE LA THÈSE : le chiffre d'affaires TOTAL, par le repli de §2. Trimble figure dans l'univers
// pour le positionnement par satellite, qui n'est le périmètre d'AUCUN de ses segments ; et ses
// segments ont été redécoupés en 2024, ce qui interdirait de toute façon une série de douze
// trimestres sur l'un d'eux.
//
// D2 PASSE PAR LE CARNET GAAP, et la précision 4 décide ligne par ligne. Révision du 24 novembre
// 2026, après la correction d'AST SpaceMobile : la première lecture déclarait l'indicateur « non
// publié » sur les douze lignes, au motif que le carnet n'est imprimé qu'arrondi — « approximately
// $1.7 billion ». C'était confondre deux choses. La précision 3 m'interdit d'arrondir ; elle ne
// m'autorise pas à écarter un montant que la société publie arrondi. Le carnet retenu est donc
// celui que Trimble publie : les obligations de prestation restantes, au dixième de milliard.
//
// Ce carnet n'est balisé que dans le 10-Q ou le 10-K, et Trimble les dépose APRÈS son communiqué —
// jusqu'à onze mois après, pour les trois premiers trimestres de 2024. Précision 4 : « déposé
// après, sa donnée est non publié POUR CETTE LIGNE ; elle sert seulement de valeur précédente à la
// ligne suivante ». D'où le drapeau `carnetTardif`, qui fait exactement cela. Résultat : D2 est
// non publié sur sept lignes et parle sur cinq, à partir du T2 2025 où le 10-Q tombe le jour même.
//
// L'ARRONDI NE DÉCIDE D'AUCUNE ALERTE, vérifié : le carnet ne franchit qu'un palier sur la série,
// de 1,7 à 2,0 milliards au trimestre clos le 2 janvier 2026 — et ce trimestre est précisément
// l'un de ceux dont le dépôt est tardif, donc muet. Au T1 2026, la valeur précédente vaut déjà
// 2,0. Les cinq lignes calculables donnent toutes « stable », et aucun solde ne bouge : la
// révision est fidèle mais sans conséquence. Le chiffre d'affaires récurrent annualisé, lui, reste
// écarté — il n'appartient pas à la liste fermée de §2.
//
// Montants en MILLIONS de dollars, à la décimale qu'imprime le communiqué.
// ═════════════════════════════════════════════════════════════════════════════

// CORRECTION DU 28 NOVEMBRE 2026 — D1 SE LIT SUR LA CROISSANCE ORGANIQUE (§4). La première lecture
// avait pris la croissance publiée, que les cessions de 2024 font plonger (« down 12 percent on a
// year-over-year basis, up 1 percent on an organic basis »). Trimble n'imprime qu'un pourcentage
// ENTIER, sans tableau de montants : c'est le cas que la précision 3 admet. Entre deux arrondis,
// un écart de deux points ou plus est sûr, un écart nul est « stable », un écart d'un point est
// indécidable → lecture neutre et drapeau d'hésitation (une ligne : le T2 2024).

const TRMB_SRC = {
  '2024-02-12': src('8-K', '2024-02-12', `${ARCH}/864749/000086474924000034/a2023q4-8kex991.htm`),
  '2024-05-03': src('8-K', '2024-05-03', `${ARCH}/864749/000086474924000126/a2024q1-8kex991.htm`),
  '2024-08-06': src('8-K', '2024-08-06', `${ARCH}/864749/000086474924000195/a2024q2-8kex991.htm`),
  '2024-11-06': src('8-K', '2024-11-06', `${ARCH}/864749/000086474924000251/a2024q3-8kex991.htm`),
  '2025-02-19': src('8-K', '2025-02-19', `${ARCH}/864749/000086474925000023/a2024q4-8kex991.htm`),
  '2025-05-07': src('8-K', '2025-05-07', `${ARCH}/864749/000086474925000105/a2025q1-8kex991.htm`),
  '2025-08-06': src('8-K', '2025-08-06', `${ARCH}/864749/000086474925000243/a2025q2-8kex991.htm`),
  '2025-11-05': src('8-K', '2025-11-05', `${ARCH}/864749/000086474925000283/a2025q3-8kex991.htm`),
  '2026-02-10': src('8-K', '2026-02-10', `${ARCH}/864749/000086474926000006/a2025q4-8kex991.htm`),
  '2026-05-06': src('8-K', '2026-05-06', `${ARCH}/864749/000086474926000061/a2026q1-8kex991.htm`),
  '2026-08-12': src('8-K', '2026-08-12', `${ARCH}/864749/000086474926000106/a2026q2-8kex991_00version.htm`),
  '2026-11-04': src('8-K', '2026-11-04', `${ARCH}/864749/000086474926000119/a2026q3-8kex991.htm`),
};

const TRMB = [
  { date: '2024-02-12', trimestre: 'T4 2023', ca: 932.4, caAnPasse: 856.5, croissanceOrganique: 3, cout: 355.1, op: 96.9, opAnPasse: 96.7, carnet: 1800, carnetTardif: true, guidance: g(2024, 3570, 3670) },
  { date: '2024-05-03', trimestre: 'T1 2024', ca: 953.3, caAnPasse: 915.4, croissanceOrganique: 0, cout: 359.7, op: 109.2, opAnPasse: 137.0, carnet: 1700, carnetTardif: true, guidance: g(2024, 3570, 3670) },
  // Organique de « flat » à « up 1 percent » : un point d'écart entre deux arrondis, indécidable → neutre.
  { date: '2024-08-06', trimestre: 'T2 2024', ca: 870.8, caAnPasse: 993.6, croissanceOrganique: 1, cout: 324.9, op: 61.6, opAnPasse: 93.6, carnet: 1700, carnetTardif: true, guidance: g(2024, 3590, 3670), hesitation: true },
  { date: '2024-11-06', trimestre: 'T3 2024', ca: 875.8, caAnPasse: 957.3, croissanceOrganique: 3, cout: 300.2, op: 116.4, opAnPasse: 121.3, carnet: 1500, carnetTardif: true, guidance: g(2024, 3625, 3665) },
  { date: '2025-02-19', trimestre: 'T4 2024', ca: 983.4, caAnPasse: 932.4, croissanceOrganique: 17, cout: 302.2, op: 173.5, opAnPasse: 96.9, carnet: 1700, carnetTardif: true, guidance: g(2025, 3370, 3470) },
  { date: '2025-05-07', trimestre: 'T1 2025', ca: 840.6, caAnPasse: 953.3, croissanceOrganique: 2, cout: 279.8, op: 97.5, opAnPasse: 109.2, carnet: 1700, carnetTardif: true, guidance: g(2025, 3370, 3470) },
  { date: '2025-08-06', trimestre: 'T2 2025', ca: 875.7, caAnPasse: 870.8, croissanceOrganique: 8, cout: 277.8, op: 127.8, opAnPasse: 61.6, carnet: 1700, guidance: g(2025, 3480, 3560) },
  { date: '2025-11-05', trimestre: 'T3 2025', ca: 901.2, caAnPasse: 875.8, croissanceOrganique: 10, cout: 280.1, op: 150.5, opAnPasse: 116.4, carnet: 1700, guidance: g(2025, 3545, 3585) },
  { date: '2026-02-10', trimestre: 'T4 2025', ca: 969.8, caAnPasse: 983.4, croissanceOrganique: 4, cout: 271.7, op: 216.2, opAnPasse: 173.5, carnet: 2000, carnetTardif: true, guidance: g(2026, 3810, 3910) },
  { date: '2026-05-06', trimestre: 'T1 2026', ca: 939.9, caAnPasse: 840.6, croissanceOrganique: 12, cout: 293.6, op: 144.0, opAnPasse: 97.5, carnet: 2000, guidance: g(2026, 3835, 3915) },
  { date: '2026-08-12', trimestre: 'T2 2026', ca: 972.0, caAnPasse: 875.7, croissanceOrganique: 10, cout: 297.1, op: 132.0, opAnPasse: 127.8, carnet: 2000, guidance: g(2026, 3900, 3950) },
  { date: '2026-11-04', trimestre: 'T3 2026', ca: 966.8, caAnPasse: 901.2, croissanceOrganique: 7, cout: 307.7, op: 142.0, opAnPasse: 150.5, carnet: 2000, guidance: g(2026, 3910, 3940) },
];

// ═════════════════════════════════════════════════════════════════════════════
// SIRIUS XM (SIRI) — plateforme
//
// DOUZE 8-K RUBRIQUE 2.02, UN PAR TRIMESTRE, chacun accompagné le MÊME JOUR du 10-Q ou du 10-K.
// Aucun leurre à écarter, et les précisions 4 et 8 sont servies sans effort.
//
// CA DE LA THÈSE : le chiffre d'affaires TOTAL, par le repli de §2, et il faut dire ce qui a été
// écarté. Le segment radio satellitaire porte le récit et pèse environ les trois quarts du
// chiffre d'affaires — mais le COMMUNIQUÉ ne l'imprime qu'à partir de 2026 ; avant, seul le
// consolidé y figure. Le 10-Q du jour le porte bien, dans une note organisée par TYPE de revenu
// et non par segment, d'où une série de douze trimestres impossible à reconstituer sans
// recoupements. Conséquence bénigne ici, contrairement à EchoStar : aucune cession ne vient
// casser le périmètre, donc le consolidé suit de près le segment.
//
// INDICATEUR DE DEMANDE : les abonnés auto-payants de SiriusXM en fin de période, publiés dans
// chaque communiqué avec leur comparatif. Aucun carnet dans une activité d'abonnement.
//
// LE TABLEAU « AJUSTÉ » EST UN PIÈGE. Chaque communiqué de Sirius XM présente DEUX comptes de
// résultat : le GAAP, puis un second d'où « legal settlements and reserves and share-based
// payment expense have been excluded ». Les deux portent les mêmes libellés. Le second donne une
// marge brute de 1 042 là où le GAAP donne 1 136 : §3 est formel, « les résultats ajustés ne
// servent à aucune dimension ». La marge brute retenue ici est donc la marge brute GAAP balisée
// (`us-gaap:GrossProfit`), et `cout` vaut chiffre d'affaires moins marge brute — soustraction de
// deux montants GAAP publiés, pas un chiffre repris d'un tableau ajusté.
//
// LES TROIS QUATRIÈMES TRIMESTRES N'ONT PAS DE MARGE BRUTE. Le 10-K ne balise pas le trimestre et
// le communiqué annuel n'imprime pas de marge brute GAAP trimestrielle : garde-fou non calculable
// sur ces lignes. Le chiffre d'affaires et le résultat d'exploitation du trimestre, eux, sont bien
// imprimés dans le communiqué annuel.
//
// LES COMPARATIFS SONT RETRAITÉS D'UN DÉPÔT À L'AUTRE : le résultat d'exploitation du T1 2024 vaut
// 437 dans le communiqué du jour et 409 dans celui d'un an plus tard ; celui du T4 2023 passe de
// 490 à 455. Chaque ligne lit son propre document (précision 8).
//
// Montants en MILLIONS de dollars. Abonnés en MILLIERS.
// ═════════════════════════════════════════════════════════════════════════════

const SIRI_SRC = {
  '2024-02-01': src('8-K', '2024-02-01', `${ARCH}/908937/000090893724000005/siriq42023earningsrelease.htm`),
  '2024-04-30': src('8-K', '2024-04-30', `${ARCH}/908937/000090893724000013/siriq12024earningsrelease.htm`),
  '2024-08-01': src('8-K', '2024-08-01', `${ARCH}/908937/000090893724000019/siriq22024earningsrelease.htm`),
  '2024-10-31': src('8-K', '2024-10-31', `${ARCH}/908937/000090893724000026/siriq32024earningsreleases.htm`),
  '2025-01-30': src('8-K', '2025-01-30', `${ARCH}/908937/000090893725000004/siriq42024earningsreleases.htm`),
  '2025-05-01': src('8-K', '2025-05-01', `${ARCH}/908937/000090893725000008/siriq12025earningsrelease.htm`),
  '2025-07-31': src('8-K', '2025-07-31', `${ARCH}/908937/000090893725000021/siriq22025earningsrelease.htm`),
  '2025-10-30': src('8-K', '2025-10-30', `${ARCH}/908937/000090893725000028/siriq32025earningsrelease.htm`),
  '2026-02-05': src('8-K', '2026-02-05', `${ARCH}/908937/000090893726000003/siriq42025earningsrelease.htm`),
  '2026-04-30': src('8-K', '2026-04-30', `${ARCH}/908937/000090893726000010/siriq12026earningsrelease.htm`),
  '2026-07-30': src('8-K', '2026-07-30', `${ARCH}/908937/000090893726000020/siriq22026earningsrelease.htm`),
  '2026-10-29': src('8-K', '2026-10-29', `${ARCH}/908937/000090893726000027/siriq32026earningsrelease.htm`),
};

// cout = chiffre d'affaires − marge brute GAAP balisée du dépôt du jour. Les prévisions de Sirius
// XM sont des points, pas des fourchettes : basse = haute.
const SIRI = [
  { date: '2024-02-01', trimestre: 'T4 2023', ca: 2287, caAnPasse: 2283, cout: null, op: 490, opAnPasse: 562, croissanceClients: croissance(31942, 32387), guidance: g(2024, 8750, 8750) },
  { date: '2024-04-30', trimestre: 'T1 2024', ca: 2162, caAnPasse: 2144, cout: 2162 - 1136, op: 437, opAnPasse: 412, croissanceClients: croissance(31583, 32040), guidance: g(2024, 8750, 8750) },
  { date: '2024-08-01', trimestre: 'T2 2024', ca: 2178, caAnPasse: 2250, cout: 2178 - 1166, op: 505, opAnPasse: 479, croissanceClients: croissance(31484, 31907), guidance: g(2024, 8750, 8750) },
  // Dépréciation de Pandora : perte d'exploitation de 2 901 millions sur le trimestre.
  { date: '2024-10-31', trimestre: 'T3 2024', ca: 2171, caAnPasse: 2271, cout: 2171 - 1156, op: -2901, opAnPasse: 528, croissanceClients: croissance(31497, 31811), guidance: g(2024, 8675, 8675) },
  { date: '2025-01-30', trimestre: 'T4 2024', ca: 2188, caAnPasse: 2287, cout: null, op: 506, opAnPasse: 455, croissanceClients: croissance(31646, 31942), guidance: g(2025, 8500, 8500) },
  { date: '2025-05-01', trimestre: 'T1 2025', ca: 2068, caAnPasse: 2162, cout: 2068 - 1076, op: 387, opAnPasse: 409, croissanceClients: croissance(31343, 31583), guidance: g(2025, 8500, 8500) },
  { date: '2025-07-31', trimestre: 'T2 2025', ca: 2138, caAnPasse: 2178, cout: 2138 - 1120, op: 365, opAnPasse: 471, croissanceClients: croissance(31275, 31484), guidance: g(2025, 8500, 8500) },
  { date: '2025-10-30', trimestre: 'T3 2025', ca: 2159, caAnPasse: 2171, cout: 2159 - 1128, op: 493, opAnPasse: -2901, croissanceClients: croissance(31235, 31497), guidance: g(2025, 8525, 8525) },
  { date: '2026-02-05', trimestre: 'T4 2025', ca: 2193, caAnPasse: 2188, cout: null, op: 226, opAnPasse: 506, croissanceClients: croissance(31345, 31646), guidance: g(2026, 8500, 8500) },
  { date: '2026-04-30', trimestre: 'T1 2026', ca: 2091, caAnPasse: 2068, cout: 2091 - 1105, op: 454, opAnPasse: 387, croissanceClients: croissance(31234, 31343), guidance: g(2026, 8500, 8500) },
  { date: '2026-07-30', trimestre: 'T2 2026', ca: 2160, caAnPasse: 2138, cout: 2160 - 1144, op: 472, opAnPasse: 365, croissanceClients: croissance(31255, 31275), guidance: g(2026, 8525, 8525) },
  { date: '2026-10-29', trimestre: 'T3 2026', ca: 2153, caAnPasse: 2159, cout: 2153 - 1136, op: 479, opAnPasse: 493, croissanceClients: croissance(31260, 31235), guidance: g(2026, 8550, 8550) },
];

// ═════════════════════════════════════════════════════════════════════════════
// GARMIN (GRMN) — industriel — exercice 52/53 semaines, clos fin décembre
//
// UN 8-K MAL INDEXÉ, ET IL FALLAIT LE VOIR. Garmin n'a déposé que onze 8-K rubrique 2.02 pour
// douze trimestres : le communiqué du T1 2025, déposé le 30 avril 2025, porte la rubrique 2.01
// (« réalisation d'une acquisition ou d'une cession ») et non 2.02. Son annexe 99.1 est pourtant
// bien le communiqué de résultats du trimestre. Filtrer sur la seule rubrique 2.02 aurait fait
// manquer une publication et décalé toute la série : la liste des dépôts se contrôle, elle ne se
// filtre pas. Douze publications, douze lignes.
//
// CA DE LA THÈSE : le chiffre d'affaires TOTAL, par le repli de §2. Garmin figure dans l'univers
// pour le positionnement par satellite, qui traverse ses cinq segments (forme, plein air,
// aviation, marine, première monte) sans en être aucun.
//
// D2 EST MUET SUR LES DOUZE LIGNES, et c'est vérifié au balisage, non supposé. Contrôle du
// 24 novembre 2026, après la correction d'AST SpaceMobile : aucun fait XBRL de carnet
// (RevenueRemainingPerformanceObligation), de commandes ou de nombre de clients n'existe chez
// Garmin depuis février 2024. Le seul candidat est le passif de contrat — produits constatés
// d'avance, 142 millions au 26 septembre 2026, précis et trimestriel. Il est écarté, et il faut
// dire pourquoi : §2 demande « commandes ou carnet de commandes », pas un encours facturé
// d'avance ; et chez un fabricant dont le trimestre pèse 2 milliards, ces 142 millions sont la
// part d'abonnement et d'extension de garantie, soit 7 % du chiffre d'affaires — en faire le
// carnet d'un vendeur de matériel grand public mesurerait autre chose que sa demande. Troisième
// branche de §2. La demande de Garmin se lit en rayon, pas dans un carnet : la méthode ne sait
// pas la voir, et c'est un résultat sur la méthode.
//
// LES PRÉVISIONS SONT DES POINTS, FORMULÉS DE QUATRE FAÇONS DIFFÉRENTES selon le trimestre :
// « revenue of approximately $X billion », « guidance of approximately $X billion revenue »,
// « expectations for revenue to approximately $X billion », ou une case de tableau. Toutes
// relèvent de §5 à l'identique ; seule l'extraction a dû s'adapter. Un garde-fou de lecture a été
// posé : un chiffre d'affaires annuel de Garmin vaut au moins 5,75 milliards quand un trimestre
// n'a jamais dépassé 2,2 — tout montant sous 4 milliards n'est donc pas une prévision annuelle.
//
// Montants en MILLIERS de dollars, tels qu'imprimés. Les trois trimestres de clôture viennent de
// la colonne trimestrielle du communiqué annuel ; les neuf autres recoupent le 10-Q du jour.
// ═════════════════════════════════════════════════════════════════════════════

const GRMN_SRC = {
  '2024-02-21': src('8-K', '2024-02-21', `${ARCH}/1121788/000095017024017560/grmn-ex99_1.htm`),
  '2024-05-01': src('8-K', '2024-05-01', `${ARCH}/1121788/000095017024050880/grmn-ex99_1.htm`),
  '2024-07-31': src('8-K', '2024-07-31', `${ARCH}/1121788/000095017024088226/grmn-ex99_1.htm`),
  '2024-10-30': src('8-K', '2024-10-30', `${ARCH}/1121788/000095017024118579/grmn-ex99_1.htm`),
  '2025-02-19': src('8-K', '2025-02-19', `${ARCH}/1121788/000095017025022757/grmn-ex99_1.htm`),
  // Rubrique 2.01 au lieu de 2.02 : l'annexe 99.1 est bien le communiqué de résultats du T1 2025.
  '2025-04-30': src('8-K', '2025-04-30', `${ARCH}/1121788/000095017025060551/grmn-ex99_1.htm`),
  '2025-07-30': src('8-K', '2025-07-30', `${ARCH}/1121788/000095017025099874/grmn-ex99_1.htm`),
  '2025-10-29': src('8-K', '2025-10-29', `${ARCH}/1121788/000119312525254600/grmn-ex99_1.htm`),
  '2026-02-18': src('8-K', '2026-02-18', `${ARCH}/1121788/000119312526056025/grmn-ex99_1.htm`),
  '2026-04-29': src('8-K', '2026-04-29', `${ARCH}/1121788/000119312526188907/grmn-ex99_1.htm`),
  '2026-07-29': src('8-K', '2026-07-29', `${ARCH}/1121788/000119312526322113/grmn-ex99_1.htm`),
  '2026-10-28': src('8-K', '2026-10-28', `${ARCH}/1121788/000119312526435066/grmn-ex99_1.htm`),
};

const GRMN = [
  { date: '2024-02-21', trimestre: 'T4 2023', ca: 1482501, caAnPasse: 1306356, cout: 618352, op: 340454, opAnPasse: 267175, guidance: g(2024, 5750, 5750) },
  { date: '2024-05-01', trimestre: 'T1 2024', ca: 1381649, caAnPasse: 1147424, cout: 579510, op: 298410, opAnPasse: 196982, guidance: g(2024, 5750, 5750) },
  { date: '2024-07-31', trimestre: 'T2 2024', ca: 1506671, caAnPasse: 1320795, cout: 643780, op: 342027, opAnPasse: 284355, guidance: g(2024, 5950, 5950) },
  { date: '2024-10-30', trimestre: 'T3 2024', ca: 1586022, caAnPasse: 1277531, cout: 634423, op: 437475, opAnPasse: 270369, guidance: g(2024, 6120, 6120) },
  { date: '2025-02-19', trimestre: 'T4 2024', ca: 1822560, caAnPasse: 1482501, cout: 742634, op: 516082, opAnPasse: 340454, guidance: g(2025, 6800, 6800) },
  { date: '2025-04-30', trimestre: 'T1 2025', ca: 1535099, caAnPasse: 1381649, cout: 650554, op: 332824, opAnPasse: 298410, guidance: g(2025, 6850, 6850) },
  { date: '2025-07-30', trimestre: 'T2 2025', ca: 1814564, caAnPasse: 1506671, cout: 747552, op: 472295, opAnPasse: 342027, guidance: g(2025, 7100, 7100) },
  { date: '2025-10-29', trimestre: 'T3 2025', ca: 1770901, caAnPasse: 1586022, cout: 724414, op: 456803, opAnPasse: 437475, guidance: g(2025, 7100, 7100) },
  { date: '2026-02-18', trimestre: 'T4 2025', ca: 2124955, caAnPasse: 1822560, cout: 866695, op: 614154, opAnPasse: 516082, guidance: g(2026, 7900, 7900) },
  { date: '2026-04-29', trimestre: 'T1 2026', ca: 1753489, caAnPasse: 1535099, cout: 711200, op: 431665, opAnPasse: 332824, guidance: g(2026, 7900, 7900) },
  { date: '2026-07-29', trimestre: 'T2 2026', ca: 2022092, caAnPasse: 1814564, cout: 760070, op: 615508, opAnPasse: 472295, guidance: g(2026, 8050, 8050) },
  { date: '2026-10-28', trimestre: 'T3 2026', ca: 1986076, caAnPasse: 1770901, cout: 728308, op: 611648, opAnPasse: 456803, guidance: g(2026, 8150, 8150) },
];

// ═════════════════════════════════════════════════════════════════════════════
// VIASAT (VSAT) — plateforme — exercice clos le 31 mars
//
// DOUZE 8-K RUBRIQUE 2.02, UN PAR TRIMESTRE, chacun suivi du 10-Q ou du 10-K un à huit jours plus
// tard. Précision 4 : le communiqué du jour fait foi. Le communiqué est l'annexe 99.2, une lettre
// aux actionnaires de 350 ko ; l'annexe 99.1 n'en fait que 6. La précision 5 admet les deux.
//
// INDICATEUR DE DEMANDE : LES COMMANDES, publiées chaque trimestre (« awards »). C'est la première
// branche de §2, et la première société du rejeu à l'emprunter : le ratio commandes / chiffre
// d'affaires se lit sans reconstitution par le carnet.
// La précision du chiffre varie d'un communiqué à l'autre, et chaque ligne prend celui de SON
// communiqué (précision 8), jamais celui qu'un communiqué ultérieur précisera :
//  · au million, quand le communiqué donne les deux segments (811 + 351 au T1 FY2025, 751 + 327
//    au T3 FY2025) ou un graphique ordonné par trimestre (T2, T3, T4 FY2026, T2 FY2027) ;
//  · au T4 FY2024, le graphique du jour porte cinq valeurs dans le désordre, dont une seule,
//    1 114, s'accorde avec le « $1.1 billion » de la prose : elle est retenue ;
//  · ailleurs, seul l'arrondi de la prose existe (« $1.2 billion ») : le montant est un
//    INTERVALLE, et le sens n'est publié que si ses deux bornes s'accordent. Aux T3 FY2024,
//    T4 FY2025 et T1 FY2026, elles ne s'accordent pas : lecture neutre « stable », hésitation
//    consignée (§3). Vérifié après coup sur les montants exacts parus plus tard : seule la
//    première ligne aurait différé (1 218, soit « hausse »), et une première ligne ne porte
//    aucune alerte.
//
// D3 SE LIT DANS LES MOTS DE LA SOCIÉTÉ. Viasat ne chiffre sa prévision en dollars que pour
// l'exercice 2024 (4,10 à 4,25 milliards, identique en novembre 2023 et en février 2024 :
// « maintenue »). Ensuite elle guide en croissance — « roughly flat », « flat to slightly up »,
// « mid-single-digit » — et dit elle-même ce qu'elle fait de sa prévision. Un seul mouvement en
// douze trimestres : le 7 août 2024, « we are raising the low end of our FY2025 revenue […]
// outlook ». Une borne basse relevée fait monter le milieu de la fourchette : « relevée », au
// critère même de §5. Tout le reste est « we continue to expect » (maintenue) ou la première
// prévision d'un exercice (nouvelle). Au T2 FY2027, c'est l'EBITDA ajusté qui est abaissé, pas
// le chiffre d'affaires : la prévision principale ne bouge pas, et §3 écarte les agrégats ajustés.
//
// CA DE LA THÈSE : le chiffre d'affaires total — Viasat est tout entière une société de
// communications par satellite. Les comparatifs des trois premières lignes (651, 666, 780
// millions) précèdent l'intégration d'Inmarsat, acquise le 30 mai 2023 : la croissance imprimée
// dépasse 70 %, puis retombe. La méthode n'a pas de règle de périmètre ; comme chez EchoStar,
// le chiffre est consigné tel quel et le constat va au bilan.
//
// Montants en milliers de dollars. Coût des ventes = coût des services + coût des produits.
// La ligne du 8 novembre 2023 est HORS SÉRIE (précision 7).
// ═════════════════════════════════════════════════════════════════════════════

const VSAT_SRC = {
  '2023-11-08': src('8-K', '2023-11-08', `${ARCH}/797721/000119312523273512/d930392dex992.htm`),
  '2024-02-06': src('8-K', '2024-02-06', `${ARCH}/797721/000119312524025304/d707975dex992.htm`),
  '2024-05-21': src('8-K', '2024-05-21', `${ARCH}/797721/000119312524143911/d825996dex992.htm`),
  '2024-08-07': src('8-K', '2024-08-07', `${ARCH}/797721/000119312524195897/d859154dex992.htm`),
  '2024-11-06': src('8-K', '2024-11-06', `${ARCH}/797721/000119312524252046/d903060dex992.htm`),
  '2025-02-06': src('8-K', '2025-02-06', `${ARCH}/797721/000119312525021810/d919416dex992.htm`),
  '2025-05-20': src('8-K', '2025-05-20', `${ARCH}/797721/000119312525123143/d944611dex992.htm`),
  '2025-08-05': src('8-K', '2025-08-05', `${ARCH}/797721/000119312525173528/d908372dex992.htm`),
  '2025-11-07': src('8-K', '2025-11-07', `${ARCH}/797721/000119312525272331/d38034dex992.htm`),
  '2026-02-05': src('8-K', '2026-02-05', `${ARCH}/797721/000119312526039528/d39970dex992.htm`),
  '2026-05-28': src('8-K', '2026-05-28', `${ARCH}/797721/000119312526245304/d133220dex992.htm`),
  '2026-08-04': src('8-K', '2026-08-04', `${ARCH}/797721/000119312526332896/d131434dex992.htm`),
  '2026-11-05': src('8-K', '2026-11-05', `${ARCH}/797721/000119312526449775/d179648dex992.htm`),
};

// commandes : un nombre quand le communiqué du jour le donne au million, un intervalle
// [basse, haute] quand il ne donne qu'un arrondi au dixième de milliard.
const VSAT = [
  { date: '2023-11-08', trimestre: 'T2 FY2024', ca: 1225415, caAnPasse: 663559, cout: null, op: null, opAnPasse: null, commandes: null, guidance: g(2024, 4100000, 4250000), horsSerie: true },
  // « $1.2 billion » : bornes en désaccord (stable / hausse) → lecture neutre, hésitation.
  { date: '2024-02-06', trimestre: 'T3 FY2024', ca: 1128539, caAnPasse: 651444, cout: 767276, op: -43918, opAnPasse: -31311, commandes: [1150000, 1250000], guidance: g(2024, 4100000, 4250000), hesitation: true },
  // Première prévision de l'exercice 2025 : « roughly flat YoY revenue growth ».
  { date: '2024-05-21', trimestre: 'T4 FY2024', ca: 1150013, caAnPasse: 666099, cout: 823619, op: 295, opAnPasse: -72692, commandes: 1114000, statut: 'nouvelle' },
  // « We are raising the low end of our FY2025 revenue […] outlook » → « flat to slightly up ».
  { date: '2024-08-07', trimestre: 'T1 FY2025', ca: 1126460, caAnPasse: 779791, cout: 710825, op: 59735, opAnPasse: -41516, commandes: 811000 + 351000, statut: 'relevee' },
  { date: '2024-11-06', trimestre: 'T2 FY2025', ca: 1122262, caAnPasse: 1225415, cout: 775078, op: -24678, opAnPasse: -804667, commandes: [1250000, 1350000], statut: 'maintenue' },
  // « We are maintaining our FY25 revenue and Adjusted EBITDA outlook ».
  { date: '2025-02-06', trimestre: 'T3 FY2025', ca: 1123767, caAnPasse: 1128539, cout: 761947, op: 21248, opAnPasse: -43918, commandes: 751000 + 327000, statut: 'maintenue' },
  // Première prévision de l'exercice 2026. Commandes « $1.2 billion » : bornes en désaccord.
  { date: '2025-05-20', trimestre: 'T4 FY2025', ca: 1147082, caAnPasse: 1150013, cout: 781783, op: -153785, opAnPasse: 295, commandes: [1150000, 1250000], statut: 'nouvelle', hesitation: true },
  { date: '2025-08-05', trimestre: 'T1 FY2026', ca: 1171054, caAnPasse: 1126460, cout: 761616, op: 46672, opAnPasse: 59735, commandes: [1150000, 1250000], statut: 'maintenue', hesitation: true },
  { date: '2025-11-07', trimestre: 'T2 FY2026', ca: 1140893, caAnPasse: 1122262, cout: 756001, op: 35775, opAnPasse: -24678, commandes: 1498000, statut: 'maintenue' },
  { date: '2026-02-05', trimestre: 'T3 FY2026', ca: 1157045, caAnPasse: 1123767, cout: 778268, op: 26302, opAnPasse: 21248, commandes: 971000, statut: 'maintenue' },
  // Première prévision de l'exercice 2027 : « mid-single-digit YoY revenue growth ».
  { date: '2026-05-28', trimestre: 'T4 FY2026', ca: 1171288, caAnPasse: 1147082, cout: 811174, op: -624, opAnPasse: -153785, commandes: 1280000, statut: 'nouvelle' },
  { date: '2026-08-04', trimestre: 'T1 FY2027', ca: 1156543, caAnPasse: 1171054, cout: 743702, op: 47308, opAnPasse: 46672, commandes: [1250000, 1350000], statut: 'maintenue' },
  { date: '2026-11-05', trimestre: 'T2 FY2027', ca: 1179996, caAnPasse: 1140893, cout: 801050, op: 7149, opAnPasse: 35775, commandes: 1138000, statut: 'maintenue' },
];

// ═════════════════════════════════════════════════════════════════════════════
// IRIDIUM (IRDM) — plateforme
//
// DOUZE 8-K RUBRIQUE 2.02, UN PAR TRIMESTRE, chacun avec son 10-Q ou son 10-K le même jour.
// Aucun leurre. Les montants du communiqué recoupent le balisage du dépôt du jour.
//
// CA DE LA THÈSE : le chiffre d'affaires de SERVICE, hors ventes de terminaux et prestations
// d'ingénierie — même choix que pour Globalstar, société de même nature : l'abonnement porte le
// récit, les terminaux et l'ingénierie sont des activités annexes, irrégulières. D4 et le
// garde-fou de marge brute restent calculés sur le chiffre d'affaires total.
//
// INDICATEUR DE DEMANDE : le total des abonnés facturables de fin de période, imprimé dans chaque
// communiqué avec son comparatif. Aucun carnet dans une activité d'abonnement.
//
// D3 : LA PRÉVISION PORTE SUR LA CROISSANCE DU CHIFFRE D'AFFAIRES DE SERVICE, en fourchette de
// pourcentages (« between 4% and 6% for full-year 2024 »). C'est une prévision annuelle chiffrée
// de la grandeur même que mesure D1 ; les milieux se comparent en points. Iridium imprime
// d'ailleurs elle-même la fourchette précédente quand elle la change :
//  · T3 2024 : « approximately 5% » après « between 4% and 6% » — fourchette resserrée, milieu
//    inchangé : maintenue ;
//  · T2 2025 : « between 3% and 5% » après « between 5% and 7% » : abaissée ;
//  · T3 2025 : « approximately 3% » après « between 3% and 5% » : abaissée.
//
// RACHAT PAR ROCKET LAB ET SUSPENSION DES PRÉVISIONS. Accord signé le 28 juin 2026. Communiqué du
// 22 juillet 2026 : « in light of the pending transaction, the Company does not intend […] to
// update or provide financial guidance ». Même cas que Globalstar face à Amazon, même lecture :
// §3 classe le retrait d'une prévision annuelle « abaissée » (exemple ChargePoint), la méthode
// lisant le document et non le motif. Le retrait ne vaut qu'une fois ; le T3 2026 est « non
// publié ». Deux sociétés de l'univers sur dix ont ainsi une « abaissée » due à leur rachat :
// constat à verser au bilan, pas une règle à changer en cours de rejeu.
// Coïncidence à connaître : l'acquéreur, Rocket Lab, est la seule société de l'univers déjà
// présente au tracker public.
//
// Montants en milliers de dollars, abonnés en milliers. Coût des ventes = coût des services +
// coût des terminaux vendus, les deux lignes du compte de résultat (hors amortissements, tels que
// la société les présente). La ligne du 19 octobre 2023 est HORS SÉRIE (précision 7).
// ═════════════════════════════════════════════════════════════════════════════

const IRDM_SRC = {
  '2023-10-19': src('8-K', '2023-10-19', `${ARCH}/1418819/000141881923000032/pressreleaseq32023.htm`),
  '2024-02-15': src('8-K', '2024-02-15', `${ARCH}/1418819/000141881924000006/pressreleaseq42023.htm`),
  '2024-04-18': src('8-K', '2024-04-18', `${ARCH}/1418819/000141881924000022/pressreleaseq12024.htm`),
  '2024-07-23': src('8-K', '2024-07-23', `${ARCH}/1418819/000141881924000035/pressreleaseq22024.htm`),
  '2024-10-17': src('8-K', '2024-10-17', `${ARCH}/1418819/000162828024042982/pressreleaseq32024.htm`),
  '2025-02-13': src('8-K', '2025-02-13', `${ARCH}/1418819/000162828025005300/pressreleaseq42024.htm`),
  '2025-04-22': src('8-K', '2025-04-22', `${ARCH}/1418819/000162828025018711/pressreleaseq12025.htm`),
  '2025-07-24': src('8-K', '2025-07-24', `${ARCH}/1418819/000162828025035834/pressreleaseq22025.htm`),
  '2025-10-23': src('8-K', '2025-10-23', `${ARCH}/1418819/000141881925000008/pressreleaseq32025.htm`),
  '2026-02-12': src('8-K', '2026-02-12', `${ARCH}/1418819/000141881926000008/pressreleaseq42025.htm`),
  '2026-04-23': src('8-K', '2026-04-23', `${ARCH}/1418819/000141881926000027/pressreleaseq12026.htm`),
  '2026-07-22': src('8-K', '2026-07-22', `${ARCH}/1418819/000141881926000046/pressreleaseq22026.htm`),
  '2026-10-20': src('8-K', '2026-10-20', `${ARCH}/1418819/000141881926000053/pressreleaseq32026.htm`),
};

// guidance : fourchette de croissance du chiffre d'affaires de service, en points de pourcentage.
const IRDM = [
  { date: '2023-10-19', trimestre: 'T3 2023', caThese: 151950, caTheseAnPasse: 138977, ca: 197602, caAnPasse: 184060, cout: null, op: null, opAnPasse: null, croissanceClients: croissance(2236, 1973), guidance: null, horsSerie: true },
  { date: '2024-02-15', trimestre: 'T4 2023', caThese: 148013, caTheseAnPasse: 136774, ca: 194740, caAnPasse: 193836, cout: 45279 + 10335, op: 46296, opAnPasse: 18773, croissanceClients: croissance(2279, 1999), guidance: g(2024, 4, 6) },
  { date: '2024-04-18', trimestre: 'T1 2024', caThese: 148577, caTheseAnPasse: 139349, ca: 203853, caAnPasse: 205273, cout: 46449 + 13880, op: 49771, opAnPasse: 23148, croissanceClients: croissance(2333, 2051), guidance: g(2024, 4, 6) },
  { date: '2024-07-23', trimestre: 'T2 2024', caThese: 152467, caTheseAnPasse: 145142, ca: 201067, caAnPasse: 193108, cout: 39464 + 13946, op: 43646, opAnPasse: -15971, croissanceClients: croissance(2413, 2140), guidance: g(2024, 4, 6) },
  // « approximately 5% » : fourchette resserrée autour du même milieu.
  { date: '2024-10-17', trimestre: 'T3 2024', caThese: 159855, caTheseAnPasse: 151950, ca: 212771, caAnPasse: 197602, cout: 43848 + 12769, op: 54852, opAnPasse: 28155, croissanceClients: croissance(2482, 2236), guidance: g(2024, 5, 5) },
  { date: '2025-02-13', trimestre: 'T4 2024', caThese: 154015, caTheseAnPasse: 148013, ca: 212991, caAnPasse: 194740, cout: 48379 + 11832, op: 52115, opAnPasse: 46296, croissanceClients: croissance(2460, 2279), guidance: g(2025, 5, 7) },
  { date: '2025-04-22', trimestre: 'T1 2025', caThese: 154292, caTheseAnPasse: 148577, ca: 214878, caAnPasse: 203853, cout: 48787 + 12867, op: 60388, opAnPasse: 49771, croissanceClients: croissance(2443, 2333), guidance: g(2025, 5, 7) },
  { date: '2025-07-24', trimestre: 'T2 2025', caThese: 155570, caTheseAnPasse: 152467, ca: 216906, caAnPasse: 201067, cout: 53603 + 11302, op: 50258, opAnPasse: 43646, croissanceClients: croissance(2483, 2413), guidance: g(2025, 3, 5) },
  { date: '2025-10-23', trimestre: 'T3 2025', caThese: 165243, caTheseAnPasse: 159855, ca: 226935, caAnPasse: 212771, cout: 50762 + 12661, op: 70085, opAnPasse: 54852, croissanceClients: croissance(2542, 2482), guidance: g(2025, 3, 3) },
  // « flat to 2% for full-year 2026 ».
  { date: '2026-02-12', trimestre: 'T4 2025', caThese: 158853, caTheseAnPasse: 154015, ca: 212940, caAnPasse: 212991, cout: 44425 + 13596, op: 55249, opAnPasse: 52115, croissanceClients: croissance(2537, 2460), guidance: g(2026, 0, 2) },
  { date: '2026-04-23', trimestre: 'T1 2026', caThese: 158029, caTheseAnPasse: 154292, ca: 219057, caAnPasse: 214878, cout: 49636 + 13014, op: 50713, opAnPasse: 60388, croissanceClients: croissance(2555, 2443), guidance: g(2026, 0, 2) },
  // Prévisions retirées en raison du rachat par Rocket Lab : « abaissée » (§3, exemple ChargePoint).
  { date: '2026-07-22', trimestre: 'T2 2026', caThese: 161328, caTheseAnPasse: 155570, ca: 225237, caAnPasse: 216906, cout: 51314 + 13478, op: 34008, opAnPasse: 50258, croissanceClients: croissance(2627, 2483), guidance: null, statut: 'abaissee' },
  // Le retrait ne vaut qu'une fois : plus aucune prévision, D3 non publié.
  { date: '2026-10-20', trimestre: 'T3 2026', caThese: 187498, caTheseAnPasse: 165243, ca: 245733, caAnPasse: 226935, cout: 60666 + 11609, op: 31618, opAnPasse: 70085, croissanceClients: croissance(2696, 2542), guidance: null },
];

// ═════════════════════════════════════════════════════════════════════════════
// RTX (RTX) — industriel
//
// ONZE LIGNES, ET NON DOUZE. Le communiqué du quatrième trimestre 2023 date du 23 janvier 2024,
// avant l'ouverture de la fenêtre de lecture au 1er février : il est HORS SÉRIE et ne fournit que
// les valeurs précédentes de la première ligne (précision 7). Le 10-K du 5 février 2024 n'est pas
// une publication de résultats — ils étaient publics depuis treize jours — et ne crée pas de ligne.
//
// CA DE LA THÈSE : le chiffre d'affaires TOTAL, par le repli de §2. RTX figure dans un indice
// spatial, mais aucun de ses trois segments (Collins Aerospace, Pratt & Whitney, Raytheon) n'est
// spatial. Le protocole l'a voulu ainsi : « si la méthode produit des Bascules sur [un
// conglomérat], c'est un résultat sur la méthode ».
//
// INDICATEUR DE DEMANDE : le carnet, imprimé dans chaque communiqué — « backlog of $217 billion ».
// Il est arrondi au MILLIARD pour un chiffre d'affaires trimestriel de 20 milliards : chaque
// valeur vaut ± 0,5, la variation ± 1, le ratio ± 0,05 — exactement la largeur des seuils. Le sens
// n'est donc publié que s'il tient aux deux bornes (`demiArrondiCarnet`). Une seule ligne sur onze
// ne tient pas : le T1 2025 (de 218 à 217 milliards, baisse ou stable selon l'arrondi), lue
// « stable » avec le drapeau d'hésitation. Les dix autres sont nettes.
//
// D3 : RTX ne guide que ses ventes AJUSTÉES (« adjusted sales of $83.0 - $84.0 billion »). C'est
// la prévision annuelle qu'elle place en premier, donc celle que §5 retient ; l'exclusion des
// agrégats ajustés par §3 vise les résultats mesurés (D1, D4, marge brute restent GAAP), pas le
// sens dans lequel une société déplace sa propre prévision. RTX imprime d'ailleurs l'ancienne
// fourchette à chaque révision (« up from $78.0 - $79.0 billion »). Sept relèvements en onze
// lignes, aucun abaissement.
//
// D4 AU T3 2024 : le comparatif imprimé est une perte d'exploitation de 1 396 millions sur 13 464
// de ventes (charge de l'affaire des poudres métalliques de Pratt & Whitney, T3 2023). La marge
// passe de −10 % à +10 % : hausse, telle que le document la donne.
//
// Montants en MILLIONS de dollars. Les neuf trimestres hors clôture recoupent le balisage du
// 10-Q déposé le même jour ; les trimestres de clôture viennent de la colonne trimestrielle du
// communiqué annuel.
// ═════════════════════════════════════════════════════════════════════════════

// CORRECTION DU 28 NOVEMBRE 2026 — D1 SE LIT SUR LA CROISSANCE ORGANIQUE. §4 : « si la société
// publie une croissance organique, c'est elle qu'on prend ». La première lecture avait pris la
// croissance publiée. RTX imprime un tableau « Organic Sales Reconciliation » à partir du T3 2024 :
// la croissance est calculée sur ses deux montants (variation organique / ventes ajustées de
// l'année précédente, précision 3). Les T1 et T2 2024 n'impriment que le pourcentage entier
// (« up 12 percent […] on an organic basis », « up 10 percent ») : non recalculable, donc lu tel
// quel ; les deux écarts tiennent aux bornes de l'arrondi. Le communiqué hors série du T4 2023
// n'imprime aucune croissance organique du trimestre : croissance publiée.
// Effet : le comparatif exceptionnel du T3 2023 ne gonfle plus D1 ; la Bascule du 22 octobre 2024
// tient avec un solde de +2 au lieu de +4, et la Rechute du 28 janvier 2025 DISPARAÎT.

const RTX_SRC = {
  '2024-01-23': src('8-K', '2024-01-23', `${ARCH}/101829/000010182924000005/a2024-01x238xkerexhibit99.htm`),
  '2024-04-23': src('8-K', '2024-04-23', `${ARCH}/101829/000010182924000011/a2024-04x238xkerexhibit99.htm`),
  '2024-07-25': src('8-K', '2024-07-25', `${ARCH}/101829/000010182924000026/a2024-07x258xkerexhibit99.htm`),
  '2024-10-22': src('8-K', '2024-10-22', `${ARCH}/101829/000010182924000036/a2024-10x228xkerexhibit99.htm`),
  '2025-01-28': src('8-K', '2025-01-28', `${ARCH}/101829/000010182925000002/a2025-01x288xkerexhibit99.htm`),
  '2025-04-22': src('8-K', '2025-04-22', `${ARCH}/101829/000010182925000014/a2025-04x228xkerexhibit99.htm`),
  '2025-07-22': src('8-K', '2025-07-22', `${ARCH}/101829/000010182925000030/a2025-07x228xkerexhibit99.htm`),
  '2025-10-21': src('8-K', '2025-10-21', `${ARCH}/101829/000010182925000040/a2025-10x218xkerexhibit99.htm`),
  '2026-01-27': src('8-K', '2026-01-27', `${ARCH}/101829/000010182926000003/a2026-01x278xkerexhibit99.htm`),
  '2026-04-21': src('8-K', '2026-04-21', `${ARCH}/101829/000010182926000009/a2026-04x218xkerexhibit99.htm`),
  '2026-07-23': src('8-K', '2026-07-23', `${ARCH}/101829/000010182926000025/a2026-07x238xkerexhibit99.htm`),
  '2026-10-20': src('8-K', '2026-10-20', `${ARCH}/101829/000010182926000030/a2026-10x208xkerexhibit99.htm`),
};

const RTX = [
  // Prévision 2024 initiale de 78,0 à 79,0 milliards : imprimée comme fourchette précédente dans
  // le communiqué du 25 juillet 2024, et « réaffirmée » dans celui du 23 avril.
  { date: '2024-01-23', trimestre: 'T4 2023', ca: 19927, caAnPasse: 18093, cout: 15918, op: 1777, opAnPasse: 1491, carnet: 196000, guidance: g(2024, 78000, 79000), horsSerie: true },
  { date: '2024-04-23', trimestre: 'T1 2024', ca: 19305, caAnPasse: 17214, croissanceOrganique: 12, cout: 15744, op: 1870, opAnPasse: 1687, carnet: 202000, guidance: g(2024, 78000, 79000) },
  { date: '2024-07-25', trimestre: 'T2 2024', ca: 19721, caAnPasse: 18315, croissanceOrganique: 10, cout: 16141, op: 529, opAnPasse: 1493, carnet: 206000, guidance: g(2024, 78750, 79500) },
  { date: '2024-10-22', trimestre: 'T3 2024', ca: 20089, caAnPasse: 13464, croissanceOrganique: 1555 / 18952 * 100, cout: 16055, op: 2028, opAnPasse: -1396, carnet: 221000, guidance: g(2024, 79250, 79750) },
  { date: '2025-01-28', trimestre: 'T4 2024', ca: 21623, caAnPasse: 19927, croissanceOrganique: 2227 / 19824 * 100, cout: 17388, op: 2111, opAnPasse: 1777, carnet: 218000, guidance: g(2025, 83000, 84000) },
  // Carnet de 218 à 217 milliards : baisse ou stable selon l'arrondi → lecture neutre.
  { date: '2025-04-22', trimestre: 'T1 2025', ca: 20306, caAnPasse: 19305, croissanceOrganique: 1521 / 19305 * 100, cout: 16190, op: 2035, opAnPasse: 1870, carnet: 217000, guidance: g(2025, 83000, 84000), hesitation: true },
  { date: '2025-07-22', trimestre: 'T2 2025', ca: 21581, caAnPasse: 19721, croissanceOrganique: 1783 / 19791 * 100, cout: 17205, op: 2146, opAnPasse: 529, carnet: 236000, guidance: g(2025, 84750, 85500) },
  { date: '2025-10-21', trimestre: 'T3 2025', ca: 22478, caAnPasse: 20089, croissanceOrganique: 2618 / 20089 * 100, cout: 17898, op: 2523, opAnPasse: 2028, carnet: 251000, guidance: g(2025, 86500, 87000) },
  { date: '2026-01-27', trimestre: 'T4 2025', ca: 24238, caAnPasse: 21623, croissanceOrganique: 2972 / 21623 * 100, cout: 19521, op: 2596, opAnPasse: 2111, carnet: 268000, guidance: g(2026, 92000, 93000) },
  { date: '2026-04-21', trimestre: 'T1 2026', ca: 22076, caAnPasse: 20306, croissanceOrganique: 2077 / 20306 * 100, cout: 17482, op: 2555, opAnPasse: 2035, carnet: 271000, guidance: g(2026, 92500, 93500) },
  { date: '2026-07-23', trimestre: 'T2 2026', ca: 24708, caAnPasse: 21581, croissanceOrganique: 3511 / 21581 * 100, cout: 19575, op: 2811, opAnPasse: 2146, carnet: 289000, guidance: g(2026, 95000, 96000) },
  { date: '2026-10-20', trimestre: 'T3 2026', ca: 24965, caAnPasse: 22478, croissanceOrganique: 2611 / 22478 * 100, cout: 19160, op: 3337, opAnPasse: 2523, carnet: 340000, guidance: g(2026, 97000, 97500) },
];

// ═════════════════════════════════════════════════════════════════════════════
// COMCAST (CMCSA) — plateforme
//
// ONZE LIGNES. Le communiqué du quatrième trimestre 2023 date du 25 janvier 2024, avant
// l'ouverture de la fenêtre de lecture au 1er février : HORS SÉRIE, il ne fournit que les valeurs
// précédentes de la première ligne (précision 7), comme chez RTX.
//
// ARCHÉTYPE : plateforme — services déjà vendus, revenus récurrents (accès à internet, télévision,
// mobile). CA DE LA THÈSE : le chiffre d'affaires TOTAL, par le repli de §2. Aucun des segments
// (Residential Connectivity & Platforms, Business Services Connectivity, Media, Studios, Theme
// Parks) n'est spatial ; la télévision par satellite de Sky n'est pas isolée.
//
// INDICATEUR DE DEMANDE : ni commandes ni carnet → nombre de clients. Celui que la société place
// en tête à l'entrée (communiqué du 25 avril 2024) : « Total Connectivity & Platforms Customer
// Relationships », particuliers et entreprises réunis. À PARTIR DU T1 2026 LA SOCIÉTÉ CESSE DE LE
// PUBLIER : la table ne porte plus que les relations « Residential », et la série internationale
// est retraitée de la cession de Sky Allemagne. §2 : « la dimension devient non publié à partir
// de là. On ne le remplace pas » → D2 muette sur les trois lignes de 2026. La sous-série des
// particuliers aux États-Unis est continue, mais la retenir aujourd'hui serait fixer un paramètre
// en connaissant la suite.
//
// D3 EST MUET SUR LES ONZE LIGNES. Les treize communiqués et leur seconde annexe (une notice sur
// les mesures non GAAP) ont été balayés : aucune prévision chiffrée, d'aucune grandeur. Seules
// occurrences prospectives : le dividende annualisé, un remboursement d'impôt attendu, la
// suspension des rachats d'actions. Aucune n'est une prévision au sens de §5.
//
// GARDE-FOU DE MARGE BRUTE SANS OBJET : le compte de résultat ne présente aucune ligne de coût
// des ventes (« Programming and production », « Marketing and promotion », « Other operating and
// administrative », amortissements) → `cout` absent, §6.
//
// PÉRIMÈTRE : Versant est séparée le 2 janvier 2026, mais le communiqué du T1 2026 imprime le
// comparatif du T1 2025 tel que publié à l'origine (29 887). Lu tel quel (précision 8) ; les
// agrégats « pro forma » de la société sont non GAAP et ne servent à rien ici.
//
// Montants en MILLIONS de dollars, clients en milliers, tels qu'imprimés dans l'annexe 99.1.
// Les trimestres hors clôture recoupent le balisage du 10-Q déposé le même jour.
// ═════════════════════════════════════════════════════════════════════════════

const CMCSA_SRC = {
  '2024-01-25': src('8-K', '2024-01-25', `${ARCH}/1166691/000116669124000005/ex991-12312023.htm`),
  '2024-04-25': src('8-K', '2024-04-25', `${ARCH}/1166691/000116669124000028/ex991-3312024.htm`),
  '2024-07-23': src('8-K', '2024-07-23', `${ARCH}/1166691/000116669124000046/ex991-6302024.htm`),
  '2024-10-31': src('8-K', '2024-10-31', `${ARCH}/1166691/000116669124000054/ex991-9302024.htm`),
  '2025-01-30': src('8-K', '2025-01-30', `${ARCH}/1166691/000116669125000006/ex991-12312024.htm`),
  '2025-04-24': src('8-K', '2025-04-24', `${ARCH}/1166691/000116669125000018/ex991-3312025.htm`),
  '2025-07-31': src('8-K', '2025-07-31', `${ARCH}/1166691/000116669125000034/ex991-6302025.htm`),
  '2025-10-30': src('8-K', '2025-10-30', `${ARCH}/1166691/000116669125000052/ex991-9302025.htm`),
  '2026-01-29': src('8-K', '2026-01-29', `${ARCH}/1166691/000162828026003964/ex991-12312025.htm`),
  '2026-04-23': src('8-K', '2026-04-23', `${ARCH}/1166691/000162828026026685/ex991-3312026.htm`),
  '2026-07-23': src('8-K', '2026-07-23', `${ARCH}/1166691/000162828026049274/ex991-6302026.htm`),
  '2026-10-22': src('8-K', '2026-10-22', `${ARCH}/1166691/000162828026066783/ex991-9302026.htm`),
};

const CMCSA = [
  { date: '2024-01-25', trimestre: 'T4 2023', ca: 31253, caAnPasse: 30552, op: 4484, opAnPasse: 4530, croissanceClients: croissance(52136, 52425), guidance: null, horsSerie: true },
  { date: '2024-04-25', trimestre: 'T1 2024', ca: 30058, caAnPasse: 29691, op: 5810, opAnPasse: 5646, croissanceClients: croissance(51971, 52507), guidance: null },
  { date: '2024-07-23', trimestre: 'T2 2024', ca: 29688, caAnPasse: 30513, op: 6635, opAnPasse: 6709, croissanceClients: croissance(51696, 52280), guidance: null },
  { date: '2024-10-31', trimestre: 'T3 2024', ca: 32070, caAnPasse: 30115, op: 5859, opAnPasse: 6475, croissanceClients: croissance(51667, 52320), guidance: null },
  { date: '2025-01-30', trimestre: 'T4 2024', ca: 31915, caAnPasse: 31253, op: 4993, opAnPasse: 4484, croissanceClients: croissance(51609, 52136), guidance: null },
  { date: '2025-04-24', trimestre: 'T1 2025', ca: 29887, caAnPasse: 30058, op: 5658, opAnPasse: 5810, croissanceClients: croissance(51381, 51971), guidance: null },
  { date: '2025-07-31', trimestre: 'T2 2025', ca: 30313, caAnPasse: 29688, op: 5992, opAnPasse: 6635, croissanceClients: croissance(51156, 51696), guidance: null },
  { date: '2025-10-30', trimestre: 'T3 2025', ca: 31198, caAnPasse: 32070, op: 5534, opAnPasse: 5859, croissanceClients: croissance(50947, 51667), guidance: null },
  { date: '2026-01-29', trimestre: 'T4 2025', ca: 32310, caAnPasse: 31915, op: 3488, opAnPasse: 4993, croissanceClients: croissance(50766, 51609), guidance: null },
  // L'indicateur fixé à l'entrée n'est plus imprimé : D2 non publié (§2).
  { date: '2026-04-23', trimestre: 'T1 2026', ca: 31457, caAnPasse: 29887, op: 4135, opAnPasse: 5658, croissanceClients: null, guidance: null },
  { date: '2026-07-23', trimestre: 'T2 2026', ca: 29940, caAnPasse: 30313, op: 5160, opAnPasse: 5992, croissanceClients: null, guidance: null },
  { date: '2026-10-22', trimestre: 'T3 2026', ca: 29298, caAnPasse: 31198, op: 5320, opAnPasse: 5534, croissanceClients: null, guidance: null },
];

// ═════════════════════════════════════════════════════════════════════════════
// L3HARRIS (LHX) — industriel
//
// ONZE LIGNES. Le communiqué du quatrième trimestre 2023 date du 25 janvier 2024 : HORS SÉRIE,
// il ne fournit que les valeurs précédentes de la première ligne (précision 7).
//
// CA DE LA THÈSE : le chiffre d'affaires TOTAL. Décision de Flo du 27 novembre 2026, prise avant
// toute lecture : un segment n'est retenu que s'il est ENTIÈREMENT spatial. « Space & Airborne
// Systems » mêle le spatial à l'aéronautique militaire ; il est d'ailleurs refondu en 2026.
//
// D1 SE LIT SUR LA CROISSANCE ORGANIQUE (§4 : « si la société publie une croissance organique,
// c'est elle qu'on prend »). L3Harris imprime un tableau de rapprochement — chiffre d'affaires
// GAAP, ajustements de périmètre, chiffre d'affaires organique, pour le trimestre et pour son
// comparatif. La croissance est donc CALCULÉE sur ces deux montants (précision 3), pas lue dans
// le pourcentage arrondi du titre. Une ligne n'en imprime pas : le T2 2026 (« up 8% », aucun
// ajustement, aucun tableau) ; la croissance publiée y reprend sa place.
// PREMIÈRE SOCIÉTÉ DU REJEU LUE AINSI. RTX et Trimble publient aussi une croissance organique et
// ont été lues sur leur croissance publiée : à revoir, consigné au carnet de bord.
//
// INDICATEUR DE DEMANDE : LES COMMANDES (« orders »), première branche de §2. Imprimées au
// dixième de milliard → intervalle [basse, haute]. Trois trous : les communiqués des quatrièmes
// trimestres ne donnent que les commandes de l'EXERCICE, et celui du T1 2025 n'en donne aucune.
// Le quatrième trimestre serait calculable par soustraction, mais rien d'imprimé ne permet de
// vérifier la dérivation : non publié, et pas de repli sur le carnet (§2).
// Au T1 2024, 5,5 milliards pour 5 211 millions de ventes enjambe le seuil de 1,05 ; le
// communiqué imprime lui-même « book-to-bill of 1.06x », ce qui borne les commandes à
// [1,055 ; 1,065[ fois les ventes : l'intervalle retenu est l'intersection des deux arrondis.
//
// D3 : prévision annuelle de chiffre d'affaires, avec l'ancienne fourchette imprimée à côté de
// la nouvelle. Le 25 avril 2024, la borne basse passe de 20,7 à 20,8 milliards alors que le
// dirigeant dit « reaffirming revenue » : le milieu monte, critère de §5 → « relevée » (première
// ligne, aucune alerte n'en dépend). Le 24 avril 2025, la fourchette est abaissée « for
// divestiture » (cession de l'aviation commerciale) : le milieu baisse → « abaissée », telle que
// §5 la définit. La méthode n'a pas de règle de périmètre ; constat versé au bilan.
//
// Montants en MILLIONS de dollars, tels qu'imprimés dans l'annexe 99.1. Coût des ventes =
// « Cost of revenue ». Les trimestres hors clôture recoupent le balisage du 10-Q.
// ═════════════════════════════════════════════════════════════════════════════

const LHX_SRC = {
  '2024-01-25': src('8-K', '2024-01-25', `${ARCH}/202058/000020205824000010/exhibit991q4cy23earnings.htm`),
  '2024-04-25': src('8-K', '2024-04-25', `${ARCH}/202058/000020205824000102/exhibit991q1cy24earnings.htm`),
  '2024-07-25': src('8-K', '2024-07-25', `${ARCH}/202058/000020205824000139/exhibit991q2cy24earnings.htm`),
  '2024-10-24': src('8-K', '2024-10-24', `${ARCH}/202058/000020205824000166/exhibit991q3cy24earnings.htm`),
  '2025-01-30': src('8-K', '2025-01-30', `${ARCH}/202058/000020205825000011/exhibit991q4cy24earnings.htm`),
  '2025-04-24': src('8-K', '2025-04-24', `${ARCH}/202058/000020205825000098/exhibit991q1cy25earnings.htm`),
  '2025-07-24': src('8-K', '2025-07-24', `${ARCH}/202058/000020205825000147/exhibit991q2cy25earnings.htm`),
  '2025-10-30': src('8-K', '2025-10-30', `${ARCH}/202058/000020205825000169/exhibit991q3cy25earnings.htm`),
  '2026-01-29': src('8-K', '2026-01-29', `${ARCH}/202058/000020205826000008/exhibit991q4cy25earnings.htm`),
  '2026-04-30': src('8-K', '2026-04-30', `${ARCH}/202058/000020205826000032/exhibit991q1cy26earnings.htm`),
  '2026-07-29': src('8-K', '2026-07-29', `${ARCH}/202058/000020205826000054/exhibit991q2cy26earnings.htm`),
  '2026-10-29': src('8-K', '2026-10-29', `${ARCH}/202058/000020205826000084/exhibit991q3cy26earnings.htm`),
};

// croissanceOrganique : chiffre d'affaires organique du trimestre contre celui de son comparatif,
// les deux montants du tableau de rapprochement du communiqué du jour.
const LHX = [
  { date: '2024-01-25', trimestre: 'T4 2023', ca: 5340, caAnPasse: 4578, croissanceOrganique: croissance(4639, 4570), cout: 3935, op: 154, opAnPasse: 495, commandes: null, guidance: g(2024, 20700, 21300), horsSerie: true },
  { date: '2024-04-25', trimestre: 'T1 2024', ca: 5211, caAnPasse: 4471, croissanceOrganique: croissance(4669, 4462), cout: 3863, op: 378, opAnPasse: 393, commandes: [5498, 5550], guidance: g(2024, 20800, 21300) },
  { date: '2024-07-25', trimestre: 'T2 2024', ca: 5299, caAnPasse: 4693, croissanceOrganique: croissance(4718, 4674), cout: 3939, op: 476, opAnPasse: 400, commandes: [5150, 5250], guidance: g(2024, 21000, 21300) },
  { date: '2024-10-24', trimestre: 'T3 2024', ca: 5292, caAnPasse: 4915, croissanceOrganique: croissance(5133, 4873), cout: 3873, op: 495, opAnPasse: 479, commandes: [7150, 7250], guidance: g(2024, 21100, 21300) },
  // Commandes de l'exercice seulement (24,2 milliards) : le trimestre n'est pas publié.
  { date: '2025-01-30', trimestre: 'T4 2024', ca: 5523, caAnPasse: 5340, croissanceOrganique: croissance(5523, 5286), cout: 4126, op: 569, opAnPasse: 154, commandes: null, guidance: g(2025, 21800, 22200) },
  // Aucune commande imprimée. Prévision ramenée de 21,8–22,2 à 21,4–21,7 « for divestiture ».
  { date: '2025-04-24', trimestre: 'T1 2025', ca: 5132, caAnPasse: 5211, croissanceOrganique: croissance(5132, 5160), cout: 3782, op: 525, opAnPasse: 378, commandes: null, guidance: g(2025, 21400, 21700) },
  { date: '2025-07-24', trimestre: 'T2 2025', ca: 5426, caAnPasse: 5299, croissanceOrganique: croissance(5426, 5117), cout: 4091, op: 571, opAnPasse: 476, commandes: [8250, 8350], guidance: g(2025, 21750, 21750) },
  { date: '2025-10-30', trimestre: 'T3 2025', ca: 5659, caAnPasse: 5292, croissanceOrganique: croissance(5659, 5124), cout: 4165, op: 621, opAnPasse: 495, commandes: [6650, 6750], guidance: g(2025, 22000, 22000) },
  // Commandes de l'exercice seulement (27,5 milliards).
  { date: '2026-01-29', trimestre: 'T4 2025', ca: 5648, caAnPasse: 5523, croissanceOrganique: croissance(5648, 5345), cout: 4202, op: 393, opAnPasse: 569, commandes: null, guidance: g(2026, 23000, 23500) },
  { date: '2026-04-30', trimestre: 'T1 2026', ca: 5744, caAnPasse: 5132, croissanceOrganique: croissance(5744, 4986), cout: 4342, op: 652, opAnPasse: 525, commandes: [7750, 7850], guidance: g(2026, 23000, 23500) },
  // Aucune croissance organique imprimée (« up 8% ») : croissance publiée.
  { date: '2026-07-29', trimestre: 'T2 2026', ca: 5881, caAnPasse: 5426, cout: 4379, op: 654, opAnPasse: 571, commandes: [7250, 7350], guidance: g(2026, 23200, 23700) },
  { date: '2026-10-29', trimestre: 'T3 2026', ca: 6060, caAnPasse: 5659, croissanceOrganique: croissance(6060, 5556), cout: 4448, op: 786, opAnPasse: 621, commandes: [19250, 19350], guidance: g(2026, 23500, 23700) },
];

// ═════════════════════════════════════════════════════════════════════════════
// HONEYWELL (HON) — industriel
//
// DOUZE LIGNES : le communiqué du quatrième trimestre 2023 date du 1er février 2024, premier jour
// de la fenêtre. Hors série : le 26 octobre 2023. Sept autres 8-K rubrique 2.02 de la période ne
// sont pas des publications de résultats (acquisition, refonte des segments, mises à jour) :
// précision 2, aucune ligne ; ce qu'ils annoncent se lit à la publication suivante.
//
// CA DE LA THÈSE : le chiffre d'affaires TOTAL (décision de Flo du 27 novembre 2026 : un segment
// n'est retenu que s'il est entièrement spatial ; « Aerospace Technologies » ne l'est pas).
// D1 SUR LA CROISSANCE ORGANIQUE (§4), imprimée en POURCENTAGE ENTIER sans tableau de montants :
// c'est le cas que la précision 3 admet. Entre deux arrondis, un écart de deux points ou plus est
// sûr, un écart nul est « stable », un écart d'un point est indécidable → lecture neutre et
// drapeau d'hésitation. SIX lignes sur douze sont dans ce cas : la série bouge peu.
// Au T4 2025, l'organique imprimé (11 %) est celui des ventes « ajustées » ; c'est le seul que le
// communiqué donne, et l'écart avec la ligne précédente (6 %) ne dépend pas de cette nuance.
//
// INDICATEUR DE DEMANDE : LE CARNET, imprimé en montant à l'entrée (« $31.8 billion ») ; les
// commandes ne sont données qu'en variation. Le communiqué ne l'imprime pas chaque trimestre,
// mais le 10-Q déposé LE MÊME JOUR porte les obligations restantes, qui lui correspondent
// (32 012 pour « $32.0 billion ») : utilisable (précision 4). Aux quatrièmes trimestres, le 10-K
// est déposé après : la ligne lit le montant arrondi du communiqué (31,8 puis 35,3 milliards,
// d'où `demiArrondiCarnet`). Le communiqué du T4 2025 n'imprime que « over $37 billion » : une
// borne, pas un montant → non publié sur la ligne (précédent Planet Labs) ; le 10-K (37 475)
// sert de valeur précédente à la suivante.
//
// D4 : le compte de résultat n'a pas de ligne de résultat d'exploitation ; le montant GAAP vient
// du tableau de rapprochement du communiqué (« Operating income »). NE PAS se servir du fait XBRL
// `OperatingIncomeLoss` du 10-Q : c'est le profit des segments (2 021 contre 1 860 au T1 2024).
//
// DEUX SCISSIONS EN COURS DE SÉRIE — Solstice (30 octobre 2025) et Honeywell Aerospace (29 juin
// 2026) — et la méthode n'a aucune règle de périmètre. Lecture retenue (Flo, 28 novembre 2026 :
// « l'option la plus logique »), décidée AVANT de calculer les soldes :
//  · PRÉVISION : la société imprime l'ancienne fourchette ramenée au nouveau périmètre à côté de
//    la nouvelle ; ce sont ces deux-là qu'on compare (précision 8, « tel que le communiqué
//    l'imprime »). Le 23 octobre 2025 (40,1–40,6 rebasé → 40,7–40,9, mais 40,8–41,3 publié avant)
//    et le 23 juillet 2026 (19,9–20,2 → 19,8–20,0, croissance organique relevée de 2–3 % à
//    3–4 %), les deux lectures sont de sens contraire → « maintenue » et hésitation (§3).
//  · CARNET : le 22 octobre 2026, 18 798 contre 38 008 un trimestre plus tôt n'est que la
//    scission ; le communiqué n'imprime aucun carnet précédent sur le nouveau périmètre → D2 non
//    publié sur cette ligne (« ce qui manque est non publié »), la valeur servant à la suivante.
//  · D1 et D4 se lisent sur l'organique et sur les comparatifs retraités que le communiqué du
//    jour imprime (4 994 contre 4 929 au T3 2026).
//
// Montants en MILLIONS de dollars. Coût des ventes = « Cost of products and services sold ».
// ═════════════════════════════════════════════════════════════════════════════

const HON_SRC = {
  '2023-10-26': src('8-K', '2023-10-26', `${ARCH}/773840/000077384023000083/exhibit99-q32023earningsre.htm`),
  '2024-02-01': src('8-K', '2024-02-01', `${ARCH}/773840/000077384024000007/exhibit99-q42023earningsre.htm`),
  '2024-04-25': src('8-K', '2024-04-25', `${ARCH}/773840/000077384024000045/exhibit99-q12024earningsre.htm`),
  '2024-07-25': src('8-K', '2024-07-25', `${ARCH}/773840/000077384024000081/exhibit99-q22024earningsre.htm`),
  '2024-10-24': src('8-K', '2024-10-24', `${ARCH}/773840/000077384024000097/exhibit99-q32024earningsre.htm`),
  '2025-02-06': src('8-K', '2025-02-06', `${ARCH}/773840/000077384025000005/exhibit991-q42024earningsr.htm`),
  '2025-04-29': src('8-K', '2025-04-29', `${ARCH}/773840/000077384025000035/exhibit99-q12025earningsre.htm`),
  '2025-07-24': src('8-K', '2025-07-24', `${ARCH}/773840/000077384025000062/exhibit99-q22025earningsre.htm`),
  '2025-10-23': src('8-K', '2025-10-23', `${ARCH}/773840/000077384025000104/exhibit99-q32025earningsre.htm`),
  '2026-01-29': src('8-K', '2026-01-29', `${ARCH}/773840/000077384026000006/exhibit991-q42025earningsr.htm`),
  '2026-04-23': src('8-K', '2026-04-23', `${ARCH}/773840/000077384026000055/exhibit99-q12026earningsre.htm`),
  '2026-07-23': src('8-K', '2026-07-23', `${ARCH}/773840/000077384026000120/exhibit99-q22026earningsre.htm`),
  '2026-10-22': src('8-K', '2026-10-22', `${ARCH}/773840/000077384026000141/exhibit99-q32026earningsre.htm`),
};

// croissanceOrganique : pourcentage entier imprimé. carnetTardif : la valeur ne compte pas sur
// la ligne mais sert de valeur précédente à la suivante (10-K tardif, ou rupture de périmètre).
const HON = [
  { date: '2023-10-26', trimestre: 'T3 2023', ca: 9212, caAnPasse: 8951, croissanceOrganique: 2, cout: 5670, op: 1926, opAnPasse: 1742, carnet: 31352, guidance: g(2023, 36800, 37100), horsSerie: true },
  // Carnet de 31,8 milliards contre 31 352 : le ratio enjambe 1,05 selon l'arrondi → neutre.
  { date: '2024-02-01', trimestre: 'T4 2023', ca: 9440, caAnPasse: 9186, croissanceOrganique: 2, cout: 6201, op: 1583, opAnPasse: 1813, carnet: 31800, guidance: g(2024, 38100, 38900), hesitation: true },
  { date: '2024-04-25', trimestre: 'T1 2024', ca: 9105, caAnPasse: 8864, croissanceOrganique: 3, cout: 5583, op: 1860, opAnPasse: 1692, carnet: 32012, guidance: g(2024, 38100, 38900), hesitation: true },
  { date: '2024-07-25', trimestre: 'T2 2024', ca: 9577, caAnPasse: 9146, croissanceOrganique: 4, cout: 5856, op: 1978, opAnPasse: 1883, carnet: 32010, guidance: g(2024, 39100, 39700), hesitation: true },
  { date: '2024-10-24', trimestre: 'T3 2024', ca: 9728, caAnPasse: 9212, croissanceOrganique: 3, cout: 5979, op: 1858, opAnPasse: 1926, carnet: 34337, guidance: g(2024, 38600, 38800), hesitation: true },
  { date: '2025-02-06', trimestre: 'T4 2024', ca: 10088, caAnPasse: 9440, croissanceOrganique: 2, cout: 6418, op: 1745, opAnPasse: 1583, carnet: 35300, guidance: g(2025, 39600, 40600), hesitation: true },
  { date: '2025-04-29', trimestre: 'T1 2025', ca: 9822, caAnPasse: 9105, croissanceOrganique: 4, cout: 6037, op: 1970, opAnPasse: 1860, carnet: 36097, guidance: g(2025, 39600, 40500) },
  { date: '2025-07-24', trimestre: 'T2 2025', ca: 10352, caAnPasse: 9577, croissanceOrganique: 5, cout: 6329, op: 2114, opAnPasse: 1978, carnet: 36601, guidance: g(2025, 40800, 41300), hesitation: true },
  // Scission de Solstice : fourchette publiée en baisse, fourchette rebasée en hausse → neutre.
  { date: '2025-10-23', trimestre: 'T3 2025', ca: 10408, caAnPasse: 9728, croissanceOrganique: 6, cout: 6861, op: 1754, opAnPasse: 1858, carnet: 39087, guidance: g(2025, 40700, 40900), statut: 'maintenue', hesitation: true },
  // « over $37 billion » : borne, non publié. 37 475 = 10-K du 17 février 2026, valeur précédente.
  { date: '2026-01-29', trimestre: 'T4 2025', ca: 9758, caAnPasse: 9169, croissanceOrganique: 11, cout: 6288, op: 996, opAnPasse: 1521, carnet: 37475, carnetTardif: true, guidance: g(2026, 38800, 39800) },
  { date: '2026-04-23', trimestre: 'T1 2026', ca: 9143, caAnPasse: 8925, croissanceOrganique: 2, cout: 5604, op: 1474, opAnPasse: 1721, carnet: 38262, guidance: g(2026, 38800, 39800) },
  // Scission de Honeywell Aerospace : ventes rebasées en baisse, organique relevé → neutre.
  { date: '2026-07-23', trimestre: 'T2 2026', ca: 9719, caAnPasse: 9322, croissanceOrganique: 4, cout: 6066, op: 1737, opAnPasse: 1843, carnet: 38008, guidance: g(2026, 19800, 20000), statut: 'maintenue', hesitation: true },
  // Carnet du nouveau périmètre, sans précédent comparable imprimé : non publié sur la ligne.
  { date: '2026-10-22', trimestre: 'T3 2026', ca: 4994, caAnPasse: 4929, croissanceOrganique: 7, cout: 2976, op: 740, opAnPasse: 413, carnet: 18798, carnetTardif: true, guidance: g(2026, 20000, 20100) },
];

// ═════════════════════════════════════════════════════════════════════════════
// LOCKHEED MARTIN (LMT) — industriel
//
// ONZE LIGNES. Le communiqué du quatrième trimestre 2023 date du 23 janvier 2024 : HORS SÉRIE.
//
// CA DE LA THÈSE : LE SEGMENT « SPACE » (décision de Flo du 27 novembre 2026 : un segment est
// retenu s'il est entièrement spatial). Ventes du segment, imprimées au million dans chaque
// communiqué avec leur comparatif. Aucune croissance organique n'est publiée.
// D2, D4 et le garde-fou restent sur les TOTAUX de la société (ambiguïté D1/D2 relevée le
// 21 novembre 2026 : D1 dit « CA de la thèse », D2 « CA du trimestre ») : carnet total, ventes
// totales, résultat d'exploitation consolidé (« Total consolidated operating profit », GAAP).
//
// INDICATEUR DE DEMANDE : le carnet total, imprimé au million à chaque communiqué.
// D3 : prévision annuelle de ventes, ancienne fourchette imprimée à côté de la nouvelle.
// « ~$71,250 » le 22 octobre 2024 : un point, au-dessus du milieu précédent (71 000) → relevée.
//
// D4 PORTE TROIS CHARGES SUR PROGRAMMES CLASSIFIÉS : T4 2024 (résultat d'exploitation de 696
// contre 2 293) et T2 2025 (748 contre 2 148) en baisse, puis les mêmes trimestres servent de
// comparatif un an plus tard et D4 repart en hausse (T4 2025, T2 2026). Lu tel que les
// communiqués l'impriment ; même mécanisme que le comparatif exceptionnel de RTX.
//
// Montants en MILLIONS de dollars. Coût des ventes = ventes − « Gross profit » imprimé.
// Extracteur : scripts/rejeu/lmt.py.
// ═════════════════════════════════════════════════════════════════════════════

const LMT_SRC = {
  '2024-01-23': src('8-K', '2024-01-23', `${ARCH}/936468/000093646824000006/ex991q42023.htm`),
  '2024-04-23': src('8-K', '2024-04-23', `${ARCH}/936468/000093646824000050/ex991q12024.htm`),
  '2024-07-23': src('8-K', '2024-07-23', `${ARCH}/936468/000093646824000093/ex991q22024.htm`),
  '2024-10-22': src('8-K', '2024-10-22', `${ARCH}/936468/000093646824000107/ex991q32024.htm`),
  '2025-01-28': src('8-K', '2025-01-28', `${ARCH}/936468/000093646825000006/ex991q42024.htm`),
  '2025-04-22': src('8-K', '2025-04-22', `${ARCH}/936468/000093646825000031/ex991q12025.htm`),
  '2025-07-22': src('8-K', '2025-07-22', `${ARCH}/936468/000162828025035502/ex991q22025.htm`),
  '2025-10-21': src('8-K', '2025-10-21', `${ARCH}/936468/000162828025045582/ex991q32025.htm`),
  '2026-01-29': src('8-K', '2026-01-29', `${ARCH}/936468/000162828026003970/ex991q42025.htm`),
  '2026-04-23': src('8-K', '2026-04-23', `${ARCH}/936468/000162828026026683/ex991q12026.htm`),
  '2026-07-23': src('8-K', '2026-07-23', `${ARCH}/936468/000162828026049277/ex991q22026.htm`),
  '2026-10-22': src('8-K', '2026-10-22', `${ARCH}/936468/000162828026066780/ex991q32026.htm`),
};

const LMT = [
  { date: '2024-01-23', trimestre: 'T4 2023', caThese: 3379, caTheseAnPasse: 3266, ca: 18874, caAnPasse: 18991, cout: 18874 - 2295, op: 2293, opAnPasse: 2293, carnet: 160567, guidance: g(2024, 68500, 70000), horsSerie: true },
  { date: '2024-04-23', trimestre: 'T1 2024', caThese: 3269, caTheseAnPasse: 2959, ca: 17195, caAnPasse: 15126, cout: 17195 - 1993, op: 2029, opAnPasse: 2037, carnet: 159368, guidance: g(2024, 68500, 70000) },
  { date: '2024-07-23', trimestre: 'T2 2024', caThese: 3195, caTheseAnPasse: 3166, ca: 18122, caAnPasse: 16693, cout: 18122 - 2130, op: 2148, opAnPasse: 2135, carnet: 158342, guidance: g(2024, 70500, 71500) },
  { date: '2024-10-22', trimestre: 'T3 2024', caThese: 3075, caTheseAnPasse: 3101, ca: 17104, caAnPasse: 16878, cout: 17104 - 2117, op: 2140, opAnPasse: 2042, carnet: 165693, guidance: g(2024, 71250, 71250) },
  { date: '2025-01-28', trimestre: 'T4 2024', caThese: 2940, caTheseAnPasse: 3379, ca: 18622, caAnPasse: 18874, cout: 18622 - 690, op: 696, opAnPasse: 2293, carnet: 176040, guidance: g(2025, 73750, 74750) },
  { date: '2025-04-22', trimestre: 'T1 2025', caThese: 3205, caTheseAnPasse: 3269, ca: 17963, caAnPasse: 17195, cout: 17963 - 2323, op: 2372, opAnPasse: 2029, carnet: 172974, guidance: g(2025, 73750, 74750) },
  { date: '2025-07-22', trimestre: 'T2 2025', caThese: 3307, caTheseAnPasse: 3195, ca: 18155, caAnPasse: 18122, cout: 18155 - 734, op: 748, opAnPasse: 2148, carnet: 166530, guidance: g(2025, 73750, 74750) },
  { date: '2025-10-21', trimestre: 'T3 2025', caThese: 3356, caTheseAnPasse: 3075, ca: 18609, caAnPasse: 17104, cout: 18609 - 2240, op: 2280, opAnPasse: 2140, carnet: 179071, guidance: g(2025, 74250, 74750) },
  { date: '2026-01-29', trimestre: 'T4 2025', caThese: 3161, caTheseAnPasse: 2940, ca: 20321, caAnPasse: 18622, cout: 20321 - 2322, op: 2331, opAnPasse: 696, carnet: 193622, guidance: g(2026, 77500, 80000) },
  { date: '2026-04-23', trimestre: 'T1 2026', caThese: 3428, caTheseAnPasse: 3205, ca: 18021, caAnPasse: 17963, cout: 18021 - 2078, op: 2063, opAnPasse: 2372, carnet: 186427, guidance: g(2026, 77500, 80000) },
  { date: '2026-07-23', trimestre: 'T2 2026', caThese: 3496, caTheseAnPasse: 3307, ca: 20063, caAnPasse: 18155, cout: 20063 - 2446, op: 2479, opAnPasse: 748, carnet: 230416, guidance: g(2026, 79750, 81750) },
  { date: '2026-10-22', trimestre: 'T3 2026', caThese: 3485, caTheseAnPasse: 3356, ca: 20711, caAnPasse: 18609, cout: 20711 - 2436, op: 2443, opAnPasse: 2280, carnet: 291984, guidance: g(2026, 80000, 82000) },
];

// ═════════════════════════════════════════════════════════════════════════════
// NORTHROP GRUMMAN (NOC) — industriel
//
// ONZE LIGNES. Le communiqué du quatrième trimestre 2023 date du 25 janvier 2024 : HORS SÉRIE.
//
// CA DE LA THÈSE : LE SEGMENT « SPACE SYSTEMS » (décision de Flo du 27 novembre 2026). Ventes du
// segment et leur comparatif, tels que le communiqué du jour les imprime (précision 8) : la
// société redécoupe ses segments deux fois dans la série, et chaque communiqué retraite son
// propre comparatif (T4 2023 : 3 602 à l'origine, 3 098 comme comparatif un an plus tard).
// Une croissance organique n'est imprimée que deux fois, pour la société entière ; elle ne porte
// pas sur le chiffre d'affaires de la thèse et ne sert donc pas à D1.
// D2, D4 et le garde-fou sur les TOTAUX : carnet total, ventes totales, résultat d'exploitation.
//
// QUATRIÈMES TRIMESTRES : le compte de résultat du communiqué annuel ne porte que l'exercice.
// Ventes et résultat d'exploitation du trimestre sont imprimés dans le tableau des segments ;
// le coût des ventes du trimestre ne l'est pas. Il est DÉRIVÉ (exercice moins neuf mois du
// communiqué précédent), et la dérivation est vérifiée : la même soustraction redonne au million
// les ventes et le résultat d'exploitation imprimés (T4 2024 : 10 686 et 1 089 ; T4 2025 : 11 712
// et 1 271). C'est la condition tenue depuis EchoStar pour dériver.
//
// D3 : prévision annuelle de ventes, avec « Prior: » imprimé à chaque révision. Deux abaissements
// en 2025 (42 000–42 500 → 42 050–42 250 → 41 700–41 900) : le milieu baisse deux fois, alors que
// le titre annonce « raises 2025 guidance » — pour le résultat et la trésorerie, pas pour les
// ventes, qui sont la prévision principale de §5.
//
// D4 : le T4 2023 porte la charge du B-21 (perte d'exploitation de 393), d'où une hausse au
// T4 2024 par le seul comparatif ; le T2 2025 porte un gain de cession de 231.
//
// Montants en MILLIONS de dollars. Coût des ventes = coûts « Product » + « Service ».
// Extracteur : scripts/rejeu/noc.py.
// ═════════════════════════════════════════════════════════════════════════════

const NOC_SRC = {
  '2024-01-25': src('8-K', '2024-01-25', `${ARCH}/1133421/000113342124000004/noc-12312023xearningsreleaa.htm`),
  '2024-04-25': src('8-K', '2024-04-25', `${ARCH}/1133421/000113342124000025/noc-03312024xearningsrelea.htm`),
  '2024-07-25': src('8-K', '2024-07-25', `${ARCH}/1133421/000113342124000050/noc-06302024xearningsrelea.htm`),
  '2024-10-24': src('8-K', '2024-10-24', `${ARCH}/1133421/000113342124000063/noc-09302024xearningsrelea.htm`),
  '2025-01-30': src('8-K', '2025-01-30', `${ARCH}/1133421/000113342125000005/noc-12312024xearningsrelea.htm`),
  '2025-04-22': src('8-K', '2025-04-22', `${ARCH}/1133421/000113342125000022/noc-03312025xearningsrelea.htm`),
  '2025-07-22': src('8-K', '2025-07-22', `${ARCH}/1133421/000113342125000047/noc-06302025xearningsrelea.htm`),
  '2025-10-21': src('8-K', '2025-10-21', `${ARCH}/1133421/000113342125000052/noc-09302025xearningsrelea.htm`),
  '2026-01-27': src('8-K', '2026-01-27', `${ARCH}/1133421/000113342126000002/noc-12312025xearningsrelea.htm`),
  '2026-04-21': src('8-K', '2026-04-21', `${ARCH}/1133421/000113342126000015/noc-03312026xearningsrelea.htm`),
  '2026-07-21': src('8-K', '2026-07-21', `${ARCH}/1133421/000113342126000033/noc-06302026xearningsrelea.htm`),
  '2026-10-20': src('8-K', '2026-10-20', `${ARCH}/1133421/000113342126000037/noc-09302026xearningsrelea.htm`),
};

const NOC = [
  { date: '2024-01-25', trimestre: 'T4 2023', caThese: 3602, caTheseAnPasse: 3278, ca: 10638, caAnPasse: 10033, cout: null, op: -393, opAnPasse: null, carnet: 84230, guidance: g(2024, 40800, 41200), horsSerie: true },
  { date: '2024-04-25', trimestre: 'T1 2024', caThese: 3655, caTheseAnPasse: 3350, ca: 10133, caAnPasse: 9301, cout: 6411 + 1589, op: 1071, opAnPasse: 947, carnet: 78920, guidance: g(2024, 40800, 41200) },
  { date: '2024-07-25', trimestre: 'T2 2024', caThese: 3573, caTheseAnPasse: 3488, ca: 10218, caAnPasse: 9576, cout: 6388 + 1639, op: 1090, opAnPasse: 967, carnet: 83118, guidance: g(2024, 41000, 41400) },
  { date: '2024-10-24', trimestre: 'T3 2024', caThese: 2870, caTheseAnPasse: 2953, ca: 9996, caAnPasse: 9775, cout: 6280 + 1610, op: 1120, opAnPasse: 1016, carnet: 84800, guidance: g(2024, 41000, 41400) },
  { date: '2025-01-30', trimestre: 'T4 2024', caThese: 2710, caTheseAnPasse: 3098, ca: 10686, caAnPasse: 10638, cout: (26188 + 6483) - (19079 + 4838), op: 1089, opAnPasse: -393, carnet: 91468, guidance: g(2025, 42000, 42500) },
  { date: '2025-04-22', trimestre: 'T1 2025', caThese: 2568, caTheseAnPasse: 3149, ca: 9468, caAnPasse: 10133, cout: 6366 + 1522, op: 573, opAnPasse: 1071, carnet: 92797, guidance: g(2025, 42000, 42500) },
  { date: '2025-07-22', trimestre: 'T2 2025', caThese: 2646, caTheseAnPasse: 3002, ca: 10351, caAnPasse: 10218, cout: 6526 + 1615, op: 1425, opAnPasse: 1090, carnet: 89737, guidance: g(2025, 42050, 42250) },
  { date: '2025-10-21', trimestre: 'T3 2025', caThese: 2698, caTheseAnPasse: 2870, ca: 10423, caAnPasse: 9996, cout: 6631 + 1565, op: 1242, opAnPasse: 1120, carnet: 91448, guidance: g(2025, 41700, 41900) },
  { date: '2026-01-27', trimestre: 'T4 2025', caThese: 2859, caTheseAnPasse: 2710, ca: 11712, caAnPasse: 10686, cout: (27280 + 6361) - (19523 + 4702), op: 1271, opAnPasse: 1089, carnet: 95681, guidance: g(2026, 43500, 44000) },
  { date: '2026-04-21', trimestre: 'T1 2026', caThese: 2480, caTheseAnPasse: 2568, ca: 9881, caAnPasse: 9468, cout: 6433 + 1488, op: 989, opAnPasse: 573, carnet: 95608, guidance: g(2026, 43500, 44000) },
  { date: '2026-07-21', trimestre: 'T2 2026', caThese: 2753, caTheseAnPasse: 2646, ca: 10876, caAnPasse: 10351, cout: 7155 + 1600, op: 1096, opAnPasse: 1425, carnet: 104692, guidance: g(2026, 43750, 44250) },
  { date: '2026-10-20', trimestre: 'T3 2026', caThese: 2749, caTheseAnPasse: 2698, ca: 11122, caAnPasse: 10423, cout: 7198 + 1572, op: 1269, opAnPasse: 1242, carnet: 109597, guidance: g(2026, 43750, 44250) },
];

// ═════════════════════════════════════════════════════════════════════════════
// BOEING (BA) — industriel — dernière société de l'univers
//
// ONZE LIGNES. Le communiqué du quatrième trimestre 2023 date du 31 janvier 2024, veille de
// l'ouverture de la fenêtre : HORS SÉRIE. Le 8-K rubrique 2.02 du 11 octobre 2024 est une
// pré-annonce des résultats du troisième trimestre : précision 2, aucune ligne.
//
// CA DE LA THÈSE : le chiffre d'affaires TOTAL (décision de Flo du 27 novembre 2026 : « Defense,
// Space & Security » est un segment mixte). Aucune croissance organique n'est publiée.
// INDICATEUR DE DEMANDE : le carnet total, imprimé au million à chaque communiqué.
//
// D3 EST MUET SUR LES ONZE LIGNES. Boeing ne donne plus aucune prévision chiffrée d'exercice
// depuis janvier 2024. Les douze communiqués ont été balayés : ils portent des CADENCES de
// production (« 38 per month by year end ») et des JALONS de certification (première livraison
// du 777-9 « in 2026 », repoussée à 2027 le 29 octobre 2025). Une cadence mensuelle n'est pas
// une « prévision annuelle » au sens de §5, et la clause du jalon daté ne vaut que « pour un
// pré-revenus ». Lecture alternative consignée au carnet de bord : le report du 777-9 lu comme
// un abaissement.
//
// GARDE-FOU DE MARGE BRUTE : le coût des ventes est « Total costs and expenses » (produits,
// services, financement). Il DÉPASSE les ventes trois trimestres : T3 2024, T4 2024 et T3 2025
// → marge brute négative, aucune Bascule possible sur ces lignes.
// D4 : marges souvent négatives, donc seuil de cinq points (§4). Le T4 2025 porte un gain de
// cession (résultat d'exploitation de 8 777 pour 23 948 de ventes).
//
// Montants en MILLIONS de dollars, colonne trimestrielle de l'annexe 99.1.
// ═════════════════════════════════════════════════════════════════════════════

const BA_SRC = {
  '2024-01-31': src('8-K', '2024-01-31', `${ARCH}/12927/000001292724000007/a202312dec318kprex991.htm`),
  '2024-04-24': src('8-K', '2024-04-24', `${ARCH}/12927/000001292724000022/a202403mar318kprex991.htm`),
  '2024-07-31': src('8-K', '2024-07-31', `${ARCH}/12927/000001292724000051/a202406jun308kprex991.htm`),
  '2024-10-23': src('8-K', '2024-10-23', `${ARCH}/12927/000001292724000079/a202409sep308kprex991.htm`),
  '2025-01-28': src('8-K', '2025-01-28', `${ARCH}/12927/000001292725000010/a202412dec318kprex991.htm`),
  '2025-04-23': src('8-K', '2025-04-23', `${ARCH}/12927/000001292725000027/a202503mar318kprex991.htm`),
  '2025-07-29': src('8-K', '2025-07-29', `${ARCH}/12927/000001292725000058/a202506jun308kprex991.htm`),
  '2025-10-29': src('8-K', '2025-10-29', `${ARCH}/12927/000162828025046915/a202509sep308kprex991.htm`),
  '2026-01-27': src('8-K', '2026-01-27', `${ARCH}/12927/000162828026003518/a202512dec318kprex991.htm`),
  '2026-04-22': src('8-K', '2026-04-22', `${ARCH}/12927/000162828026026391/a202603mar318kprex991.htm`),
  '2026-07-28': src('8-K', '2026-07-28', `${ARCH}/12927/000162828026049929/a202606jun308kprex991.htm`),
  '2026-10-27': src('8-K', '2026-10-27', `${ARCH}/12927/000162828026067411/a202609sep308kprex991.htm`),
};

const BA = [
  { date: '2024-01-31', trimestre: 'T4 2023', ca: 22018, caAnPasse: 19980, cout: 19321, op: 283, opAnPasse: -345, carnet: 520195, guidance: null, horsSerie: true },
  { date: '2024-04-24', trimestre: 'T1 2024', ca: 16569, caAnPasse: 17921, cout: 14693, op: -86, opAnPasse: -149, carnet: 528749, guidance: null },
  { date: '2024-07-31', trimestre: 'T2 2024', ca: 16866, caAnPasse: 19751, cout: 15637, op: -1090, opAnPasse: -99, carnet: 515874, guidance: null },
  { date: '2024-10-23', trimestre: 'T3 2024', ca: 17840, caAnPasse: 18104, cout: 21347, op: -5761, opAnPasse: -808, carnet: 510509, guidance: null },
  { date: '2025-01-28', trimestre: 'T4 2024', ca: 15242, caAnPasse: 22018, cout: 16831, op: -3770, opAnPasse: 283, carnet: 521336, guidance: null },
  { date: '2025-04-23', trimestre: 'T1 2025', ca: 19496, caAnPasse: 16569, cout: 17079, op: 461, opAnPasse: -86, carnet: 544736, guidance: null },
  { date: '2025-07-29', trimestre: 'T2 2025', ca: 22749, caAnPasse: 16866, cout: 20314, op: -176, opAnPasse: -1090, carnet: 618538, guidance: null },
  { date: '2025-10-29', trimestre: 'T3 2025', ca: 23270, caAnPasse: 17840, cout: 25645, op: -4781, opAnPasse: -5761, carnet: 635688, guidance: null },
  { date: '2026-01-27', trimestre: 'T4 2025', ca: 23948, caAnPasse: 15242, cout: 22136, op: 8777, opAnPasse: -3770, carnet: 682207, guidance: null },
  { date: '2026-04-22', trimestre: 'T1 2026', ca: 22217, caAnPasse: 19496, cout: 19671, op: 448, opAnPasse: 461, carnet: 694709, guidance: null },
  { date: '2026-07-28', trimestre: 'T2 2026', ca: 24560, caAnPasse: 22749, cout: 22146, op: 156, opAnPasse: -176, carnet: 715261, guidance: null },
  { date: '2026-10-27', trimestre: 'T3 2026', ca: 24188, caAnPasse: 23270, cout: 22021, op: 354, opAnPasse: -4781, carnet: 745431, guidance: null },
];

// ═════════════════════════════════════════════════════════════════════════════
// ROCKET LAB (RKLB) — industriel — FICHE DU REJEU, distincte de la fiche publique
//
// Rocket Lab est la seule société de l'univers déjà au tracker public (entrée la veille du
// tirage). Mais sa fiche publique ne commence qu'au 8 mai 2025 : cinq publications de la fenêtre
// du protocole (27 février 2024 – 27 février 2025) n'avaient jamais été lues. Cette fiche-ci
// porte les DOUZE publications de la fenêtre et ne touche pas à data/tracker/.
//
// Mêmes paramètres que la fiche publique : chiffre d'affaires total ; indicateur de demande = le
// carnet ; §5, règle du trimestre seul (la société ne guide que le trimestre suivant).
//
// UNE DIFFÉRENCE DE LECTURE AVEC LA FICHE PUBLIQUE, À TRANCHER PAR FLO. La fiche publique tient
// le carnet pour « non publié » jusqu'au T4 2025, parce que le COMMUNIQUÉ ne l'imprime en
// montant qu'à partir de là. Or le rapport trimestriel ou annuel déposé LE MÊME JOUR porte les
// obligations restantes, qui sont ce carnet (1 847 322 pour « $1.85 billion ») : précision 4, « un
// 10-Q ou un 10-K sert s'il est déposé au plus tard le jour de la publication ». C'est la
// lecture appliquée à Trimble et à Honeywell dans ce rejeu, donc celle retenue ici. Seul le 10-K
// de 2023 est tardif (28 février 2024, un jour après le communiqué) : valeur précédente seulement
// — le cas même que cite la précision 4.
//
// Le 8-K rubrique 2.02 du 31 janvier 2024 est une pré-annonce : aucune ligne (précision 2).
// Montants en milliers de dollars. Trimestres hors clôture : balisage du 10-Q du jour ;
// trimestres de clôture : colonne trimestrielle du communiqué.
// ═════════════════════════════════════════════════════════════════════════════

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
  { date: '2024-02-27', trimestre: 'T4 2023', ca: 59991, caAnPasse: 51762, cout: 44499, op: -47883, opAnPasse: -37223, carnet: 1046126, carnetTardif: true, guidanceT: [92000, 98000] },
  { date: '2024-05-06', trimestre: 'T1 2024', ca: 92767, caAnPasse: 54895, cout: 68593, op: -43079, opAnPasse: -46017, carnet: 1015339, guidanceT: [105000, 110000] },
  { date: '2024-08-08', trimestre: 'T2 2024', ca: 106251, caAnPasse: 62045, cout: 79089, op: -43274, opAnPasse: -45159, carnet: 1066627, guidanceT: [100000, 105000] },
  { date: '2024-11-12', trimestre: 'T3 2024', ca: 104808, caAnPasse: 67661, cout: 76812, op: -51899, opAnPasse: -38859, carnet: 1047555, guidanceT: [125000, 135000] },
  { date: '2025-02-27', trimestre: 'T4 2024', ca: 132388, caAnPasse: 59991, cout: 95571, op: -51549, opAnPasse: -47883, carnet: 1067037, guidanceT: [117000, 123000] },
  { date: '2025-05-08', trimestre: 'T1 2025', ca: 122569, caAnPasse: 92767, cout: 87322, op: -59188, opAnPasse: -43079, carnet: 1066946, guidanceT: [130000, 140000] },
  { date: '2025-08-07', trimestre: 'T2 2025', ca: 144498, caAnPasse: 106251, cout: 98110, op: -59639, opAnPasse: -43274, carnet: 995410, guidanceT: [145000, 155000] },
  { date: '2025-11-10', trimestre: 'T3 2025', ca: 155080, caAnPasse: 104808, cout: 97766, op: -58969, opAnPasse: -51899, carnet: 1095977, guidanceT: [170000, 180000] },
  { date: '2026-02-26', trimestre: 'T4 2025', ca: 179652, caAnPasse: 132388, cout: 111420, op: -51042, opAnPasse: -51549, carnet: 1847322, guidanceT: [185000, 200000] },
  { date: '2026-05-07', trimestre: 'T1 2026', ca: 200348, caAnPasse: 122569, cout: 123855, op: -55969, opAnPasse: -59188, carnet: 2219756, guidanceT: [225000, 240000] },
  { date: '2026-08-10', trimestre: 'T2 2026', ca: 234066, caAnPasse: 144498, cout: 149490, op: -57514, opAnPasse: -59639, carnet: 2355949, guidanceT: [250000, 265000] },
  { date: '2026-11-09', trimestre: 'T3 2026', ca: 267834, caAnPasse: 155080, cout: 177763, op: -79189, opAnPasse: -58969, carnet: 3572965, guidanceT: [270000, 290000] },
];

// ── Séries ───────────────────────────────────────────────────────────────────

// ═════════════════════════════════════════════════════════════════════════════
// PLANET LABS (PL) — plateforme — exercice clos le 31 janvier
//
// Ce que la lecture des onze publications a imposé, et qu'aucune règle n'a eu à changer :
//  · §5 CHANGE DE RÈGLE EN COURS DE SÉRIE. Jusqu'au T3 FY2025 Planet ne guide que le trimestre
//    suivant : règle du trimestre seul, ±2 % contre le CA publié. À partir du T4 FY2025
//    (20 mars 2025) elle guide l'exercice : on compare les milieux de fourchette. Le texte le
//    prévoit — la règle du trimestre seul « ne s'applique qu'aux publications où la société ne
//    donne aucune prévision annuelle ». C'est une décision par ligne, pas par société.
//  · §4 D2 NE CHANGE PAS DE CHEMIN, LUI. L'indicateur de demande est fixé à l'entrée (§2) :
//    Planet publie un carnet (« backlog ») dès sa première ligne, donc c'est le carnet, et
//    « on ne le remplace pas ». La première ligne n'a pas de carnet précédent — le communiqué
//    du T3 FY2024 ne publiait qu'un ACV — donc D2 y est NON PUBLIÉ, et non pas rabattu sur le
//    nombre de clients. Tentation écartée : §2 interdit de substituer un indicateur à l'autre,
//    et Planet cesse de publier son nombre de clients après le T4 FY2025 de toute façon.
//  · LE CARNET AU 31 JANVIER 2026 N'EST PAS CHIFFRÉ : le communiqué du T4 FY2026 n'imprime que
//    « over $900 Million ». Retenir 900 000 importerait un arrondi de ±50 000 dans une variation
//    de carnet — ce que la précision 3 interdit. Règle d'hésitation de §3, « retenir la plus
//    neutre » : carnet NON PUBLIÉ, et D2 muet sur deux lignes (T4 FY2026 et T1 FY2027).
//  · Le nombre de clients est relevé dans les données ci-dessous mais N'ENTRE DANS AUCUN CALCUL,
//    puisque l'indicateur retenu est le carnet. Il est consigné parce qu'il documente ce que le
//    communiqué publiait, et parce qu'il faudrait le rouvrir si une v1.4 autorisait un repli.
//
// Montants en milliers de dollars, à la précision qu'imprime le communiqué du jour (précision 8).
// La ligne du 7 décembre 2023 est HORS SÉRIE : hors de la fenêtre de lecture du protocole, elle
// ne sert qu'à fournir les valeurs précédentes de la première ligne (précision 7).
// ═════════════════════════════════════════════════════════════════════════════

const PL_SRC = {
  '2023-12-07': src('8-K', '2023-12-07', `${ARCH}/1836833/000183683323000107/exhibit991q32024.htm`),
  '2024-03-28': src('8-K', '2024-03-28', `${ARCH}/1836833/000183683324000030/exhibit991q42024.htm`),
  '2024-06-06': src('8-K', '2024-06-06', `${ARCH}/1836833/000183683324000061/exhibit991q12025.htm`),
  '2024-09-05': src('8-K', '2024-09-05', `${ARCH}/1836833/000183683324000101/exhibit991q22025.htm`),
  '2024-12-09': src('8-K', '2024-12-09', `${ARCH}/1836833/000183683324000117/exhibit991q32025.htm`),
  '2025-03-20': src('8-K', '2025-03-20', `${ARCH}/1836833/000183683325000039/exhibit991q42025.htm`),
  '2025-06-04': src('8-K', '2025-06-04', `${ARCH}/1836833/000183683325000062/exhibit991q12026.htm`),
  '2025-09-08': src('8-K', '2025-09-08', `${ARCH}/1836833/000183683325000103/exhibit991q22026.htm`),
  '2025-12-10': src('8-K', '2025-12-10', `${ARCH}/1836833/000119312525314160/pl-ex99_1.htm`),
  '2026-03-19': src('8-K', '2026-03-19', `${ARCH}/1836833/000119312526115951/pl-ex99_1.htm`),
  '2026-06-04': src('8-K', '2026-06-04', `${ARCH}/1836833/000119312526257401/pl-ex99_1.htm`),
  '2026-09-03': src('8-K', '2026-09-03', `${ARCH}/1836833/000119312526381874/pl-ex99_1.htm`),
};

const PL = [
  // Hors série (précision 7) : ne porte aucune ligne, fournit les valeurs précédentes.
  { date: '2023-12-07', trimestre: 'T3 FY2024', ca: 55400, caAnPasse: 49700, cout: 29350, op: -47860, opAnPasse: -42630, carnet: null, clients: 976, guidanceT: [56000, 59000], horsSerie: true },
  // Carnet publié ce jour-là (242 392) mais sans valeur au 31 octobre 2023 : D2 non publié (§2).
  { date: '2024-03-28', trimestre: 'T4 FY2024', ca: 58900, caAnPasse: 53000, cout: 26400, op: -33900, opAnPasse: -42700, carnet: 242392, clients: 1018, guidanceT: [58000, 61000] },
  { date: '2024-06-06', trimestre: 'T1 FY2025', ca: 60400, caAnPasse: 52703, cout: 28757, op: -34571, opAnPasse: -44692, carnet: 219773, clients: 1031, guidanceT: [59000, 63000] },
  { date: '2024-09-05', trimestre: 'T2 FY2025', ca: 61100, caAnPasse: 53761, cout: 28782, op: -39577, opAnPasse: -43280, carnet: 213500, clients: 1012, guidanceT: [61000, 64000] },
  { date: '2024-12-09', trimestre: 'T3 FY2025', ca: 61300, caAnPasse: 55400, cout: 23700, op: -22600, opAnPasse: -47900, carnet: 232100, clients: 1015, guidanceT: [61000, 63000] },
  { date: '2025-03-20', trimestre: 'T4 FY2025', ca: 61600, caAnPasse: 58900, cout: 23300, op: -19400, opAnPasse: -33900, carnet: 498500, clients: null, guidance: g(2026, 260000, 280000) },
  { date: '2025-06-04', trimestre: 'T1 FY2026', ca: 66300, caAnPasse: 60400, cout: 29700, op: -22800, opAnPasse: -34600, carnet: 527000, clients: null, guidance: g(2026, 265000, 280000) },
  { date: '2025-09-08', trimestre: 'T2 FY2026', ca: 73400, caAnPasse: 61100, cout: 31100, op: -18000, opAnPasse: -39600, carnet: 736100, clients: null, guidance: g(2026, 281000, 289000) },
  { date: '2025-12-10', trimestre: 'T3 FY2026', ca: 81300, caAnPasse: 61300, cout: 34700, op: -18300, opAnPasse: -22600, carnet: 734500, clients: null, guidance: g(2026, 297000, 301000) },
  // « over $900 Million » : aucun montant exact → carnet non publié, hésitation consignée.
  { date: '2026-03-19', trimestre: 'T4 FY2026', ca: 86800, caAnPasse: 61600, cout: 39800, op: -36000, opAnPasse: -19400, carnet: null, clients: null, guidance: g(2027, 415000, 440000), hesitation: true },
  { date: '2026-06-04', trimestre: 'T1 FY2027', ca: 94200, caAnPasse: 66300, cout: 43700, op: -34900, opAnPasse: -22800, carnet: 906100, clients: null, guidance: g(2027, 425000, 441000) },
  { date: '2026-09-03', trimestre: 'T2 FY2027', ca: 116100, caAnPasse: 73386, cout: 50420, op: -13509, opAnPasse: -17960, carnet: 814900, clients: null, guidance: g(2027, 430000, 441000) },
];

/**
 * Série « pré-revenus » : D1 par unités livrées, D2 par barreau.
 *
 * D3 suit la hiérarchie de §5 : la prévision chiffrée d'abord, le jalon daté seulement « pour un
 * pré-revenus SANS prévision chiffrée ». Une société qui se met à chiffrer en cours de série
 * change donc de source de D3 ce jour-là — c'est le cas d'AST SpaceMobile.
 */
function seriePreRevenus(lignes, sources) {
  const out = [];
  let unitesPrecedent = null, barreauPrecedent = null, guidancePrecedente = null;
  for (const l of lignes) {
    const statut = (l.guidance != null || l.guidanceT != null)
      ? statutPrevision(l, guidancePrecedente)
      : l.statut;
    if (!l.horsSerie) {
      out.push(publication({
        date: l.date, trimestre: l.trimestre, source: sources[l.date],
        d1: sensUnites(l.unites, unitesPrecedent),
        d2: sensBarreau(l.barreau, barreauPrecedent),
        d4: sensMargeOperationnelle(l.op, l.ca, l.opAnPasse, l.caAnPasse),
        statut, margeBrute: etatMargeBrute(l.ca, l.cout),
        drapeaux: l.hesitation ? [{ code: 'hesitation', source: sources[l.date] }] : [],
      }));
    }
    unitesPrecedent = l.unites;
    barreauPrecedent = l.barreau;
    if (l.guidance != null) guidancePrecedente = l.guidance;
  }
  return out;
}

/** Série d'un industriel ou d'une plateforme. indicateurDemande : §2, fixé à l'entrée. */
function serie(lignes, sources, { caThese = false, indicateurDemande = 'carnet', demiArrondiCarnet = 0 } = {}) {
  const out = [];
  let croissancePrecedente = null, carnetPrecedent = null, guidancePrecedente = null, clientsPrecedent = null;
  for (const l of lignes) {
    // §4, D1 : « si la société publie une croissance organique, c'est elle qu'on prend ». Décision
    // par ligne : là où le communiqué n'en imprime pas, la croissance publiée reprend sa place.
    const c = l.croissanceOrganique !== undefined
      ? l.croissanceOrganique
      : croissance(caThese ? l.caThese : l.ca, caThese ? l.caTheseAnPasse : l.caAnPasse);
    if (!l.horsSerie) {
      out.push(publication({
        date: l.date, trimestre: l.trimestre, source: sources[l.date],
        d1: sensEcart(c, croissancePrecedente),
        d2: sensDemandeEngagee(indicateurDemande, {
          // Précision 4 : un dépôt postérieur au communiqué donne « non publié » POUR CETTE
          // LIGNE, mais « sert […] de valeur précédente à la ligne suivante ». D'où `carnetTardif`
          // — la valeur ne compte pas ici, et se propage quand même.
          commandes: l.commandes,
          carnet: l.carnetTardif ? null : l.carnet, carnetPrecedent, demiArrondiCarnet, ca: l.ca,
          croissanceClients: l.croissanceClients, croissanceClientsPrecedente: clientsPrecedent,
        }),
        d4: sensMargeOperationnelle(l.op, l.ca, l.opAnPasse, l.caAnPasse),
        // `statut` écrit à la main l'emporte : §5 classe des situations qu'aucun calcul de
        // milieu de fourchette ne rend, comme le RETRAIT d'une prévision annoncée (§3, exemple
        // ChargePoint). Chaque emploi doit porter son motif en commentaire, à côté de la ligne.
        statut: l.statut ?? statutPrevision(l, guidancePrecedente),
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

// ── Les sociétés lues à ce jour ──────────────────────────────────────────────
// L'univers en compte dix-huit (docs/tracker-univers-spatial.md). Celles qui ne figurent pas
// encore ici restent à lire : leur absence est un état d'avancement, pas une exclusion.

const LUES = [
  {
    id: 'virgin-galactic', nom: 'Virgin Galactic', archetype: 'pre-revenus',
    recit: 'Spatial — vols suborbitaux habités, vaisseaux Delta',
    ca_these: { valeur: 'Unités livrées — vols spatiaux commerciaux effectués', source: SPCE_SRC['2026-11-12'] },
    indicateur_demande: { type: 'barreau-reservations', valeur: 'Barreau d’engagement et réservations de futurs astronautes', source: SPCE_SRC['2026-11-12'] },
    publications: seriePreRevenus(SPCE, SPCE_SRC),
    evenements_commerciaux: [],
  },
  {
    id: 'planet-labs', nom: 'Planet Labs', archetype: 'plateforme',
    recit: 'Spatial — imagerie quotidienne de la Terre vendue par abonnement',
    ca_these: { valeur: 'Chiffre d’affaires total — Planet ne publie qu’un seul segment', source: PL_SRC['2026-09-03'] },
    indicateur_demande: { type: 'carnet', valeur: 'Carnet de commandes (« backlog »)', source: PL_SRC['2026-09-03'] },
    publications: serie(PL, PL_SRC, { indicateurDemande: 'carnet' }),
    evenements_commerciaux: [],
  },
  {
    id: 'ast-spacemobile', nom: 'AST SpaceMobile', archetype: 'pre-revenus',
    recit: 'Spatial — réseau cellulaire à large bande depuis l’orbite, directement vers le téléphone',
    ca_these: { valeur: 'Unités livrées — satellites mis en orbite dans le trimestre', source: ASTS_SRC['2026-08-10'] },
    indicateur_demande: { type: 'barreau', valeur: 'Barreau d’engagement (§8), plafonné à 2 faute de 8-K rubrique 1.01 côté client', source: ASTS_SRC['2026-11-09'] },
    publications: seriePreRevenus(ASTS, ASTS_SRC),
    // §8 : « le classement d'un événement est fait à la main, avec sa source ».
    evenements_commerciaux: [
      {
        date: '2024-04-01', barreau: 2,
        intitule: 'Accords commerciaux annoncés avec AT&T, Google et Vodafone, sans dépôt de 8-K rubrique 1.01 — plafond par défaut de §8',
        source: ASTS_SRC['2024-04-01'],
      },
      {
        date: '2025-03-03', barreau: 3,
        intitule: '42,0 millions de paiements reçus d’avance au 31 décembre 2024 pour le service SpaceMobile et la revente de passerelles (aucun au 31 décembre 2023), accords définitifs AT&T et Verizon suspendus à l’autorisation réglementaire — « prépaiement » et « signé mais suspendu à […] une licence », les deux termes du barreau 3',
        source: src('10-K', '2025-03-03', `${ARCH}/1780312/000095017025030909/asts-20241231.htm`),
      },
      {
        date: '2026-05-11', barreau: 4,
        intitule: 'La FCC autorise le service commercial SpaceMobile aux États-Unis (Supplemental Coverage from Space) : l’obligation d’achat d’AT&T n’est plus suspendue à une licence — barreau 4, contrat ferme',
        source: ASTS_SRC['2026-05-11'],
      },
    ],
  },
  {
    id: 'globalstar', nom: 'Globalstar', archetype: 'plateforme',
    recit: 'Spatial — capacité satellitaire en gros et objets connectés',
    ca_these: { valeur: 'Chiffre d’affaires de service, hors ventes de terminaux', source: GSAT_SRC['2026-11-05'] },
    indicateur_demande: { type: 'clients', valeur: 'Abonnés moyens du trimestre, total des trois catégories de détail', source: GSAT_SRC['2026-11-05'] },
    publications: serie(GSAT, GSAT_SRC, { caThese: true, indicateurDemande: 'clients' }),
    evenements_commerciaux: [],
  },
  {
    id: 'echostar', nom: 'EchoStar', archetype: 'plateforme',
    recit: 'Spatial — satellites de télévision et de haut débit, spectre sans fil',
    ca_these: { valeur: 'Chiffre d’affaires total — le segment satellite ne survit pas à la série', source: SATS_SRC['2026-11-03'] },
    indicateur_demande: { type: 'clients', valeur: 'Abonnés de fin de période, total des catégories publiées', source: SATS_SRC['2026-11-03'] },
    publications: serie(SATS, SATS_SRC, { indicateurDemande: 'clients' }),
    evenements_commerciaux: [],
  },
  {
    id: 'trimble', nom: 'Trimble', archetype: 'plateforme',
    recit: 'Spatial — positionnement par satellite et logiciels de terrain',
    ca_these: { valeur: 'Chiffre d’affaires total — aucun segment ne couvre le positionnement', source: TRMB_SRC['2026-11-04'] },
    indicateur_demande: { type: 'carnet', valeur: 'Carnet GAAP (obligations de prestation restantes), publié arrondi au cent millions', source: TRMB_SRC['2026-11-04'] },
    // Carnet imprimé au dixième de milliard : demi-arrondi de 50 millions.
    publications: serie(TRMB, TRMB_SRC, { indicateurDemande: 'carnet', demiArrondiCarnet: 50 }),
    evenements_commerciaux: [],
  },
  {
    id: 'sirius-xm', nom: 'Sirius XM', archetype: 'plateforme',
    recit: 'Spatial — radio par satellite et audio numérique',
    ca_these: { valeur: 'Chiffre d’affaires total — le segment satellitaire n’est imprimé qu’à partir de 2026', source: SIRI_SRC['2026-10-29'] },
    indicateur_demande: { type: 'clients', valeur: 'Abonnés auto-payants SiriusXM, fin de période', source: SIRI_SRC['2026-10-29'] },
    publications: serie(SIRI, SIRI_SRC, { indicateurDemande: 'clients' }),
    evenements_commerciaux: [],
  },
  {
    id: 'garmin', nom: 'Garmin', archetype: 'industriel',
    recit: 'Spatial — appareils de positionnement par satellite',
    ca_these: { valeur: 'Chiffre d’affaires total — le positionnement traverse les cinq segments', source: GRMN_SRC['2026-10-28'] },
    indicateur_demande: { type: 'non-publie', valeur: 'Ni commandes, ni carnet, ni nombre de clients publiés', source: GRMN_SRC['2026-10-28'] },
    publications: serie(GRMN, GRMN_SRC, { indicateurDemande: 'non-publie' }),
    evenements_commerciaux: [],
  },  {
    id: 'viasat', nom: 'Viasat', archetype: 'plateforme',
    recit: 'Spatial — communications par satellite, civiles et de défense',
    ca_these: { valeur: 'Chiffre d’affaires total', source: VSAT_SRC['2026-11-05'] },
    indicateur_demande: { type: 'commandes', valeur: 'Commandes du trimestre (« awards »)', source: VSAT_SRC['2026-11-05'] },
    publications: serie(VSAT, VSAT_SRC, { indicateurDemande: 'commandes' }),
    evenements_commerciaux: [],
  },  {
    id: 'iridium', nom: 'Iridium', archetype: 'plateforme',
    recit: 'Spatial — téléphonie et données par satellite en orbite basse',
    ca_these: { valeur: 'Chiffre d’affaires de service, hors terminaux et ingénierie', source: IRDM_SRC['2026-10-20'] },
    indicateur_demande: { type: 'clients', valeur: 'Abonnés facturables, fin de période', source: IRDM_SRC['2026-10-20'] },
    publications: serie(IRDM, IRDM_SRC, { caThese: true, indicateurDemande: 'clients' }),
    evenements_commerciaux: [],
  },  {
    id: 'rtx', nom: 'RTX', archetype: 'industriel',
    recit: 'Spatial — aéronautique et défense, composants et systèmes spatiaux',
    ca_these: { valeur: 'Chiffre d’affaires total — aucun des trois segments n’est spatial', source: RTX_SRC['2026-10-20'] },
    indicateur_demande: { type: 'carnet', valeur: 'Carnet de commandes, imprimé au milliard', source: RTX_SRC['2026-10-20'] },
    publications: serie(RTX, RTX_SRC, { indicateurDemande: 'carnet', demiArrondiCarnet: 500 }),
    evenements_commerciaux: [],
  },
  {
    id: 'comcast', nom: 'Comcast', archetype: 'plateforme',
    recit: 'Spatial — accès à internet, télévision et médias ; diffusion par satellite via Sky',
    ca_these: { valeur: 'Chiffre d’affaires total — aucun segment n’est spatial', source: CMCSA_SRC['2026-10-22'] },
    indicateur_demande: { type: 'clients', valeur: 'Relations clients Connectivity & Platforms, particuliers et entreprises, fin de période', source: CMCSA_SRC['2024-04-25'] },
    publications: serie(CMCSA, CMCSA_SRC, { indicateurDemande: 'clients' }),
    evenements_commerciaux: [],
  },
  {
    id: 'l3harris', nom: 'L3Harris', archetype: 'industriel',
    recit: 'Spatial — électronique de défense, charges utiles et propulsion spatiales',
    ca_these: { valeur: 'Chiffre d’affaires total, lu en croissance organique — aucun segment entièrement spatial', source: LHX_SRC['2026-10-29'] },
    indicateur_demande: { type: 'commandes', valeur: 'Commandes du trimestre (« orders »), imprimées au dixième de milliard', source: LHX_SRC['2024-04-25'] },
    publications: serie(LHX, LHX_SRC, { indicateurDemande: 'commandes' }),
    evenements_commerciaux: [],
  },
  {
    id: 'honeywell', nom: 'Honeywell', archetype: 'industriel',
    recit: 'Spatial — équipements aéronautiques et spatiaux, automatisation industrielle',
    ca_these: { valeur: 'Chiffre d’affaires total, lu en croissance organique — aucun segment entièrement spatial', source: HON_SRC['2026-10-22'] },
    indicateur_demande: { type: 'carnet', valeur: 'Carnet de commandes (communiqué, ou obligations restantes du 10-Q du jour)', source: HON_SRC['2024-02-01'] },
    publications: serie(HON, HON_SRC, { indicateurDemande: 'carnet', demiArrondiCarnet: 50 }),
    evenements_commerciaux: [],
  },
  {
    id: 'lockheed-martin', nom: 'Lockheed Martin', archetype: 'industriel',
    recit: 'Spatial — satellites, lanceurs et missiles stratégiques',
    ca_these: { valeur: 'Ventes du segment « Space »', source: LMT_SRC['2026-10-22'] },
    indicateur_demande: { type: 'carnet', valeur: 'Carnet de commandes total', source: LMT_SRC['2024-04-23'] },
    publications: serie(LMT, LMT_SRC, { caThese: true, indicateurDemande: 'carnet' }),
    evenements_commerciaux: [],
  },
  {
    id: 'northrop-grumman', nom: 'Northrop Grumman', archetype: 'industriel',
    recit: 'Spatial — satellites, lanceurs et propulsion',
    ca_these: { valeur: 'Ventes du segment « Space Systems »', source: NOC_SRC['2026-10-20'] },
    indicateur_demande: { type: 'carnet', valeur: 'Carnet de commandes total', source: NOC_SRC['2024-04-25'] },
    publications: serie(NOC, NOC_SRC, { caThese: true, indicateurDemande: 'carnet' }),
    evenements_commerciaux: [],
  },
  {
    id: 'boeing', nom: 'Boeing', archetype: 'industriel',
    recit: 'Spatial — avions civils, défense, satellites et lanceurs',
    ca_these: { valeur: 'Chiffre d’affaires total — « Defense, Space & Security » est un segment mixte', source: BA_SRC['2026-10-27'] },
    indicateur_demande: { type: 'carnet', valeur: 'Carnet de commandes total', source: BA_SRC['2024-04-24'] },
    publications: serie(BA, BA_SRC, { indicateurDemande: 'carnet' }),
    evenements_commerciaux: [],
  },
  {
    id: 'rocket-lab', nom: 'Rocket Lab', archetype: 'industriel',
    recit: 'Spatial — lanceurs et systèmes spatiaux',
    ca_these: { valeur: 'Chiffre d’affaires total (lancement et systèmes spatiaux)', source: RKLB_SRC['2026-11-09'] },
    indicateur_demande: { type: 'carnet', valeur: 'Carnet de commandes (obligations restantes du rapport déposé le jour du communiqué)', source: RKLB_SRC['2024-05-06'] },
    publications: serie(RKLB, RKLB_SRC, { indicateurDemande: 'carnet' }),
    evenements_commerciaux: [],
  },
];

// ── Écriture ─────────────────────────────────────────────────────────────────

mkdirSync(new URL('data/rejeu-spatial/', RACINE), { recursive: true });

const index = {
  rejeu: 'univers spatial tiré par règle',
  protocole: 'docs/tracker-univers-spatial.md',
  methode_version: '1.3',
  univers_total: 18,
  lues: LUES.length,
  publie: false, // règle d'hygiène : rien de ce jeu n'entre dans le tracker avant la fin du rejeu
  societes: LUES.map((e) => ({
    id: e.id, nom: e.nom, archetype: e.archetype, recit: e.recit,
    ca_these: e.ca_these, indicateur_demande: e.indicateur_demande,
    publications: e.publications.length, fichier: `data/rejeu-spatial/${e.id}.json`,
  })),
};
writeFileSync(new URL('data/rejeu-spatial/index.json', RACINE), JSON.stringify(index, null, 2) + '\n');

for (const e of LUES) {
  writeFileSync(new URL(`data/rejeu-spatial/${e.id}.json`, RACINE),
    JSON.stringify({ entreprise: e.id, methode_version: '1.3', publications: e.publications, evenements_commerciaux: e.evenements_commerciaux }, null, 2) + '\n');
}

const total = LUES.reduce((n, e) => n + e.publications.length, 0);
console.log(`rejeu spatial : ${LUES.length}/18 sociétés lues, ${total} publications`);
for (const e of LUES) console.log(`  ${e.id.padEnd(18)} ${String(e.publications.length).padStart(2)} publication(s)`);
