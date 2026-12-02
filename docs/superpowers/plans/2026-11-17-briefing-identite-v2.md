# briefing.html : migration vers l'identité v2 — plan exécuté et résultats mesurés

> Spec : `docs/superpowers/specs/2026-11-17-briefing-identite-v2-design.md`. Branche `feat/briefing-identite-v2-main` (worktree `.claude/worktrees/briefing-v2`, coupée d'`origin/main` `9a6a7328`), serveur `127.0.0.1:4402`. Refait la PR #140 sur le main actuel.

**Méthode.** Remplacements de chaînes exactes à compte vérifié (le script s'arrête au premier écart ; aucun chercher-remplacer global), `node --check` du module extrait après chaque passe, `npm test`, puis sonde CDP (captures pleine page à 1440 et 390, relevé des couleurs calculées des éléments-donnée, débordement, console), contrôle CDP de l'en-tête partagé, contrastes WCAG calculés, revue adversariale.

## Tâches

- [x] **Cadrage** : diff de la PR #140 (2 commits) ; fusion à blanc en conflit (4 commits concurrents sur `briefing.html`) ; `styles.css` inutile à la page ; jeu de test complet (`fixture-briefing.json`, intercepté par `Fetch.fulfillRequest`) faute de thèmes, d'agenda et de signal du jour dans les données réelles.
- [x] **Base « avant »** (sonde, données réelles et jeu de test, 1440 et 390).
- [x] **Migration** de `briefing.html` : `<head>` (polices v2, jetons partagés, `styles.css` retiré), `<style>` (base v2, plus de jetons locaux ni de hero dynamique, cartes, sévérité, interconnexions, jauge, sommaire), `<body>` (régime editorial, lien d'évitement), hero, markdown, sommaire, chargement, barre « Pipeline IA », signal du jour, titres de section, cartes, agenda, étiquettes ; pied de page d'`analyses.html` copié à l'identique (fonction délimitée par appariement des accolades).
- [x] **Textes-donnée** à 4,5:1 (variantes de même teinte), encadré de probabilité en blanc.
- [x] **Tests** : `briefing-identite` (nouveau), exceptions `briefing` retirées de `pages-header` et `pages-motion`.
- [x] **`assets/site.css`** reconstruit (Tailwind 3.4.19 du worktree voisin, appelé par son chemin : pas d'installation).
- [x] **`CLAUDE.md`** §3 corrigé.
- [x] **Revue adversariale**, constats confirmés corrigés.

## Résultats mesurés (2026-11-17)

- **Remplacements** : 66 à compte vérifié sur `briefing.html` (+ ré-échappement de 2 chaînes accentuées du hero en `\u…`, comme le reste du module) ; 800 → 714 lignes. **Trouvé en route** : le repère de fin d'une première extraction du pied de page (ligne `}` seule) tombait sur la fermeture de l'objet `footerLinks` ; corrigé par appariement des accolades, identité vérifiée par test.
- **`npm test`** : **195/195** (dont 6 tests `briefing-identite`). Mutation : un `<body>` sans régime fait échouer 3 tests (aucun avant la revue, la balise figurant dans un commentaire CSS).
- **`site.css`** : retirés 32 sélecteurs propres à l'ancienne page (rayons, emerald, bronze, gris froids, marges du hero en dégradé, `bg-[#006650]/8` qui n'était même pas compilé) ; ajoutés 9 (dont `.px-8`, extrait par le scanner de `lg:px-8`, inutilisé).
- **Sonde** (données réelles et jeu de test, 1440 et 390) : 0 erreur console, 0 débordement ; toutes les sections rendues ; **marques graphiques identiques à la base** (bandes, points, jauges, voiles et flèches) ; textes-donnée passés à leur variante (badges, libellés de probabilité et de dynamique, compteur d'urgents, sentiment baissier `#f87171`) ; polices Archivo / IBM Plex Sans / IBM Plex Mono, fond papier.
- **Contrastes** (WCAG) : textes d'identité 5,14 à 16,24:1 ; textes-donnée ≥ 4,75:1 (badges 4,75 à 5,91 ; probabilité sur blanc 5,02 à 6,47 ; dynamique 4,76 à 6,47 ; sentiment sur l'espresso 5,82 à 7,44). Avant : badges 3,07 à 4,41, dynamique 2,56 à 3,30, sentiment baissier 4,28.
- **Défauts de l'ancienne page corrigés** : lignes du titre du hero qui se chevauchaient (interlignage en style) ; code en ligne invisible dans le signal du jour (vert sur vert).
- **Contrôle de l'en-tête** (`verifier-en-tete-pages.mjs`, dossier de notes) : briefing **46/50 = home 46/50** sur la même base, avec les 4 mêmes échecs (vérifications ajoutées par la session qui prépare les correctifs de la revue du survol, pas encore dans `main`).
- **Revue adversariale** (5 relecteurs, 3 contradicteurs par constat) : 12 constats confirmés (1 important : garde du régime contournable ; 11 mineurs), 4 réfutés. Corrigés : garde du régime, jetons déclarés, police des libellés de dynamique, survol des cartes, date et marge du hero, ligne de `CLAUDE.md`. Consignés en suites (spec §5) : hiérarchie des titres, parallaxe sous mouvement réduit, pieds de page à aligner sur la home ; mouvement réduit aligné sur les autres pages React (spec §3).
