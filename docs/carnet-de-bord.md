# Carnet de bord

**À lire avant de travailler, et à compléter en fin de session.**

Ce fichier porte ce qu'aucun autre ne dit : les décisions qui **engagent les sessions suivantes**, l'état réel des branches, le travail laissé en cours, et les pièges déjà payés. Il ne double pas le dépôt — le code dit ce que le code fait, `git log` dit ce qui a changé, `CLAUDE.md` dit comment le projet est bâti. Le carnet dit **pourquoi on ne revient pas en arrière**.

### Ce qui va dans une entrée

Une décision qui contraint la suite · une règle d'hygiène engagée · l'état d'une branche non fusionnée · un travail interrompu et son point de reprise · un piège qui a coûté du temps · un constat à verser à un bilan ultérieur.

### Ce qui n'y va pas

Le détail de ce qui a été codé (c'est `git log`), la structure du dépôt (c'est `CLAUDE.md`), une référence stable (c'est `docs/`), ce qui n'a compté que pendant la conversation.

### Forme

Entrées **les plus récentes en premier**. Titre = dates réelles de la session. Les dates sont absolues, jamais « hier » ni « la semaine dernière ».

---

## 2026-12-02 — Bilan du rejeu et méthode v1.4 fusionnés, en ligne

**Tout est dans `main` (`b64f3129`) et déployé.** Aucune branche du tracker n'est en cours. Cette entrée remplace, sur l'état des branches, ce que l'entrée du 28 novembre dit encore plus bas (« NON POUSSÉE », « livraison prête à relire, non fusionnée »).

### Ce qui a été fusionné, par Flo

- **PR #170** (`feat/rejeu-spatial-lot4`), 09 h 26 UTC : lecture des dix-huit sociétés, bilan du rejeu repris dans `methode.html#rejeu`.
- **PR #171** (`feat/tracker-v1.4-fiches`), 10 h 04 UTC : méthode v1.4 (la v1.3 plus les précisions 9 à 20), cinq fiches publiques relues, journal `data/tracker/_corrections.json`.
- Déploiement de 10 h 05 UTC réussi. Contrôlé en production le même jour : la fiche de Rocket Lab est servie en 1.4 avec douze publications, le journal des corrections répond.

### Rocket Lab — l'écart du 28 novembre est clos

Le moteur, déroulé sur la fiche publique de `main`, émet une seule alerte : **Bascule le 6 mai 2024**, la date du rejeu. Le journal consigne l'ancienne date (7 août 2025) et la nouvelle, « au plus tard » : la première ligne de la fiche a déjà un solde positif. Il n'y a plus rien à trancher.

### Décisions ouvertes — toutes à Flo, aucune entamée

1. **Lancer ou non le protocole du prochain univers** (`docs/tracker-protocole-prochain-univers-proposition.md`). Rien n'est tiré, rien n'est lu, aucun thème n'est choisi. **Ne rien écrire d'ici là**, règle de mots-clés comprise.
2. **Lever ou non la règle d'hygiène** pour les dix-huit fiches du rejeu, toujours en `publie: false`.
3. **Valider les seuils du protocole** : 32 sociétés éligibles, 25 Bascules mesurables attendues, verdict à 20 points.
4. **Relire la grille et les seuils de la lecture de marché** : hypothèses de départ, non backtestées.

### Si le protocole est lancé, ce qui lui manque encore (sa section 7)

- La règle de mots-clés, à écrire et committer avant d'ouvrir un seul fichier annuel de la SEC.
- L'adresse des fichiers annuels de 2024 à 2026.
- L'ordre exact entre le tirage des thèmes et l'écriture des phrases de thèse.
- Un ou plusieurs lecteurs : le rejeu spatial n'en avait qu'un.
- La source des cours, avec la réserve sur les conditions d'utilisation du Nasdaq.

### Travaux en attente, hors décisions

- Débordement horizontal du tableau des fiches de `entreprise.html` (1175 px pour un cadre de 1038), antérieur à la v1.4.
- Actions de classe A de Centrus et de SentinelOne à relever à chaque rapport trimestriel (`data/marche/saisie-manuelle.json`), sinon la ligne passe en « Lecture incomplète ».
- Décompte du jour du Nasdaq contre sa série mensuelle : à trancher quand l'archive quotidienne aura quelques semaines.
- Bilan du rejeu à refaire fin 2027, quand les dix alertes « non mesurables » auront leurs douze mois.
- **Non urgent — nom réservé « Plex ».** La licence d'IBM réserve ce nom pour les versions modifiées ; nos fichiers IBM Plex sont des sous-ensembles renommés `font-NN.woff2`, qui portent toujours ce nom en interne. Savoir si un sous-ensemble est une version modifiée n'a pas été tranché. Deux sorties, un jour : remplacer les sous-ensembles par les fichiers distribués par IBM, ou charger la police par Google Fonts. Textes de licence et mentions de droits : `LICENCES.md` dans `assets/fonts/` et `delta-v2/assets/fonts/` (PR #173).

### Candidats v1.5 — rien d'adopté

La partie B de `docs/tracker-methode-v1.4-proposition.md`, et la règle « lecture la moins favorable », retirée par Flo le 2 décembre.

### Piège payé

**Le dossier principal du dépôt n'est pas sur `main`** (il est sur `feat/animations`) : `docs/carnet-de-bord.md` et les documents du tracker n'y existent pas. Les lire dans un worktree à jour de `main`, et contrôler l'état d'une PR par `gh pr list`, pas par ce carnet.

---

## 2026-11-28 — Bilan du rejeu spatial

**Branche `feat/rejeu-spatial-lot4`, NON POUSSÉE.** Bilan écrit dans `docs/tracker-bilan-rejeu-spatial.md`, calculé par `scripts/rejeu/bilan.mjs`, rendements dans `data/rejeu-spatial/bilan.json`. **Non publié sur le site** ; la règle d'hygiène (aucune société de l'univers au tracker public) reste à lever par Flo.

### Résultat, cours arrêtés au 27 novembre 2026

- 40 alertes : 19 Bascules, 10 Rechutes, 11 Signaux faibles ; 30 mesurables.
- **Bascule : 6 succès sur 14** au critère du protocole (12 sur 14 contre le seul S&P 500). **Rechute : 3 confirmées sur 6. Signal faible : 1 sur 10.**
- Rappel : 6 des 7 sociétés qui battent les deux repères ont reçu une Bascule (EchoStar non) ; 8 des 11 autres aussi.
- Les six Bascules réussies sont toutes sur des sociétés purement spatiales ; aucune Bascule de conglomérat ne réussit.

### Décisions et conventions

- **Même méthode de mesure que le backtest d'origine** (décision de Flo) : clôtures ajustées de Yahoo Finance, cours du jour de l'alerte, cours douze mois plus tard. Yahoo répond de nouveau (point d'accès `v8/finance/chart`), alors qu'il rendait 429 le 25 novembre.
- **Alertes sans douze mois de recul : « non mesurables »**, comme le protocole l'écrit. Dix sur quarante. Bilan à refaire fin 2027.
- Deux conventions absentes du protocole, écrites au moment de mesurer et signalées dans le bilan : témoin hors société par le poids fixe du 31 janvier 2024 (ne change aucun verdict) ; société « à succès » = bat les deux repères sur toute la période.
- Seuls les rendements calculés sont écrits dans le dépôt, pas les séries de cours.

### Pièges déjà payés

- **Un ticker se contrôle.** « SATS » désigne depuis le 20 octobre 2026 une autre société ; EchoStar cote sous « ECHO ». Le premier passage du bilan affichait trois rendements faux pour EchoStar. Le script affiche désormais le nom rendu par la source.
- **« Première séance à partir de la date » sans borne** rend la première séance d'une série qui commence tard, pour n'importe quelle date antérieure. Tolérance de sept jours, sinon « cours manquants ».

### Rocket Lab complétée — et un écart avec le tracker public

- **Fiche de rejeu propre**, `data/rejeu-spatial/rocket-lab.json`, douze publications (27 février 2024 – 9 novembre 2026). `data/tracker/` n'est pas touché.
- **La Bascule tombe le 6 mai 2024**, la date du backtest d'origine (précision 4, §11), et le régime tient ensuite sans interruption. La fiche publique l'affiche le **7 août 2025** : elle commence en mai 2025 et tient le carnet pour non publié jusqu'au T4 2025.
- **Cause, à trancher par Flo** : le communiqué n'imprime le carnet en montant qu'à partir du T4 2025, mais le 10-Q ou le 10-K déposé LE MÊME JOUR porte les obligations restantes, qui sont ce carnet. Précision 4 : utilisable. C'est la lecture de Trimble et de Honeywell. Corriger la fiche publique demande de modifier `scripts/tracker-collecte-2026-11-21.mjs` (jamais le JSON) : non fait, non demandé.
- Le bilan compte toujours 6 Bascules réussies sur 14 : celle de Rocket Lab change de date, pas de verdict.

### Cours recoupés avec le Nasdaq (demande de Flo)

Lecture ponctuelle du point d'accès `quote/<ticker>/historical`, rien d'écrit dans le dépôt. Sur les trente alertes mesurables, le rendement hors dividendes est **identique** chez Nasdaq et chez Yahoo ; l'écart avec la série ajustée de Yahoo est le dividende. La réserve sur les conditions d'utilisation du Nasdaq (entrée du 26 novembre) vaut pour cette lecture comme pour la collecte.

### Reste à faire

- Décider avec Flo : levée de la règle d'hygiène pour les dix-huit fiches (le bilan, lui, est repris sur le site, voir ci-dessous).
- **Bilan repris dans `methode.html#rejeu`** (consigne de Flo du 2026-11-28) : la phrase « Ce que le site peut en dire » mot pour mot, le tableau des trente alertes, les sept limites. Le titre porte le critère du protocole (6 sur 14) ; « 12 sur 14 contre le seul S&P 500 » n'est qu'une colonne, jamais un titre. Un test de `tracker-coquilles` verrouille la section sur le document du bilan : corriger le document d'abord, la page ensuite. La bande du backtest de `index.html` n'a pas été touchée.
- **Aucun point de comparaison supplémentaire à calculer** (Flo, même jour) : le témoin sectoriel et le rappel suffisent.
- **Proposition v1.4 complétée** : partie C, règle d'éligibilité à écrire dans le PROCHAIN protocole avant tout tirage — son effet sur ce rejeu n'est pas mesuré, exprès ; et une section sur la couche « lecture de marché », qui ne lit que la dernière alerte d'une fiche (Rocket Lab : étiquette inchangée ; IonQ, Vertiv, SentinelOne, Oklo : inconnu tant que la précision 20 n'est pas lue).
- **Décisions de Flo du 2026-12-01.** Partie A validée comme texte : la v1.4 = v1.3 + précisions 9 à 20. Partie B : candidats v1.5, rien d'adopté. Partie C : retenue, protocole proposé dans `docs/tracker-protocole-prochain-univers-proposition.md` (rien tiré, rien lu ; 32 sociétés éligibles, 25 Bascules attendues, verdict à ±20 points — à valider).
- **Point de reprise : application de la partie A aux CINQ fiches publiques ensemble.** Lire d'abord douze publications (IonQ 2, Vertiv 3, SentinelOne 3, Oklo 4 ; Rocket Lab déjà lue), montrer l'avant/après complet à Flo, et seulement ensuite toucher `data/tracker/`. Toute alerte ainsi datée porte « date établie rétrospectivement le [date] », avec un journal public des corrections. La transposition « v1.4 » (méthode, moteur, pages, tests) se fait dans la même livraison, pas avant.
- Bande backtest de `index.html` : cite le rejeu (6 sur 14) avec lien vers `methode.html#rejeu`.
- **2026-12-01, branche `feat/tracker-v1.4-fiches` (hors PR #170, à ne pas y mêler).** Les cinq fiches publiques sont relues et écrites (52 publications au catalogue). Règle « lecture la moins favorable » donnée le 1er décembre puis RETIRÉE par Flo le 2 : la section 3 (« la plus neutre ») s'applique telle quelle ; candidat v1.5. Trois ajouts d'affichage : `lecture_retrospective`, `remarques`, mention calculée « au plus tard ». Journal public : `data/tracker/_corrections.json`. **v1.4 transposée le 2026-12-02** (méthode §11 et §12, modèle, générateur, pages, tests) : fiches publiques en 1.4, rejeu spatial laissé en 1.3 (`versionsLisibles`). Livraison prête à relire, non fusionnée. Bilan du rejeu : huitième limite (cinq premières Bascules « au plus tard » ; sans elles, 4 sur 9). **Tâche séparée, hors livraison v1.4** : débordement horizontal du tableau des fiches (`entreprise.html`), déjà présent sur main (1175 px pour un cadre de 1038 ; 1238 dès qu'une ligne porte un drapeau). **PR #170 : Flo la fusionne lui-même ; la PR de la v1.4 s'ouvre ensuite, sans fusion.**
- **Protocole du prochain univers** : source A retenue (listes annuelles de séries de la SEC + N-PORT), vérifiée le 2026-12-02 sur UFO et sur un fonds charbon fermé ; dates candidates à partir de 2021, composition = rapport N-PORT le plus proche du 31 janvier. La règle de mots-clés reste à écrire et committer AVANT tout filtrage — **en attente : Flo décidera de lancer ou non le protocole ; ne rien écrire d'ici là.**
- **Piège payé** : les ports 4399 et 4411 sont tenus par des serveurs d'autres worktrees (`lecture-marche`, `tracker-coquilles`). Vérifier le dossier servi (`lsof -a -p <pid> -d cwd`) avant de juger une page, et prendre un port libre.
- **v1.4 ouverte** : `docs/tracker-methode-v1.4-proposition.md`. Proposition seulement ; `tracker-methode.md` reste la v1.3 figée tant que Flo n'a pas validé.

---

## 2026-11-27 → 2026-11-28 — Rejeu spatial : lecture TERMINÉE (Comcast, L3Harris, Honeywell, Lockheed Martin, Northrop Grumman, Boeing)

**Branche `feat/rejeu-spatial-lot4`, depuis `main` (`70faa381`), NON POUSSÉE.** Worktree : `.claude/worktrees/rejeu-lot4`. La couche « lecture de marché » est dans `main` depuis le 27 novembre (PR #169, fusionnée par Flo) ; sa collecte quotidienne tourne.

### Comcast — plateforme, 11 lignes, une Rechute (2026-07-23)

- **Paramètres de §2** : chiffre d'affaires total (aucun segment spatial) ; indicateur de demande = « Total Connectivity & Platforms Customer Relationships », celui que la société place en tête à l'entrée.
- **L'indicateur cesse d'être publié au T1 2026** (seules les relations « Residential » restent, série internationale retraitée de Sky Allemagne) : D2 muette sur les trois lignes de 2026, sans remplacement (§2).
- **D3 muette sur les onze lignes** : aucune prévision chiffrée dans les treize communiqués ni dans leur seconde annexe. Deuxième société du rejeu dans ce cas, après EchoStar.
- **Garde-fou de marge brute sans objet** : aucune ligne de coût des ventes au compte de résultat.
- La première ligne passe D1 en baisse à 0,06 point du seuil (écart de −1,058) : montants au million tels qu'imprimés, l'arrondi ne peut pas la renverser.

### Constats à verser au bilan

- **La Rechute de Comcast vient en partie d'un changement de périmètre.** Versant est séparée le 2 janvier 2026 ; à partir du T2 2026, le chiffre d'affaires se compare à un trimestre de 2025 qui la contenait encore. D1 recule, la marge aussi, et la Rechute part avec deux dimensions seulement (D2 et D3 muettes). Même défaut que DISH TV chez EchoStar : la méthode n'a aucune règle de périmètre.
- **Une Rechute peut partir sur deux dimensions.** Avec D2 et D3 muettes, il suffit que D1 et D4 baissent ensemble. Troisième société à ne laisser que deux ou trois dimensions à la méthode.
- **D2 muette par régularité, une deuxième fois** : les relations clients de Comcast s'érodent de 0,6 % à 1,6 % par an sans jamais varier de plus d'un point d'une publication à l'autre. Huit lignes « stable » d'affilée, comme Sirius XM.

### Décision de Flo du 27 novembre 2026 — le chiffre d'affaires de la thèse des cinq dernières

Prise **avant toute lecture** des cinq sociétés : un segment n'est retenu comme « chiffre d'affaires de la thèse » que s'il est **entièrement spatial**. Donc : segment pour Lockheed Martin (« Space ») et Northrop Grumman (« Space Systems ») ; chiffre d'affaires total pour L3Harris et Boeing (segment mixte) et pour Honeywell (aucun).

### L3Harris — industriel, 11 lignes : Bascule (2024-10-24), Rechute (2026-01-29), Bascule (2026-04-30)

- **D1 lue sur la croissance organique**, calculée sur les deux montants du tableau de rapprochement du communiqué (précision 3). Une ligne sans croissance organique imprimée (T2 2026) : croissance publiée. `serie()` accepte désormais `croissanceOrganique` par ligne.
- **Commandes** imprimées au dixième de milliard, lues en intervalle. Trois trous : les quatrièmes trimestres ne donnent que les commandes de l'exercice, le T1 2025 n'en donne aucune → D2 muette, sans repli sur le carnet.
- **La Rechute du 29 janvier 2026 tient à ce trou.** D1 et D4 baissent, D3 est « nouvelle », D2 est muette : solde −2. Si les commandes du trimestre avaient été imprimées au-dessus de 1,05 fois les ventes (l'exercice affiche 1,3), le solde aurait été −1 et aucune Rechute ne serait partie. À verser au bilan.
- La prévision est abaissée le 24 avril 2025 « for divestiture » : lue « abaissée », au critère de §5. Encore un effet de périmètre.

### CORRIGÉ le 28 novembre 2026 — la croissance organique de RTX et de Trimble

§4 écrit pour D1 : « si la société publie une croissance organique, c'est elle qu'on prend ». Contrôle sur un communiqué de chacune des douze sociétés lues avant L3Harris : **RTX et Trimble en impriment une, et avaient été lues sur leur croissance publiée.** Les dix autres n'en impriment pas (EchoStar n'emploie le mot que dans une description de marché). Les deux séries ont été relues, D1 seulement.

- **RTX : la Rechute du 28 janvier 2025 disparaît.** Elle venait du comparatif exceptionnel du T3 2023, que la croissance organique neutralise : D1 passe de hausse à baisse au T3 2024 (la Bascule du 22 octobre 2024 tient, solde +2 au lieu de +4), puis de baisse à hausse au T4 2024 (solde 0 au lieu de −2). Restent deux Bascules : 2024-10-22 et 2025-07-22. Source : tableau « Organic Sales Reconciliation » (montants) à partir du T3 2024, pourcentage entier imprimé pour les T1 et T2 2024.
- **Trimble : aucune alerte ne change** (Rechute 2024-05-03, Signal faible 2024-08-06, Bascule 2024-11-06, Rechute 2026-11-04), bien que la croissance publiée et l'organique diffèrent de douze points certains trimestres : D1 mesure une VARIATION de croissance, et les deux séries bougent ensemble. Deux sens changent (T2 2024 et T2 2026), sans effet. Pourcentages entiers : un écart d'un point entre deux arrondis est indécidable → neutre et drapeau d'hésitation (T2 2024).
- **Le constat « un comparatif exceptionnel fabrique deux alertes » (RTX) est à réviser au bilan** : avec la croissance organique que la méthode prescrit, D1 n'est plus touchée ; seule D4 reste en hausse au T3 2024 par le même comparatif, et il n'y a plus qu'une alerte.
- **Leçon** : relire le texte de la dimension avant d'ouvrir une société, pas seulement celui des paramètres.

### Honeywell — industriel, 12 lignes : Signal faible (2024-07-25), Bascule (2026-10-22)

- **Paramètres** : chiffre d'affaires total lu en croissance organique (pourcentage entier, six lignes en hésitation pour un écart d'un point) ; carnet (communiqué, ou obligations restantes du 10-Q déposé le même jour).
- **Deux scissions en cours de série** (Solstice, 30 octobre 2025 ; Honeywell Aerospace, 29 juin 2026). Lecture décidée avec Flo le 28 novembre 2026 (« l'option la plus logique »), **avant de calculer les soldes** : la prévision se compare à l'ancienne fourchette que la société rebase elle-même dans le communiqué, et se lit « maintenue » avec hésitation quand ventes et croissance organique bougent en sens contraire (23 octobre 2025, 23 juillet 2026) ; le carnet est « non publié » sur la seule ligne de rupture (22 octobre 2026), faute de carnet précédent imprimé sur le nouveau périmètre.
- **Sensibilité, à verser au bilan** : la Bascule du 22 octobre 2026 ne dépend pas du choix sur le carnet (lue « tel quel », D2 en baisse, le solde serait +2 : Bascule aussi). Elle dépend en revanche de l'hésitation du 23 juillet 2026 : lue « relevée », la Bascule partait un trimestre plus tôt.
- **Piège** : le fait XBRL `OperatingIncomeLoss` du 10-Q de Honeywell est le profit des SEGMENTS (2 021 contre 1 860 de résultat d'exploitation GAAP au T1 2024). Le résultat d'exploitation se lit dans le tableau de rapprochement du communiqué.
- **Sept 8-K rubrique 2.02 ne sont pas des publications de résultats** : la liste des dépôts se contrôle dans les deux sens, en trop comme en moins.

### Lockheed Martin — industriel, 11 lignes : Signaux faibles (2024-07-23, 2024-10-22), Bascule (2025-10-21)

- **Première société lue sur un segment** : D1 sur les ventes du segment « Space », D2, D4 et le garde-fou sur les totaux (carnet total, résultat d'exploitation consolidé). Tout est imprimé au million ; aucune hésitation sur la série.
- **Constat pour le bilan** : trois charges sur programmes classifiés (T4 2024, T2 2025) font baisser D4, puis la font remonter un an plus tard quand ces trimestres servent de comparatif. Même mécanisme que chez RTX ; ici il ne décide d'aucune alerte (la Bascule du 21 octobre 2025 a D4 stable).
- Extracteur : `scripts/rejeu/lmt.py`. Les libellés changent en 2025 (« Net sales » devient « Sales ») : s'ancrer sur « Total … sales », « Gross profit », « Total consolidated operating profit », « Total backlog ».

### Northrop Grumman — industriel, 11 lignes : Signaux faibles (2024-07-25, 2025-10-21), Bascule (2026-01-27)

- D1 sur les ventes du segment « Space Systems », avec le comparatif que chaque communiqué retraite lui-même (deux redécoupages de segments dans la série). D2, D4 et garde-fou sur les totaux.
- **Coût des ventes des quatrièmes trimestres dérivé** (exercice moins neuf mois) : le communiqué annuel n'imprime que l'exercice. Dérivation vérifiée au million contre les ventes et le résultat d'exploitation du trimestre, qui sont imprimés. **La Bascule du 27 janvier 2026 tombe sur une de ces lignes** : sans la dérivation, la marge brute aurait été « non calculable » et la Bascule retenue. À dire au bilan.
- **Le titre dit « raises guidance », la prévision principale baisse** (22 juillet et 21 octobre 2025) : le relèvement porte sur le résultat et la trésorerie, la fourchette de ventes est abaissée deux fois. §5 : la prévision principale est celle de chiffre d'affaires.
- La croissance organique n'est imprimée que deux fois, pour la société entière : elle ne porte pas sur le chiffre d'affaires de la thèse (le segment) et ne sert pas à D1.
- Extracteur : `scripts/rejeu/noc.py`.

### Boeing — industriel, 11 lignes : Rechute (2024-07-31), Signal faible (2025-01-28), Bascule (2025-04-23)

- Chiffre d'affaires total, carnet total au million. Le 8-K rubrique 2.02 du 11 octobre 2024 est une pré-annonce : aucune ligne (précision 2).
- **D3 muette sur les onze lignes** : aucune prévision chiffrée d'exercice depuis janvier 2024, seulement des cadences mensuelles et des jalons de certification. Troisième société sans D3, après EchoStar et Comcast. **Lecture alternative, non retenue** : lire le report de la première livraison du 777-9 (de 2026 à 2027, 29 octobre 2025) comme un abaissement ; le solde de cette ligne passerait de +1 à 0, sans changer aucune alerte.
- **Le garde-fou de marge brute joue pour la première fois hors pré-revenus** : le coût des ventes dépasse les ventes aux T3 2024, T4 2024 et T3 2025. Aucune Bascule n'était candidate sur ces lignes.
- La Rechute du 31 juillet 2024 passe D4 à 0,96 point du seuil de cinq points (marge de −6,46 % contre −0,50 %), au million exact.

### LECTURE TERMINÉE le 28 novembre 2026 — dix-huit sociétés sur dix-huit

Dix-sept fiches dans `data/rejeu-spatial/` (197 publications), plus Rocket Lab, dont la série est dans le tracker public. **Rien n'est publié** : `publie: false`, et la règle d'hygiène tient jusqu'au bilan.

Alertes des six dernières sociétés et des deux relues :

| Société | Archétype | Lignes | Résultat |
|---|---|---:|---|
| Comcast | plateforme | 11 | Rechute (2026-07-23) |
| L3Harris | industriel | 11 | Bascule (2024-10-24), Rechute (2026-01-29), Bascule (2026-04-30) |
| Honeywell | industriel | 12 | Signal faible (2024-07-25), Bascule (2026-10-22) |
| Lockheed Martin | industriel | 11 | Signaux faibles (2024-07-23, 2024-10-22), Bascule (2025-10-21) |
| Northrop Grumman | industriel | 11 | Signaux faibles (2024-07-25, 2025-10-21), Bascule (2026-01-27) |
| Boeing | industriel | 11 | Rechute (2024-07-31), Signal faible (2025-01-28), Bascule (2025-04-23) |
| RTX (relue) | industriel | 11 | Bascule (2024-10-22), Bascule (2025-07-22) |
| Trimble (relue) | plateforme | 12 | inchangé |

### Reste à faire

- **Le bilan**, et lui seul : précision et rappel de la Bascule et de la Rechute, sociétés sans alerte, alertes « non mesurables » (fenêtre de douze mois non close : toutes celles postérieures à novembre 2025). Rendement total à douze mois contre le S&P 500 **et** contre UFO, la société jugée en étant exclue — règle fixée au protocole. Il faut une source de cours ; **ne pas réutiliser la couche « lecture de marché »** (hors protocole, et source Nasdaq contestée).
- Verser au bilan les constats de cette entrée et des précédentes : périmètre (EchoStar, Viasat, Comcast, L3Harris, Honeywell), comparatifs exceptionnels (RTX, Lockheed Martin, Northrop Grumman, Boeing), dimensions muettes (EchoStar, Garmin, Comcast, Boeing), alertes sensibles à une lecture (L3Harris, Honeywell, Northrop Grumman).
- Honeywell a été relevée par une sonde de bac à sable, non conservée, comme L3Harris et Boeing ; les adresses des communiqués sont dans le générateur.

---

## 2026-11-26 — Lecture de marché : essai depuis GitHub, dénominateur, publié vs consensus

**Branche `feat/lecture-marche` POUSSÉE sur `origin` (pas `main`), non fusionnée, sans PR.** Décisions de Flo du 26 novembre, appliquées dans l'ordre 3A, 2A, 1A.

### Décisions qui engagent

- **La mesure s'appelle « % des actions en circulation », jamais « % du flottant »**, sur la page comme dans la méthode (testé). Dénominateur : la seule classe cotée, page de garde du dernier rapport trimestriel, sourcée, datée, périmée à 200 jours comme le reste.
- **Seuils du short interest recalibrés : 8 % et 4 %** (les repères 10 % et 5 % du flottant, abaissés d'un cinquième). C'est une convention écrite en commentaire, pas une mesure. **« Bas » exige des jours de couverture bas** ; un pourcentage bas ne suffit jamais seul, puisqu'il minore la réalité.
- **Publié vs consensus : uniquement à partir de nos instantanés** (pas de table de surprises d'un fournisseur). Consensus = dernier instantané daté strictement avant la publication, relevé au plus `consensusAgeMax` jours (7) avant elle, sinon n/d. Chiffre d'affaires d'abord, BPA ensuite (`grandeursPublie`). La date de publication est LUE dans la fiche du tracker.
- **La saisie manuelle remplace aussi une donnée collectée plus ancienne qu'elle**, jamais une plus récente. Un consensus de chiffre d'affaires n'entre que par saisie sourcée et datée, au cas par cas.
- **Le BPA est retiré de la comparaison** (`grandeursPublie: ['CA']`) ; son consensus reste archivé chaque jour.
- **L'évolution du consensus n'entre plus dans aucune règle.** « Pression renforcée » repose sur la seule hausse du short interest. L'évolution reste affichée avec la mention « indicatif, non utilisé dans l'étiquette », et n'est plus exposée dans les signaux du module. Si elle revient un jour : seuil en **nombre d'analystes ayant changé d'avis**, pas en points, calculé sur `attentes.avis_du_jour`, archivé chaque jour depuis le 26 novembre.
- **« Faible couverture » : 3 analystes au plus**, sur le décompte du Nasdaq (le repère de 5 valait pour des décomptes larges). Seule Agility Robotics l'est aujourd'hui.
- **Finnhub n'a aucun rôle dans la V1** : il n'a jamais été branché sur la collecte, seulement interrogé pour la comparaison.
- **Flo fusionne lui-même**, après avoir vu la page. PR ouverte, non fusionnée.

### Sources — ce qui a été vérifié, pour ne pas le refaire

- **FINRA, SEC et Nasdaq répondent depuis GitHub Actions** (essai à blanc du 26 novembre, mêmes résultats qu'en local : 20, 11 et 53 valeurs).
- **Finnhub, offre gratuite, testée depuis GitHub Actions** : `/stock/recommendation` et `/stock/earnings` répondent ; `/stock/price-target`, `/stock/revenue-estimate` et `/stock/eps-estimate` répondent **403**. Rien pour Agility Robotics.
- **Aucune source gratuite de consensus de chiffre d'affaires** : ni Nasdaq (aucun point d'accès), ni Finnhub (403). Le champ `ca_trimestre` existe, il est n/d sauf saisie.
- **Nasdaq contre Finnhub, avis d'analystes** : le NIVEAU concorde (part d'avis acheteurs à 3 points près sur cinq sociétés, 10 points sur IonQ), le NOMBRE d'analystes non (Finnhub en compte 1,4 à 2,3 fois plus), et **l'ÉVOLUTION sur trois mois diverge sur quatre sociétés sur six** (Oklo : +13 points chez Nasdaq, −2 chez Finnhub ; Vertiv : −7 contre 0). Le signal « évolution du consensus » est donc fragile.
- **Le BPA publié de Centrus au T3 2026 est bien 1,41 $ dilué** (SEC), comme chez Nasdaq. Finnhub affiche −0,66 : faux. Les deux consensus concordent en revanche (−0,36 et −0,39) : l'écart de 491 % est réel en comptable, et vient d'une base différente entre consensus et publié. SentinelOne : Nasdaq compare en comptable (−0,18), Finnhub en ajusté (+0,08).

### Pièges déjà payés

- **`dei/EntityCommonStockSharesOutstanding` rend pour Centrus un chiffre de 2022**, pas un 404 : une saisie qui ne comblerait que les n/d ne le corrigeait pas.
- **Un workflow poussé sur une branche ne se lance à la main que s'il existe sur la branche par défaut.** Pour un essai, un fichier séparé déclenché par `push` sur la branche, en `contents: read`, puis supprimé.
- **Le fait trimestriel de la SEC n'existe pas pour un quatrième trimestre** (seul l'exercice est balisé), et le rapport peut être déposé après le communiqué : dans les deux cas « publié vs consensus » est n/d, rien n'est reconstitué.

### Reste à faire

- **Fusionner pour que la collecte quotidienne tourne** : sans elle, aucun instantané ne précédera les prochaines publications, et « Confirmation » ne pourra jamais s'afficher.
- Relever les actions de classe A de Centrus et SentinelOne à chaque rapport trimestriel (`data/marche/saisie-manuelle.json`), sinon la donnée se périme et la ligne passe en « Lecture incomplète ».
- **Le décompte du jour du Nasdaq diffère parfois de sa série mensuelle** (26 novembre : Vertiv 14/3/1 contre 14/1/1, Agility 2/1/0 contre 0/1/0). Les règles lisent la série mensuelle ; à trancher quand l'archive quotidienne aura quelques semaines.
- Après fusion : les commits de données du workflow n'entraînent PAS de déploiement à eux seuls (jeton `GITHUB_TOKEN`) ; la page publie les données au déploiement suivant, déclenché par le pipeline de 06h et 18h UTC.

---

## 2026-11-25 — Couche « lecture de marché », à côté du tracker

**Branche `feat/lecture-marche`, depuis `main` (`3cc90137`), NON POUSSÉE, non fusionnée.** Worktree : `.claude/worktrees/lecture-marche`. Le rejeu spatial reste à 11 sociétés sur 18 : cette session ne l'a pas touché.

### Décisions qui engagent

- **Le flux est à sens unique, et c'est la structure qui le tient.** La couche marché appelle `moteurDepuisFichier` et lit sa sortie ; aucun de ses fichiers n'écrit dans `data/tracker/`, et aucun fichier du tracker ne la mentionne. `test/marche-etancheite.test.mjs` le vérifie, dont une référence des soldes et alertes figée **avant** le premier changement (`test/fixtures/marche/tracker-reference.json`). Cette référence ne se régénère que si le tracker lui-même est corrigé.
- **Rien de calculé n'est stocké, là non plus.** `data/marche/instantane.json` ne porte que des valeurs brutes sourcées et datées ; P/S, tendances, fraîcheur et étiquette se dérivent à l'affichage. Le test refuse les clés `etiquette`, `solde`, `alertes` dans l'instantané.
- **La couche marché est hors du protocole de test et hors du rejeu.** Elle ne lit que le catalogue public : aucune société de l'univers spatial n'y entre avant la fin du rejeu, par construction. Ne jamais citer une étiquette de lecture dans le bilan du rejeu.
- **Tous les seuils dans `lecture-marche-config.js`**, hypothèses de départ non backtestées. La logique n'en répète aucun (testé).
- **« Publié vs consensus » reste n/d tant que nos propres instantanés ne couvrent pas une publication.** La table de surprises de Nasdaq existe mais n'est pas lue : BPA seulement, consensus non daté.

### Sources — ce qui a été vérifié, pour ne pas le refaire

- **Yahoo Finance / yfinance : HTTP 429 partout**, avec ou sans cookie. Écartée.
- **FINRA** (`api.finra.org/data/group/otcMarket/name/consolidatedShortInterest`) : publique, sans clé, POST. **Le tri est refusé** sans filtre d'égalité sur `settlementDate` : filtrer par plage de dates et trier soi-même.
- **API de nasdaq.com** : non documentée, exige un en-tête de navigateur, **4 appels sur 25 sans réponse**. Ses deux comptages d'analystes se contredisent (`ratings` : 3 sur Centrus, 0 sur Oklo ; `targetprice` : 17 et 15) — ne lire que la série mensuelle de `targetprice`.
- **SEC XBRL** : `dei/EntityCommonStockSharesOutstanding` est **absent (404) ou vieux de quatre ans** pour les sociétés à plusieurs classes d'actions (SentinelOne, Centrus). Le pourcentage de short interest y est donc n/d ; les jours de couverture portent le niveau.
- **Finnhub non vérifiée** : la clé n'existe que dans les secrets GitHub.

### Pièges déjà payés

- **Une règle « 2 constats sur 3 » a étiqueté « Déjà dans le cours ? » un titre à −66 % en six mois** (Rocket Lab). La grille de départ écrit les trois constats ensemble : réglage ramené à 3, et le cas est un test.
- **Une alerte ancienne se croise avec le marché d'aujourd'hui.** La Bascule de Rocket Lab a cinq publications. La page le signale ligne par ligne ; aucune règle ne périme l'alerte — question ouverte pour la V2.
- **`test/pages-header.test.mjs` compte les pages legacy** : toute nouvelle page à `nav-shared.js` oblige à relever le compte (19 depuis `marche.html`).

### Reste à faire

- Flo doit **relire la grille et les seuils** : ce sont ses hypothèses, transcrites.
- Le workflow `marche-collecte.yml` n'agit qu'une fois dans `main`. À vérifier alors : FINRA et Nasdaq répondent-ils depuis les adresses de GitHub Actions ?
- V2 : publié vs consensus à partir de l'historique ; flottant ; ancienneté de l'alerte ; Finnhub en second fournisseur.

---

## 2026-11-21 → 2026-11-23 — Tracker d’inflexions : pivot, méthode figée, moteur, rejeu

**`feat/rejeu-spatial-lot1` FUSIONNÉE dans `main` le 2026-11-24** — PR #166, merge `2a0f5c43`. Le lot de huit sociétés, l'outillage de méthode et ce carnet sont dans `main`. Branche en cours depuis : **`feat/rejeu-spatial-lot2`** (fusionnée le 2026-11-25, PR #167 : `methode.html` refaite, Viasat, outillage `scripts/rejeu/`), puis **`feat/rejeu-spatial-lot3`** depuis Iridium.

### Décisions qui engagent

- **Le tracker d'inflexions est ce que le site est**, pas une rubrique. Décidé par Flo le 2026-11-21, exécuté (PR #160) : `index.html` refondu autour du tracker, nav resserrée Tracker · Méthode · Expertise · Services, `tracker.html` réduit à une redirection.
- **La méthode est figée en v1.3 depuis le 2026-11-21** (`docs/tracker-methode.md`). Elle ne se modifie pas pour accommoder un cas rencontré — et **surtout pas pendant un rejeu**, ce qui l'invaliderait. Les constats vont au bilan, pas dans le texte.
- **Le solde et les alertes sont calculés à l'affichage, jamais saisis.** Le validateur refuse les clés `solde`, `alertes`, `score`, `phase` dans une publication. Moteur : `moteurAlertes` dans `tracker-modele.js`, transcription littérale du pseudo-code §6.
- **La production automatique de contenus IA est arrêtée** (PR #159) : plus de briefing, d'article du jour, de newsletter ni de Routines. Les JSON de contenu sont **figés** — ne jamais les présenter comme frais. Seul `fetch-data.yml` survit (données de marché, zéro token Anthropic). Les anciennes Routines claude.ai doivent rester désactivées.
- **Corriger le script, jamais les JSON.** `data/tracker/` est engendré par `scripts/tracker-collecte-2026-11-21.mjs` à partir des montants bruts, reproductible à l'empreinte près. Toute retouche directe d'un JSON est une régression.
- **Une valeur sans source ne s'affiche pas.** Règle éditoriale du tracker, vérifiée par les tests.

### Règle d'hygiène engagée — le rejeu

`docs/tracker-univers-spatial.md` est l'**enregistrement préalable** d'un rejeu : univers, filtres et règles de mesure publiés **avant toute lecture**, datés par git. Source : N-PORT du Procure Space ETF (UFO), période du **31 janvier 2024** → **18 sociétés**, 15 exclusions nommées.

> **Aucune société de cet univers n'entre dans le tracker public avant la fin du rejeu.** Seule exception, inscrite au protocole : Rocket Lab, entrée la veille du tirage. Les fiches du rejeu vivent dans `data/rejeu-spatial/` avec `publie: false` ; le site ne lit pas ce dossier.

Ce qui invaliderait le rejeu, et donc ce qu'il ne faut pas faire : changer un filtre après avoir commencé à lire · prendre la composition du fonds à une autre date · écarter une société sans la nommer · publier la fiche d'une société de l'univers avant la fin.

### Travail en cours, et son point de reprise

**11 sociétés lues sur 18, 130 publications.** Engendrées par `scripts/tracker-rejeu-spatial.mjs`.

| Société | Poids | Archétype | Lignes | Résultat |
|---|---:|---|---:|---|
| EchoStar | 8,391 % | plateforme | 12 | 2 Signaux faibles, aucune Bascule |
| Trimble | 5,280 % | plateforme | 12 | Rechute, Signal faible, Bascule, Rechute |
| Globalstar | 5,249 % | plateforme | 12 | 6 alertes, 5 changements de régime |
| Sirius XM | 5,245 % | plateforme | 12 | Rechute (T3 2024), Bascule (T3 2025) |
| Garmin | 4,662 % | industriel | 12 | 2 Bascules (T1 2024, T2 2025) |
| Viasat | 4,611 % | plateforme | 12 | 1 Bascule (2025-02-06) |
| Iridium | 4,426 % | plateforme | 12 | Rechute (2025-02-13), Signal faible (2026-04-23) |
| RTX | 2,713 % | industriel | 11 | Bascule (2024-10-22), Bascule (2025-07-22) — Rechute du 2025-01-28 retirée le 2026-11-28 (D1 organique) |
| Virgin Galactic | 3,874 % | pré-revenus | 12 | aucune alerte |
| Planet Labs | 2,642 % | plateforme | 11 | 1 Bascule (2025-06-04) |
| AST SpaceMobile | 1,605 % | pré-revenus | 12 | Bascule (T4 2025) + **Bascule commerciale** (T1 2026) |

**Lecture dans l'ordre des poids du dépôt** — aucune règle ne l'impose, mais l'ordre publié met la lecture à l'abri de tout soupçon de tri. **Reste 6 sociétés** : Comcast, L3Harris, Honeywell, Lockheed Martin, Northrop Grumman, Boeing.

**CADENCE RÉELLE, mesurée sur huit sociétés : une demi-session à une session par société.** Le travail n'est pas la lecture des chiffres — le balisage XBRL et deux passes de texte les donnent presque gratuitement — mais trois choses qui ne s'automatisent pas : fixer les paramètres de §2 (archétype, CA de la thèse, indicateur de demande) en justifiant ce qu'on écarte ; retrouver la formulation propre à chaque société, qui change d'un trimestre à l'autre chez la même ; et trancher les cas de précision 3 et 4. Annoncer les neuf restantes en une session serait reproduire l'erreur de lecture rapide que la relecture d'AST a mise au jour. Rocket Lab compte comme lue (sa fiche publique porte sa série). Ordre de grandeur annoncé au protocole : 150 à 200 communiqués en tout.

**Outillage rodé, dans le bac à sable de session** : `sonde.mjs <CIK>` (dépôts, faits XBRL groupés par dépôt, lignes de communiqué portant carnet/abonnés/prévision), `tab.py` et `txt.py` (les deux passes d'extraction), un extracteur par société, `moteur.mjs <id>` pour dérouler le moteur sur une fiche. Les huit premières sociétés ont été lues **sans aucun appel de lecture de modèle sur les communiqués**. S'il a disparu, le réécrire à partir de cette entrée : le gain est considérable.

Le bilan du rejeu — précision et rappel de la Bascule et de la Rechute, sociétés sans aucune alerte — ne s'écrit **qu'à la fin**, et se publie même s'il est mauvais.

### Pièges déjà payés

- **Précision 8 : grouper les faits XBRL par DÉPÔT, jamais par période.** Chez une société qui retraite son historique (EchoStar en retraite trois fois), prendre « la dernière valeur connue » d'un trimestre revient à lire une base de données au lieu des comptes. L'API `companyconcept` porte `accn` et `filed` : s'en servir.
- **Les communiqués impriment par endroits la perte AVANT IMPÔT** là où D4 exige la perte d'exploitation (AST SpaceMobile, Globalstar). Reconstituer par `CA − total des charges d'exploitation` balisés dans le 10-Q du jour, et **contrôler la dérivation** contre un montant imprimé ailleurs.
- **Travailler au millier exact, jamais au million arrondi.** Quatre lignes du rejeu franchissent le seuil d'un point à moins de 0,05 près.
- **ARRONDI PAR LA SOCIÉTÉ ≠ MONTANT ÉCARTABLE.** La précision 3 interdit d'ARRONDIR soi-même ; elle n'autorise pas à jeter un montant que la société publie arrondi. Le carnet de Trimble (« approximately $1.7 billion ») avait été écarté à ce titre : à tort. Le bon réflexe est de calculer, puis de vérifier si l'arrondi décide d'une alerte — chez Trimble il n'en décidait aucune. À distinguer du cas « over $900 Million » ci-dessous, où aucun montant n'est donné, seulement une borne.
- **Un montant imprimé « over $900 Million » est non publié** (Planet Labs, carnet au 31/01/2026) : la précision 3 interdit l'arrondi intermédiaire dans une variation.
- **UN RÉSUMÉ N'EST PAS UNE LECTURE, ET UN NOM DE FICHIER N'EST PAS UN CLASSEMENT.** Relire AST SpaceMobile au mécanique a déplacé sa Bascule de trois trimestres : un résumé avait attribué au T2 2026 trois lancements que le communiqué qualifie de « recent » au 10 août, soit après la clôture du 30 juin, sans répartir les six satellites concernés. Et quatre des huit 8-K rubrique 1.01 avaient été classés d'après leurs annexes (1.1 et 5.1 = placement d'actions) sans être ouverts — classement juste au fond, faux sur l'un des quatre. Là où une alerte se joue, ouvrir la pièce.
- **Une date de lancement POSTÉRIEURE à la clôture fixe le compte du trimestre à zéro** aussi sûrement qu'un lancement accompli le fixe à un. Quatre lignes d'AST étaient muettes à tort pour avoir cherché un décompte là où une date suffisait.
- **§2 et §5 n'ont pas le même grain.** §5 écrit « aux publications **où** » → décision par ligne. §2 écrit « fixés **quand** la société entre […] on ne le remplace pas » → paramètre par société. Avoir codé D2 en hiérarchie par ligne fut une erreur, corrigée.
- **Lire sans appels de lecture de modèle, quand c'est possible** : API XBRL pour les agrégats, `FilingSummary.xml` → fichiers `R*.htm` (petits et tabulaires) pour les notes de segment et les comptes de résultat, regex sur le texte du dépôt pour les tables d'abonnés.
- **Précision 4 : un dépôt tardif est muet SUR SA LIGNE mais sert de valeur précédente à la suivante.** Deux états, pas un. Le carnet de Trimble n'est balisé que dans ses 10-Q, déposés après le communiqué — jusqu'à onze mois après en 2024 — d'où le drapeau `carnetTardif` dans `serie()`. Sans lui, on perd soit la ligne, soit la valeur précédente.
- **JAMAIS D'ADRESSE NI DE NOM DE PROJET DANS UNE REQUÊTE OU UN FICHIER SUIVI.** Jusqu'au 2026-11-25, l'adresse personnelle de Flo partait dans le `User-Agent` de chaque requête à la SEC, sans qu'il l'ait demandé, et figurait dans deux outils committés (jamais poussés ; commits reconstruits). Désormais : les outils lisent `SEC_USER_AGENT`, que Flo a réglée lui-même dans `~/.zshenv` avec une adresse dédiée. `data.sec.gov` accepte un client générique ; `www.sec.gov/Archives` répond 403 sans contact déclaré. Ne jamais écrire le contact dans une commande : écrire `$SEC_USER_AGENT`.
- **La liste des dépôts se CONTRÔLE, elle ne se filtre pas.** Garmin a déposé le communiqué de résultats du T1 2025 sous la rubrique **2.01** et non 2.02. Filtrer sur la seule rubrique 2.02 aurait fait manquer une publication et décalé toute la série, croissances précédentes comprises. Compter les dépôts contre le nombre de trimestres attendus, et ouvrir tout écart.
- **Deux comptes de résultat dans le même communiqué, aux mêmes libellés.** Sirius XM imprime le GAAP puis un tableau « ajusté » d'où sont exclus les règlements juridiques et la rémunération en actions. Prendre la première occurrence d'un libellé y ramène le chiffre ajusté — que §3 interdit (« les résultats ajustés ne servent à aucune dimension »). Vérifier contre le balisage XBRL, qui est toujours GAAP.
- **Espaces insécables à l'intérieur des nombres** : les communiqués écrivent `$3,670\xa0million`, ce qui fait échouer toute regex sur `\d+ million`. Normaliser `[^\S\t]` avant de chercher.
- **Les cellules de tableau contiennent des `<div>`** : couper aux balises de bloc casse les lignes de tableau. D'où deux passes — une pour la prose, une qui ne coupe qu'aux fins de ligne de tableau. Certains rendus (Garmin) vont plus loin et mettent **une valeur par ligne** : extraction positionnelle.
- **Un quatrième trimestre n'est pas toujours publié comme trimestre.** Garmin, Globalstar, AST et Sirius XM impriment une colonne trimestrielle dans leur communiqué annuel ; EchoStar non, et son 10-K ne balise aucun fait de 90 jours clos le 31 décembre. Règle tenue : lire le trimestre imprimé, ne le dériver que si un montant imprimé permet de vérifier la dérivation.
- **`npm test` n'est lancé par aucun workflow.** Le lancer à la main avant chaque PR, et vérifier visuellement, **onglet actif** (les Canvas ne se dessinent pas en arrière-plan).

### Constats à verser au bilan — candidats à une v1.4, pas des correctifs

- **Deux sociétés sur dix portent une « abaissée » due à leur RACHAT** : Globalstar (Amazon, T1 2026) et Iridium (Rocket Lab, T2 2026) suspendent leurs prévisions pendant la transaction. §3 classe le retrait d'une prévision « abaissée » sans distinguer les motifs. Appliqué tel quel, une fois par société ; à discuter pour une v1.4.
- **Un comparatif exceptionnel fabrique deux alertes.** RTX, T3 2024 : le trimestre d'il y a un an portait la charge des poudres métalliques (ventes de 13,5 milliards au lieu de 18, perte d'exploitation). D1 et D4 passent en hausse et la Bascule part avec un solde de +4 ; un trimestre plus tard, la base redevient normale, D1 retombe et une Rechute suit. Les deux alertes viennent du même événement de 2023, pas de 2024. La méthode lit les comparatifs imprimés (précision 8) et n'a pas de règle pour les éléments exceptionnels.
- **Globalstar bat la mesure** : une alerte tous les deux trimestres, cinq changements de régime en douze. CA en gros reconnu par à-coups, marge d'exploitation qui change de signe. Question d'hystérésis des régimes.
- **DEUX SOCIÉTÉS SUR HUIT NE LAISSENT QUE TROIS DIMENSIONS À LA MÉTHODE**, pour des raisons opposées — révisé le 2026-11-24, après vérification des trois cas (c'était « trois sur huit »). **EchoStar** ne donne aucun chiffre prospectif, d'aucune grandeur : vérifié sur les douze dépôts, la récolte est un calendrier de dette et une note comptable (D3 muette). **Garmin** ne contractualise pas sa demande : aucun carnet, aucune commande, aucun compte de clients au balisage ; sa demande se lit en rayon (D2 muette). **Trimble sort de la liste** : son carnet GAAP, écarté à tort parce qu'imprimé arrondi, parle sur cinq lignes. Or une Bascule exige +2 : avec trois dimensions, il faut deux hausses nettes sans aucune baisse. **La méthode reste moins sensible chez les sociétés qui publient peu** — à mesurer au bilan.
- **D2 peut être muette par RÉGULARITÉ, pas seulement par absence.** Les abonnés de Sirius XM s'érodent de −1,4 % à 0 % par an sans jamais accélérer ni ralentir de plus d'un point. Or D2 mesure une croissance DE croissance : sur une série qui décline régulièrement, elle ne bouge jamais. Onze lignes « stable » d'affilée.
- **La méthode n'a aucune règle de périmètre.** La cession de DISH TV fait lire −69 % à D1 pour une raison qui n'est pas la thèse.
- **Ambiguïté D1/D2 relevée le 2026-11-21** : D1 parle du « CA de la thèse », D2 du « CA du trimestre » sans qualificatif. D2 et le garde-fou sont calculés sur les totaux, D1 sur le segment.
- **Le plafond par défaut de §8 ne vaut que pour les ANNONCES, pas pour les comptes.** Relevé le 2026-11-23 après une mise en cause de Flo. Les accords commerciaux d'AST annoncés sans 8-K 1.01 restent au barreau 2 ; mais le 10-K porte « $42.0 million of contract liabilities […] for advance payments received » et une obligation d'achat d'AT&T suspendue à une licence — les deux membres du barreau 3, mot pour mot. Puis la FCC autorise le service commercial au T1 2026 : la condition tombe, barreau 4, **Bascule commerciale**. Un chiffre inscrit au bilan n'est pas une annonce, et le plafond ne le touche pas.

### Deux choix pris faute de réponse, faciles à défaire

La condition de financement (§7) figure à côté de chaque ligne, « non déterminée » par défaut. Seuls les trois drapeaux de calcul ont un emplacement, pas les cinq drapeaux éditoriaux de §10. Le score et la phase de §9 sont écartés — leurs poids sont « un choix raisonné, pas un réglage mesuré ».

---

## Avant ce carnet — faits durables rescapés

- **Plafond de `CLAUDE.md` relevé le 2026-07-30** à 4 500 tokens (~13 500 caractères) : l'ancien seuil de 2 000 était dépassé de 70 % et n'alertait donc plus.
- **Chemin canonique des dépôts depuis le 2026-07-19 : `~/Developer/GitHub/`** (migrés hors iCloud, qui évinçait les fichiers `.git` et provoquait des blocages de git).
- **Identité v2 « chaude » dans `main` depuis le 2026-07-30.** Six couleurs font double emploi, marque **et** donnée : aucun chercher-remplacer global de couleur n'est possible. Détail en §3 de `CLAUDE.md`.
