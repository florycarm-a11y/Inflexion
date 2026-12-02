// Garde-fous de la migration de briefing.html vers l'identité v2 « chaude » (docs/superpowers/specs/2026-11-17-briefing-identite-v2-design.md).
// Sépare le SENS (couleurs de donnée, conservées à l'identique) de l'IDENTITÉ (polices, jetons, chrome, formes) : CLAUDE.md §3.
// Aucune dépendance : lit les fichiers du dépôt.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const lire = (chemin) => readFileSync(new URL(`../${chemin}`, import.meta.url), 'utf8');
const html = lire('briefing.html');
const style = html.match(/<style>([\s\S]*?)<\/style>/)[1];
const script = html.match(/<script type="module">([\s\S]*?)<\/script>/)[1];

test('polices v2 : Archivo, IBM Plex Sans, IBM Plex Mono jusqu\'à 700 ; plus de Libre Baskerville, Inter ni JetBrains Mono', () => {
  // Plex Mono 600 et 700 : intitulés (.kicker), badges de sévérité et chiffres en gras ; sans eux, le navigateur simule la graisse.
  assert.ok(html.includes('family=Archivo:wght@400;600;800&family=IBM+Plex+Sans:wght@400;500;600;700&family=IBM+Plex+Mono:wght@400;500;600;700&display=swap'), 'lien Google Fonts v2 attendu');
  for (const p of ['Libre Baskerville', 'Libre+Baskerville', "'Inter'", 'family=Inter', 'Inter,sans-serif', 'JetBrains']) assert.ok(!html.includes(p), `${p} encore présent`);
  assert.ok(style.includes("body{font-family:'IBM Plex Sans','Helvetica Neue',sans-serif;background:var(--surface-page);color:var(--text-primary)"), 'corps en IBM Plex Sans sur papier');
  assert.ok(style.includes("h1,h2,h3,h4,.display-text{font-family:'Archivo',Arial,sans-serif;font-weight:800"), 'titres en Archivo 800');
  assert.ok(style.includes(".font-data{font-family:'IBM Plex Mono','SF Mono',monospace}"), 'données en IBM Plex Mono');
});

test('identité : aucune couleur ni forme de l\'ancienne identité (emerald, bronze, gris froids, rayons, hero en dégradé)', () => {
  const interdits = ['#006650', '#06402A', '#004D3D', '#007A60', '#C8955A', '#33B894', '#1A1F2E', '#5A6178', '#F7F8FA', '#E2E5EB', '#F0F2F5', '#F9FAFB', '#8890A0', '#A0A8B8', '#4A5066', '#3D4355', '#D1D5DE'];
  const bas = html.toLowerCase();
  for (const c of interdits) assert.ok(!bas.includes(c.toLowerCase()), `${c} (ancienne identité) encore présent`);
  assert.deepEqual(html.match(/\brounded-(?:sm|md|lg|xl|2xl|3xl)\b|\brounded\b(?!-)/g) || [], [], 'rayons : l\'identité v2 est à rayon 0');
  // Seul rayon admis dans la feuille : les points de sévérité (DONNÉE, ronds). La pastille « En direct » et l'indicateur de chargement sont ronds par leur balisage.
  assert.deepEqual(style.match(/border-radius:[^;}]+/g) || [], ['border-radius:50%'], 'seul .sev-dot garde un rayon');
  assert.ok(!/hero-dynamic|hero-wave|hero-gradient-shift|hero-orb-float/.test(html), 'hero en dégradé vert animé retiré');
  assert.ok(!html.includes('styles.css'), 'styles.css (feuille legacy) n\'est plus chargé');
});

test('DONNÉE : marques graphiques aux couleurs d\'origine, textes-donnée dans la même teinte à 4,5:1', () => {
  for (const regle of ['.sev-urgent{background:#dc2626}', '.sev-attention{background:#d97706}', '.sev-info{background:#3b82f6}',
    '.sev-dot-urgent{background:#dc2626}', '.sev-dot-attention{background:#d97706}', '.sev-dot-info{background:#3b82f6}',
    '.sev-badge-urgent{background:#fef2f2;color:#b91c1c;border:1px solid #fecaca}']) {
    assert.ok(style.includes(regle), `${regle} manque`);
  }
  // Textes des badges : même teinte, assombrie pour atteindre 4,5:1 sur leur fond teinté (fonds et bordures inchangés).
  assert.ok(style.includes('.sev-badge-attention{background:#fffbeb;color:#b45309;border:1px solid #fde68a}'), 'badge attention');
  assert.ok(style.includes('.sev-badge-info{background:#eff6ff;color:#2563eb;border:1px solid #bfdbfe}'), 'badge info');
  for (const code of [
    "var sentimentColor=sentimentLabel==='haussier'?'#10b981':sentimentLabel==='baissier'?'#ef4444':sentimentLabel==='mixte'?'#eab308':'#94a3b8'",
    "var sentimentBg=sentimentLabel==='haussier'?'rgba(16,185,129,.15)':sentimentLabel==='baissier'?'rgba(239,68,68,.15)':sentimentLabel==='mixte'?'rgba(234,179,8,.15)':'rgba(148,163,184,.15)'",
    "border:'1px solid '+sentimentColor+'33'",
    "var sevColor=sev==='urgent'?'#dc2626':sev==='attention'?'#d97706':'#3b82f6'",
    "background:'linear-gradient(90deg, '+sevColor+'88, '+sevColor+')'",
    "var color=isUp?'#16a34a':isDown?'#dc2626':isVolatile?'#d97706':'#94a3b8'",
    "var bgTint=isUp?'#f0fdf4':isDown?'#fef2f2':isVolatile?'#fffbeb':'#f8fafc'",
    "border:'1px solid '+color+'25'",
    // Variantes de TEXTE (mêmes teintes) : libellés de probabilité et de dynamique, sentiment baissier sur l'espresso, compteur d'urgents.
    "var sevTexte=sev==='urgent'?'#b91c1c':sev==='attention'?'#b45309':'#2563eb'",
    "style:{color:sevTexte}},probaLabel)",
    "var colorTexte=isUp?'#15803d':isDown?'#b91c1c':isVolatile?'#b45309':'#64748b'",
    "h('span',{className:'font-data text-[10px] font-bold uppercase tracking-wider',style:{color:colorTexte}},label)", // libellé de dynamique en Plex Mono, comme les autres textes-donnée
    "var sentimentTexte=sentimentLabel==='baissier'?'#f87171':sentimentColor",
    "color:sentimentTexte,background:sentimentBg",
    "h('span',{className:'text-xs text-[#b91c1c]'},'Urgents')",
  ]) assert.ok(script.includes(code), `couleur-donnée modifiée : ${code.slice(0, 70)}…`);
  // Les marques graphiques ne prennent jamais la variante de texte : la flèche des thèmes et la jauge gardent les couleurs d'origine.
  assert.ok(script.includes("stroke:color,strokeWidth:2"), 'flèche des thèmes : couleur d\'origine');
  assert.ok(!/style:\{color:sevColor\}|style:\{color:color\}/.test(script), 'un texte-donnée utilise encore la couleur d\'origine (contraste insuffisant)');
});

test('chrome v2 : hero et signal du jour sur l\'espresso, en .v2-chrome ; libellés et interlignage du titre', () => {
  assert.ok(/<\/head>\s*<body data-design-regime="editorial">/.test(html), 'régime editorial sur la balise <body> réelle');
  assert.ok(script.includes("h('div',{className:'hero-content relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8'"), 'hero aligné sur la colonne du corps (lg:px-8)');
  assert.ok(script.includes("dateStr?h('span',{className:'text-xs text-[var(--chrome-text-2)] first-letter:uppercase',style:{fontFamily:\"'IBM Plex Mono',monospace\"}},dateStr)"), 'date du hero en métadonnée, comme la home');
  assert.ok(!/briefing-card:hover/.test(style), 'pas de survol sur des cartes non cliquables');
  assert.ok(script.includes("h('section',{ref:heroRef,className:'v2-chrome relative pt-28 pb-14 md:pt-36 md:pb-20',style:{backgroundColor:'var(--chrome-ground)'}}"), 'hero sur le chrome espresso');
  assert.ok(script.includes("id:'signal-du-jour',className:'v2-chrome mb-10 relative overflow-hidden border-l-[3px] border-[var(--editorial-accent)]'"), 'signal du jour : chrome et filet rouge');
  assert.ok(script.includes("'En direct'") && !script.includes("'LIVE'"), 'pastille « En direct » (en français)');
  assert.ok(script.includes("className:'kicker',style:{color:'var(--editorial-accent-text)'}},'Briefing strat\\u00e9gique')"), 'kicker du hero comme celui de la home');
  // sm:text-3xl (site.css, dans un @media) imposait 2,25 rem d'interlignage aux grandes tailles : les lignes du titre se chevauchaient.
  assert.ok(script.includes('style:{lineHeight:1.08}'), 'interlignage du titre fixé en style');
  assert.ok(style.includes('.v2-chrome :focus-visible{outline-color:var(--editorial-accent-text)}'), 'focus lisible sur le chrome');
  // Code en ligne : lisible sur le papier comme sur le chrome (en vert sur vert, « signal faible » disparaissait du signal du jour).
  assert.ok(script.includes('<code class="font-data text-[0.85em] px-1 py-0.5 bg-[var(--badge-bg)] text-[var(--text-primary)]">$1</code>'), 'code en ligne sur fond de badge');
});

test('pied de page identique à celui d\'analyses.html (référence React v2)', () => {
  const pied = (t) => { const d = t.indexOf('\nfunction Footer(){'); return t.slice(d, t.indexOf('\n}\n', t.indexOf("role:'contentinfo'", d)) + 3); };
  const ref = pied(lire('analyses.html'));
  assert.ok(ref.includes("role:'contentinfo'") && ref.length > 1000, 'pied de page d\'analyses.html introuvable');
  assert.equal(pied(html), ref, 'le pied de page de briefing.html diverge de celui d\'analyses.html');
});
