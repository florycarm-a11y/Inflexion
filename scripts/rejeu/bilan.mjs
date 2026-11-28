/**
 * bilan.mjs — Mesure du rejeu de l'univers spatial (docs/tracker-univers-spatial.md).
 *
 * Usage : node scripts/rejeu/bilan.mjs            affiche le bilan
 *         node scripts/rejeu/bilan.mjs --ecrire   écrit aussi data/rejeu-spatial/bilan.json
 *
 * Règle fixée au protocole AVANT toute lecture : une alerte est un « succès » si le rendement
 * total sur 12 mois à compter de sa date de publication dépasse celui du S&P 500 ET celui du
 * témoin sectoriel (le fonds UFO, la société jugée en étant exclue). Une alerte dont la fenêtre
 * n'est pas close, ou dont les cours manquent, est « non mesurable » et comptée comme telle.
 *
 * Même méthode de mesure que le backtest d'origine : clôtures quotidiennes ajustées de Yahoo
 * Finance, cours du jour de l'alerte (ou de la séance suivante), cours douze mois plus tard.
 * Seuls les RENDEMENTS calculés sont écrits, jamais les séries de cours.
 *
 * Deux conventions que le protocole ne fixait pas, écrites ici pour être discutées :
 *  · TÉMOIN HORS SOCIÉTÉ : r = (r_UFO − w × r_société) / (1 − w), w étant le poids de la société
 *    au 31 janvier 2024. Approximation : le poids réel varie dans le temps.
 *  · SOCIÉTÉ « À SUCCÈS » (pour le rappel) : rendement total du 1er février 2024 à la dernière
 *    séance connue, supérieur à celui du S&P 500 et à celui du témoin sur la même période.
 */
import vm from 'node:vm';
import fs from 'node:fs';
import https from 'node:https';

const ECRIRE = process.argv.includes('--ecrire');
const OUVERTURE = '2024-02-01';

// Ticker ACTUEL et poids au 31 janvier 2024 (docs/tracker-univers-spatial.md).
// Un ticker se CONTRÔLE : EchoStar cote sous « ECHO » ; « SATS », son ancien symbole, désigne
// depuis le 20 octobre 2026 une autre société. Le nom rendu par la source est affiché plus bas.
const UNIVERS = {
  echostar: ['ECHO', 8.391], trimble: ['TRMB', 5.280], globalstar: ['GSAT', 5.249], 'sirius-xm': ['SIRI', 5.245],
  'rocket-lab': ['RKLB', 5.008], garmin: ['GRMN', 4.662], viasat: ['VSAT', 4.611], iridium: ['IRDM', 4.426],
  'virgin-galactic': ['SPCE', 3.874], rtx: ['RTX', 2.713], comcast: ['CMCSA', 2.678], 'planet-labs': ['PL', 2.642],
  l3harris: ['LHX', 2.571], honeywell: ['HON', 2.381], 'lockheed-martin': ['LMT', 2.332],
  'northrop-grumman': ['NOC', 2.271], boeing: ['BA', 2.158], 'ast-spacemobile': ['ASTS', 1.605],
};

const get = (url) => new Promise((res, rej) => {
  https.get(url, { headers: { 'User-Agent': 'Mozilla/5.0' } }, (r) => {
    let s = ''; r.on('data', (d) => { s += d; }); r.on('end', () => { try { res(JSON.parse(s)); } catch { res(null); } });
  }).on('error', rej);
});
const pause = (ms) => new Promise((r) => setTimeout(r, ms));

const NOMS = {};
/** Série [date ISO, clôture ajustée], triée ; [] si la source ne rend rien. */
async function cours(ticker) {
  const debut = Math.floor(Date.parse('2024-01-25') / 1000), fin = Math.floor(Date.now() / 1000);
  const j = await get(`https://query1.finance.yahoo.com/v8/finance/chart/${encodeURIComponent(ticker)}?period1=${debut}&period2=${fin}&interval=1d&events=div%2Csplits`);
  const r = j && j.chart && j.chart.result && j.chart.result[0];
  if (!r || !r.timestamp) return [];
  NOMS[ticker] = r.meta.longName || r.meta.shortName || '?';
  const adj = r.indicators.adjclose[0].adjclose;
  return r.timestamp.map((t, i) => [new Date(t * 1000).toISOString().slice(0, 10), adj[i]]).filter(([, c]) => c != null);
}
/**
 * Première séance à la date donnée ou dans les sept jours qui suivent (week-end, jour férié).
 * Au-delà, la série ne couvre pas la date : null, et l'alerte est « non mesurable ». Sans cette
 * borne, une série qui commence tard rendrait sa première séance pour toute date antérieure.
 */
const TOLERANCE_JOURS = 7;
const seance = (serie, date) => {
  const s = serie.find(([d]) => d >= date);
  return s && (Date.parse(s[0]) - Date.parse(date)) / 86400000 <= TOLERANCE_JOURS ? s : null;
};
const unAnApres = (date) => `${Number(date.slice(0, 4)) + 1}${date.slice(4)}`;
/** Rendement en % entre deux dates, ou null si l'une des deux séances manque. */
function rendement(serie, de, a) {
  const p0 = seance(serie, de), p1 = seance(serie, a);
  const derniere = serie.length ? serie[serie.length - 1][0] : null;
  if (!p0 || !p1 || a > derniere) return null;
  return (p1[1] / p0[1] - 1) * 100;
}
const temoinHors = (rUfo, rSociete, poids) => (rUfo - (poids / 100) * rSociete) / (1 - poids / 100);

// ── Alertes : le moteur du tracker, déroulé sur chaque fiche ─────────────────
const ctx = { console }; vm.createContext(ctx);
vm.runInContext(fs.readFileSync('tracker-modele.js', 'utf8'), ctx);
const index = JSON.parse(fs.readFileSync('data/rejeu-spatial/index.json', 'utf8'));
const societes = index.societes.map((s) => ({ ent: s, fiche: JSON.parse(fs.readFileSync(s.fichier, 'utf8')) }));
// Rocket Lab : sa fiche est dans le tracker public (exception inscrite au protocole).
const catalogue = JSON.parse(fs.readFileSync('data/tracker/entreprises.json', 'utf8'));
societes.push({ ent: catalogue.entreprises.find((e) => e.id === 'rocket-lab'), fiche: JSON.parse(fs.readFileSync('data/tracker/rocket-lab.json', 'utf8')) });

const alertes = [];
for (const { ent, fiche } of societes) {
  const sortie = Array.from(ctx.moteurDepuisFichier(ent, fiche));
  fiche.publications.forEach((p, i) => {
    if (p.date < OUVERTURE) return; // Rocket Lab : seules comptent les publications de la fenêtre
    for (const a of sortie[i].alertes) alertes.push({ id: ent.id, nom: ent.nom, date: p.date, alerte: a });
  });
}

// ── Cours ────────────────────────────────────────────────────────────────────
const series = {};
for (const t of ['^SP500TR', 'UFO', ...Object.values(UNIVERS).map(([t]) => t)]) { series[t] = await cours(t); await pause(300); }
const derniere = series['^SP500TR'].at(-1)[0];

for (const a of alertes) {
  const [ticker, poids] = UNIVERS[a.id];
  const fin = unAnApres(a.date);
  const r = rendement(series[ticker], a.date, fin), sp = rendement(series['^SP500TR'], a.date, fin), ufo = rendement(series.UFO, a.date, fin);
  Object.assign(a, { ticker, fin });
  if (r === null || sp === null || ufo === null) { a.mesure = fin > derniere ? 'fenêtre non close' : 'cours manquants'; continue; }
  const temoin = temoinHors(ufo, r, poids);
  Object.assign(a, { rendement: r, sp500: sp, temoin, auDessus: r > sp && r > temoin, auDessous: r < sp && r < temoin });
}

// ── Sociétés : rendement sur toute la fenêtre ────────────────────────────────
const lignes = Object.entries(UNIVERS).map(([id, [ticker, poids]]) => {
  const fin = series[ticker].length ? series[ticker].at(-1)[0] : null;
  const r = fin ? rendement(series[ticker], OUVERTURE, fin) : null;
  const sp = fin ? rendement(series['^SP500TR'], OUVERTURE, fin) : null, ufo = fin ? rendement(series.UFO, OUVERTURE, fin) : null;
  const temoin = r === null || ufo === null ? null : temoinHors(ufo, r, poids);
  const les = alertes.filter((a) => a.id === id);
  return { id, ticker, fin, rendement: r, sp500: sp, temoin, succes: r === null ? null : r > sp && r > temoin,
    bascule: les.some((a) => a.alerte.startsWith('bascule')), rechute: les.some((a) => a.alerte === 'rechute'), alertes: les.length };
});

// ── Affichage ────────────────────────────────────────────────────────────────
const pc = (x) => (x === null || x === undefined ? '   n/d' : `${x >= 0 ? '+' : ''}${x.toFixed(1)} %`.padStart(9));
console.log(`Bilan du rejeu spatial — cours jusqu'au ${derniere} (Yahoo Finance, clôtures ajustées)\n`);
console.log('ALERTES\nsociété            alerte               date        société    S&P 500    témoin   verdict');
for (const a of alertes.sort((x, y) => x.date.localeCompare(y.date))) {
  const verdict = a.mesure ? `non mesurable (${a.mesure})`
    : a.alerte === 'rechute' ? (a.auDessous ? 'confirmée' : 'non confirmée')
      : (a.auDessus ? 'succès' : 'échec');
  console.log(a.nom.padEnd(18), a.alerte.padEnd(20), a.date, pc(a.rendement), pc(a.sp500), pc(a.temoin), ' ', verdict);
}
const compte = (type) => {
  const l = alertes.filter((a) => (type === 'bascule' ? a.alerte.startsWith('bascule') : a.alerte === type));
  const m = l.filter((a) => !a.mesure);
  const ok = m.filter((a) => (type === 'rechute' ? a.auDessous : a.auDessus)).length;
  return { total: l.length, mesurables: m.length, ok };
};
const B = compte('bascule'), R = compte('rechute'), S = compte('signal-faible');
console.log(`\nBascules (commerciales comprises) : ${B.total}, dont ${B.mesurables} mesurables — ${B.ok} suivies d'un succès`);
console.log(`Rechutes : ${R.total}, dont ${R.mesurables} mesurables — ${R.ok} suivies d'un rendement inférieur aux deux repères`);
console.log(`Signaux faibles : ${S.total}, dont ${S.mesurables} mesurables — ${S.ok} suivis d'un succès`);

console.log('\nCONTRÔLE DES TICKERS — nom rendu par la source, première séance de la série');
for (const [t, n] of Object.entries(NOMS)) console.log(' ', t.padEnd(9), series[t][0][0], n);
console.log(`\nSOCIÉTÉS — du ${OUVERTURE} à la dernière séance\nsociété            ticker  jusqu'au     société    S&P 500    témoin   succès  bascule  rechute`);
for (const l of lignes) console.log(l.id.padEnd(18), l.ticker.padEnd(7), l.fin || '    n/d   ', pc(l.rendement), pc(l.sp500), pc(l.temoin), ' ', l.succes === null ? 'n/d' : l.succes ? 'oui' : 'non', '   ', l.bascule ? 'oui' : 'non', '    ', l.rechute ? 'oui' : 'non');
const gagnantes = lignes.filter((l) => l.succes), perdantes = lignes.filter((l) => l.succes === false);
console.log(`\nSociétés à succès : ${gagnantes.length} — ${gagnantes.filter((l) => l.bascule).length} ont reçu une Bascule`);
console.log(`Sociétés sans succès : ${perdantes.length} — ${perdantes.filter((l) => l.bascule).length} ont reçu une Bascule, ${perdantes.filter((l) => l.rechute).length} une Rechute`);
console.log(`Sociétés sans aucune alerte : ${lignes.filter((l) => l.alertes === 0).map((l) => l.id).join(', ') || 'aucune'}`);

if (ECRIRE) {
  const arr = (x) => (x === null || x === undefined ? null : Math.round(x * 10) / 10);
  fs.writeFileSync('data/rejeu-spatial/bilan.json', JSON.stringify({
    protocole: 'docs/tracker-univers-spatial.md', publie: false,
    source_cours: 'Yahoo Finance, clôtures quotidiennes ajustées', cours_jusqu_au: derniere,
    alertes: alertes.map((a) => ({ id: a.id, alerte: a.alerte, date: a.date, fin_fenetre: a.fin, non_mesurable: a.mesure || null,
      rendement: arr(a.rendement), sp500: arr(a.sp500), temoin: arr(a.temoin) })),
    societes: lignes.map((l) => ({ id: l.id, ticker: l.ticker, jusqu_au: l.fin, rendement: arr(l.rendement), sp500: arr(l.sp500), temoin: arr(l.temoin), succes: l.succes })),
  }, null, 2) + '\n');
  console.log('\nÉcrit : data/rejeu-spatial/bilan.json');
}
