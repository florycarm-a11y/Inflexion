# briefing.html : migration vers l'identité v2 « chaude » (refonte de la PR #140 sur le main actuel)

Date : 2026-11-17. Statut : **réalisé** sur la branche `feat/briefing-identite-v2-main` (worktree `.claude/worktrees/briefing-v2`, coupée d'`origin/main` `9a6a7328`) ; résultats mesurés dans le plan `docs/superpowers/plans/2026-11-17-briefing-identite-v2.md`. Remplace la PR #140 (branche `feat/briefing-identite-v2`, 2026-11-09), jamais fusionnée et devenue en conflit.

## 1. Objet

`briefing.html` était la dernière page du site restée à l'identité v1 : Libre Baskerville et Inter, emerald `#006650` et bronze `#C8955A`, hero en dégradé vert animé, `styles.css` legacy, sous l'en-tête v2 partagé (PR #149). La PR #140 l'avait migrée le 2026-11-09, mais quatre chantiers ont réécrit la page depuis (Tailwind compilé #143, apparitions #146, en-tête partagé #149) : son diff ne s'applique plus. Ce chantier refait la migration sur la base actuelle, en reprenant ses choix.

Critère de fin : plus aucune couleur, police ou forme de l'ancienne identité ; couleurs de DONNÉE conservées (sévérité, sentiment, dynamique, probabilité) ; chaque texte à 4,5:1 au moins ; mêmes sections, mêmes données, même logique ; `npm test` au vert avec un test dédié ; captures et contrôle CDP de l'en-tête au vert ; PR ouverte après le « oui ».

## 2. Ce que le cadrage a établi

- **PR #140** (2 commits, `briefing.html` +174 −261, `CLAUDE.md`) : polices v2, jetons v2 et régime editorial, `styles.css` retiré, navigation et pied de page repris d'`analyses.html`, hero sur chrome espresso avec pastille « En direct », signal du jour en bloc chrome à filet rouge, cartes à rayon 0 et filets chauds, sommaire et étiquettes rouges, badges `attention`/`info` assombris pour le contraste, correctif d'interlignage du titre. Fusion à blanc avec `main` : **conflit** sur `briefing.html` (4 commits concurrents).
- **Main actuel** : en-tête importé de `assets/header-shell.js` (#149) ; `Reveal` à la place de `anim-fade-up` (#146) ; jetons locaux `--motion-*` et 8 jetons de chrome posés dans un `:root` faute de `design-tokens-v2.css` ; `assets/site.css` à la place du CDN Tailwind (#143) ; titre du hero dont les lignes se chevauchent (`sm:text-3xl`, dans un `@media` de `site.css`, impose 2,25 rem d'interlignage aux grandes tailles) ; code en ligne `bg-[#006650]/8 text-[#006650]` invisible dans le signal du jour (vert sur vert) et classe non compilée (`/8`).
- **`styles.css`** : la page n'en dépendait que pour `.skip-link`, déjà réécrit par ses styles en ligne.
- **Données réelles** (`data/daily-briefing.json`, 2026-11-15) : 3 signaux, 4 risques, ni thèmes, ni agenda, ni signal du jour. Un jeu de test complet (toutes sections, toutes sévérités et dynamiques) est intercepté au contrôle pour vérifier chaque section.
- **Contrastes** (WCAG, mesurés avant d'écrire) : plusieurs TEXTES-donnée sous 4,5:1, avant comme après : badge `urgent` 4,41 ; badges `attention` 3,07 et `info` 3,38 ; libellés de dynamique 2,56 à 3,30 ; sentiment `baissier` 4,28 sur l'espresso ; libellés de probabilité que la migration aurait dégradés (encadré passé du quasi-blanc au papier : `urgent` 4,62 → 4,05, `attention` 2,67).

## 3. Décisions

| Question | Décision | Pourquoi |
| --- | --- | --- |
| Base | Refaire sur `origin/main`, pas résoudre le conflit de la PR #140. | La moitié de son diff (navigation, `tailwind.config`, animations) n'a plus d'objet ; le reste se reporte par remplacements exacts à compte vérifié (CLAUDE.md §3). |
| Feuilles | `design-tokens-v2.css` lié comme sur les autres pages React, `<body data-design-regime="editorial">` ; `styles.css` retiré ; plus aucun jeton local. | Une seule source de jetons ; la page devient React v2 comme `analyses.html`. |
| Polices | Archivo 400/600/800, IBM Plex Sans 400–700, **IBM Plex Mono 400/500/600/700**. | La PR #140 ne chargeait que Plex Mono 400/500 : l'intitulé `.kicker` (600), les badges et les chiffres en gras auraient été en graisse simulée. |
| Hero | Chrome espresso, sans dégradé ni vague ; pastille « En direct » et kicker comme la pastille « À la une » et le kicker de la home ; textes en `--chrome-text-1/2` (prompt 3) plutôt que les hex de la PR #140 ; interlignage du titre fixé en style (correctif de la PR #140). | La home est la source de vérité visuelle ; les jetons `--chrome-text-*` n'existaient pas encore le 2026-11-09. |
| Corps | Papier `--surface-page`, cartes `--surface-raised` à rayon 0 et filets `--hairline-warm`, titres Archivo 800, markdown en jetons (filet rouge sous les `h2`, puces rouges), code en ligne sur `--badge-bg`, signal du jour en bloc chrome à filet rouge, sommaire et étiquettes en `--badge-bg`/`--editorial-accent`, agenda daté en rouge. | Choix de la PR #140, exprimés en jetons quand ils existent. |
| Pied de page | Celui d'`analyses.html`, **à l'identique** (test). | Référence React v2 ; retire deux liens sociaux morts (`href:'#'`) et un « Contact » mort. |
| DONNÉE | Marques graphiques (bandes, points, jauges, flèches, voiles) aux couleurs d'origine. **Textes-donnée** dans la même teinte, assombrie sur fond clair (urgent `#b91c1c`, attention `#b45309`, info `#2563eb`, haussière `#15803d`, neutre `#64748b`) ou éclaircie sur l'espresso (sentiment baissier `#f87171`), pour 4,5:1. Encadré de probabilité en blanc. | Extension de la règle de la PR #140 (qui n'assombrissait que deux badges) à tous les textes-donnée sous 4,5:1 ; sur le papier, `#b45309` n'atteindrait que 4,21:1, d'où l'encadré blanc (il était quasi blanc avant la migration). |
| Après revue adversariale | Libellés de dynamique en Plex Mono (`font-data`) comme les autres textes-donnée ; **survol des cartes retiré** (elles ne sont pas cliquables ; sur la home et `analyses`, ce retour est réservé aux cartes-liens) ; date du hero en métadonnée (`--chrome-text-2`, Plex Mono `text-xs`, comme la home) ; conteneur du hero en `lg:px-8` (il débordait de 8 px de la colonne du corps dès 1024 px). | Cinq relecteurs, trois contradicteurs par constat (majorité requise) : constats confirmés corrigés, hors suites ci-dessous. |
| Mouvement réduit | La page s'aligne sur les autres pages React : sans `styles.css`, plus de filet global (`*{transition-duration:.01ms!important}`) ; les transitions courtes de l'en-tête partagé jouent sous « réduire » comme sur la home ; les apparitions, la pastille et la jauge restent coupées ou figées ; l'indicateur de chargement tourne (indicateur d'état). | Écart assumé et identique à la home (prompt 4) ; un correctif irait dans `header-shell.css` et la home ensemble. |
| Tests | Nouveau `test/briefing-identite.test.mjs` (polices, identité interdite, DONNÉE, chrome, pied de page identique) ; `pages-header` et `pages-motion` perdent leurs exceptions `briefing` (lien `styles.css`, jetons locaux, hero dynamique). | Rendre la séparation sens/identité permanente. Après revue : la garde du régime vise la balise `<body>` réelle (un commentaire CSS contenant la balise la satisfaisait) ; un test exige que chaque jeton consommé par `header-shell.css`, `header-shell.js` et `briefing.html` soit déclaré dans le bloc editorial de `design-tokens-v2.css` (couverture perdue avec les jetons locaux). |
| `CLAUDE.md` | §3 : l'encadré « PAS ENCORE DANS `main` » (faux depuis le 2026-07-30) remplacé ; la page passe de « Hybride » à React (16 pages React). 13 269 octets. | Exactitude, sous le plafond de 13 500. |

## 4. Fichiers touchés

`briefing.html`, `assets/site.css` (reconstruit), `test/briefing-identite.test.mjs` (nouveau), `test/pages-header.test.mjs`, `test/pages-motion.test.mjs`, `CLAUDE.md`, cette spec et le plan. Rien d'autre : ni l'en-tête partagé, ni `analyses.html`, ni les jetons, ni les données.

## 5. Suites

- Fermer la PR #140, remplacée par celle-ci (décision de la personne).
- Le titre du briefing réel est en anglais (« Nvidia scandal intensifies… ») : génération du briefing, hors identité.
- `MEGA_NAV` et `useCallback` restent déclarés sans être employés dans le module (inoffensif).
- **Hiérarchie des titres** (relevée par la revue, préexistante) : les titres de section sont des `h3` sous le dernier `h2` du markdown de la synthèse, et les risques n'ont pas de titre (`strong`). Correctif sans changement visuel : sections en `h2`, cartes en `h3`, markdown décalé d'un niveau sous un `h2` « Synthèse ».
- **Parallaxe du hero sous « réduire les animations »** (préexistante, aussi dans les 7 articles qui copient ce bloc) : sortir de l'effet si `reduireMouvement()`.
- **Pieds de page d'`analyses` et du briefing** : identiques entre eux (test), mais en hex froids (`#9AA0A4`, `#E8E4D8`) et sans colonne « Légal », contrairement à la home (jetons `--chrome-text-*`). Les aligner ensemble sur la home.
