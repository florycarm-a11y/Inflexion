// Mentions écrites à côté d'une alerte, remarques de ligne et journal des corrections.
// Ces trois choses ne changent ni un solde ni une alerte : elles disent au lecteur ce qu'une
// date vaut. Aucune dépendance : charge tracker-modele.js dans node:vm.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';

const RACINE = new URL('../', import.meta.url);
const lire = (chemin) => readFileSync(new URL(chemin, RACINE), 'utf8');
const json = (chemin) => JSON.parse(lire(chemin));
const M = vm.createContext({});
vm.runInContext(lire('tracker-modele.js'), M);

// Une série réduite à ce que la mention lit : le solde et les alertes de chaque ligne.
const serie = (...lignes) => lignes.map(([solde, ...alertes]) => ({ solde, alertes }));

test('au plus tard : première ligne à solde positif, puis première Bascule', () => {
  assert.equal(M.basculeAuPlusTard(serie([1], [2, 'bascule'])), 1);
  assert.equal(M.basculeAuPlusTard(serie([2], [1], [3, 'bascule'])), 2);
});

test('au plus tard : sans objet si la première ligne n’a pas un solde positif', () => {
  assert.equal(M.basculeAuPlusTard(serie([0], [2, 'bascule'])), -1);
  assert.equal(M.basculeAuPlusTard(serie([-1], [2, 'bascule'])), -1);
  assert.equal(M.basculeAuPlusTard([]), -1);
});

test('au plus tard : sans objet si un régime ouvert avant la fiche se serait fermé entre-temps', () => {
  // Deux soldes de suite ≤ 0 ferment un régime de bascule (§6) : la Bascule qui suit est certaine.
  assert.equal(M.basculeAuPlusTard(serie([1], [0], [0], [2, 'bascule'])), -1);
  // Une Rechute remplace le régime : même conclusion.
  assert.equal(M.basculeAuPlusTard(serie([1], [-2, 'rechute'], [2, 'bascule'])), -1);
  // Un seul solde ≤ 0 ne ferme rien.
  assert.equal(M.basculeAuPlusTard(serie([1], [0], [1], [2, 'bascule'])), 3);
});

test('mentions : « au plus tard » sur la seule première Bascule, « rétrospectivement » sur la ligne relue', () => {
  const s = serie([1], [2, 'bascule']);
  assert.deepEqual([...M.mentionsAlerte({ date: '2025-03-12' }, s, 1, 'bascule')],
    ['au plus tard le 12 mars 2025 : régime peut-être ouvert avant le début de la fiche']);
  assert.deepEqual([...M.mentionsAlerte({ date: '2025-03-12', lecture_retrospective: '2026-12-01' }, s, 1, 'bascule')], [
    'au plus tard le 12 mars 2025 : régime peut-être ouvert avant le début de la fiche',
    'date établie rétrospectivement le 1er décembre 2026',
  ]);
  assert.deepEqual([...M.mentionsAlerte({ date: '2025-03-12' }, s, 1, 'signal-faible')], []);
});

test('après coup : toute alerte datée d’avant l’entrée de la société le dit, et seulement celles-là', () => {
  const s = serie([0], [2, 'bascule']);
  const e = { entree_tracker: '2026-11-21' };
  assert.deepEqual([...M.mentionsAlerte({ date: '2025-03-12' }, s, 1, 'bascule', e)],
    ['établie après coup : société entrée au tracker le 21 novembre 2026']);
  // Le jour de l'entrée et après : alerte émise en direct, aucune mention.
  assert.deepEqual([...M.mentionsAlerte({ date: '2026-11-21' }, s, 1, 'bascule', e)], []);
  assert.deepEqual([...M.mentionsAlerte({ date: '2026-12-03' }, s, 1, 'bascule', e)], []);
  // Une alerte relue garde en plus sa mention de relecture.
  assert.deepEqual([...M.mentionsAlerte({ date: '2025-03-12', lecture_retrospective: '2026-12-01' }, s, 1, 'bascule', e)], [
    'établie après coup : société entrée au tracker le 21 novembre 2026',
    'date établie rétrospectivement le 1er décembre 2026',
  ]);
});

test('schéma : lecture_retrospective et remarques sont facultatifs, mais contrôlés', () => {
  const fiche = json('data/tracker/sentinelone.json');
  assert.ok(M.validerFichierSociete(fiche, 'sentinelone').valide);
  const mauvaisJour = structuredClone(fiche);
  mauvaisJour.publications[0].lecture_retrospective = 'décembre 2026';
  assert.ok(!M.validerFichierSociete(mauvaisJour, 'sentinelone').valide);
  const sansSource = structuredClone(fiche);
  sansSource.publications[0].remarques = [{ texte: 'Une remarque sans source ne s’affiche pas.' }];
  assert.ok(!M.validerFichierSociete(sansSource, 'sentinelone').valide);
});

// ── Les fiches relues le 1er décembre 2026 ────────────────────────────────────

const catalogue = json('data/tracker/entreprises.json').entreprises;
const journal = json('data/tracker/_corrections.json').corrections;
const alertesDe = (id) => {
  const e = catalogue.find((x) => x.id === id);
  const f = json(e.fichier);
  const pubs = f.publications.slice().sort((a, b) => (a.date < b.date ? -1 : 1));
  const s = JSON.parse(JSON.stringify(M.moteurDepuisFichier(e, f)));
  return { pubs, s, alertes: s.flatMap((r, i) => r.alertes.map((code) => `${code} ${pubs[i].date}`)) };
};

test('précision 20 : toute fiche publique qui a des publications en compte au moins huit', () => {
  for (const e of catalogue) {
    const n = json(e.fichier).publications.length;
    assert.ok(n === 0 || n >= 8, `${e.id} : ${n} publications`);
  }
});

test('les alertes des cinq fiches relues sont celles du journal des corrections', () => {
  assert.deepEqual(alertesDe('rocket-lab').alertes, ['bascule 2024-05-06']);
  assert.deepEqual(alertesDe('ionq').alertes, ['rechute 2025-05-07', 'bascule 2025-08-06']);
  assert.deepEqual(alertesDe('vertiv').alertes, ['bascule 2025-07-30']);
  assert.deepEqual(alertesDe('sentinelone').alertes,
    ['bascule 2025-03-12', 'rechute 2025-05-28', 'signal-faible 2025-08-28', 'bascule 2025-12-04']);
  assert.deepEqual(alertesDe('oklo').alertes, []);
});

test('toute alerte datée par la relecture porte la mention rétrospective ; les autres non', () => {
  const RELUES = {
    'rocket-lab': ['2024-05-06'], ionq: ['2025-05-07', '2025-08-06'], vertiv: ['2025-07-30'],
    sentinelone: ['2025-03-12', '2025-05-28', '2025-08-28'],
  };
  for (const [id, dates] of Object.entries(RELUES)) {
    const { pubs, s } = alertesDe(id);
    pubs.forEach((p, i) => {
      if (!s[i].alertes.length) return;
      assert.equal(p.lecture_retrospective === '2026-12-01', dates.includes(p.date), `${id} ${p.date}`);
    });
  }
  // La Bascule de SentinelOne du 4 décembre 2025 était déjà publiée : elle ne change pas de statut.
  const s1 = alertesDe('sentinelone');
  assert.equal(s1.pubs.find((p) => p.date === '2025-12-04').lecture_retrospective, undefined);
});

test('« au plus tard » : Rocket Lab, Vertiv et SentinelOne ; ni IonQ ni Centrus', () => {
  const rang = (id) => { const { pubs, s } = alertesDe(id); const i = M.basculeAuPlusTard(s); return i === -1 ? null : pubs[i].date; };
  assert.equal(rang('rocket-lab'), '2024-05-06');
  assert.equal(rang('vertiv'), '2025-07-30');
  assert.equal(rang('sentinelone'), '2025-03-12');
  assert.equal(rang('ionq'), null);
  assert.equal(rang('centrus-energy'), null);
});

test('SentinelOne : la Bascule du 12 mars 2025 affiche les deux taux et la marge au seuil', () => {
  const p = json('data/tracker/sentinelone.json').publications.find((x) => x.date === '2025-03-12');
  const texte = p.remarques.map((r) => r.texte).join(' ');
  // Les deux taux sortent du calcul, sur les montants déposés : 225,521 / 174,175 et 210,648 / 164,165.
  const t4 = (225.521 - 174.175) / 174.175 * 100, t3 = (210.648 - 164.165) / 164.165 * 100;
  const fr = (n) => n.toFixed(2).replace('.', ',');
  for (const attendu of [fr(t4), fr(t3), fr(t4 - t3), fr(t4 - t3 - 1)]) assert.ok(texte.includes(attendu), `${attendu} absent de : ${texte}`);
  assert.ok(p.remarques.every((r) => r.source && r.source.url));
});

test('journal des corrections : une entrée par fiche relue, avec avant, après et motif', () => {
  assert.deepEqual(journal.map((c) => c.entreprise).sort(), ['ionq', 'oklo', 'rocket-lab', 'sentinelone', 'vertiv']);
  for (const c of journal) {
    assert.match(c.date, /^\d{4}-\d{2}-\d{2}$/);
    for (const champ of ['avant', 'apres', 'motif']) assert.ok(typeof c[champ] === 'string' && c[champ].length > 20, `${c.entreprise}.${champ}`);
  }
  // L'autre lecture d'IonQ (les commandes, Bascule au 5 novembre 2025) est écrite, pas tue.
  const ionq = journal.find((c) => c.entreprise === 'ionq');
  assert.ok(ionq.autre_lecture.includes('5 novembre 2025') && ionq.autre_lecture.includes('commandes'));
});

test('aucune alerte publique n’est présentée comme émise en direct si elle date d’avant l’entrée', () => {
  let total = 0;
  for (const e of catalogue) {
    assert.match(e.entree_tracker, /^\d{4}-\d{2}-\d{2}$/, `${e.id} : date d'entrée absente du catalogue`);
    const { pubs, s } = alertesDe(e.id);
    s.forEach((r, i) => r.alertes.forEach((code) => {
      total++;
      const apresCoup = [...M.mentionsAlerte(pubs[i], s, i, code, e)].some((m) => m.startsWith('établie après coup'));
      assert.equal(apresCoup, pubs[i].date < e.entree_tracker, `${e.id} ${pubs[i].date}`);
    }));
  }
  assert.equal(total, 11, 'onze alertes au catalogue');
  // La page d'accueil et la page de méthode disent depuis quand le tracker est en ligne.
  for (const page of ['index.html', 'methode.html']) {
    const texte = lire(page);
    assert.ok(texte.includes('en ligne depuis le 21 novembre 2026') && texte.includes('émises en direct'), `${page} : phrase absente`);
  }
  assert.ok(lire('methode.html').includes('Méthode v1.4, figée le 1er décembre 2026.'), 'meta description : version et date accordées');
});
