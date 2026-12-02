# Méthode Inflexion — v1.4, proposition

> **Décisions de Flo, 1er décembre 2026.**
> - **Partie A : validée comme texte.** La v1.4, c'est la v1.3 plus les précisions 9 à 20. Rien d'autre.
> - **Application aux fiches publiques : les cinq ensemble** (Rocket Lab, IonQ, Vertiv, SentinelOne, Oklo), pas Rocket Lab seule. D'abord lire les publications manquantes pour atteindre huit — douze publications : IonQ 2, Vertiv 3, SentinelOne 3, Oklo 4 ; Rocket Lab est déjà lue dans le rejeu. Puis montrer l'avant/après complet. Le tracker public n'est pas touché avant.
> - **Toute alerte datée par cette relecture porte la mention « date établie rétrospectivement le [date] »**, et un journal public des corrections est tenu.
> - **Partie B : inchangée.** Candidats pour une v1.5, rien n'est adopté.
> - **Partie C : retenue pour le prochain protocole**, complétée dans `tracker-protocole-prochain-univers-proposition.md`.
> - **Fiches écrites le 1er décembre 2026** sur `feat/tracker-v1.4-fiches` : avant/après dans `tracker-v1.4-avant-apres.md`, journal public dans `data/tracker/_corrections.json`.
> - **Règle « lecture la moins favorable » : donnée le 1er décembre, retirée par Flo le 2 décembre 2026.** Elle contredisait la section 3 (« la plus neutre »), qui s'applique telle qu'elle est écrite. Le jalon d'Oklo de mars 2025 est relu « maintenue ». **Candidat v1.5** : « en cas d'hésitation, la lecture la moins favorable » — elle modifie une règle existante et peut déplacer des alertes.
> - **Candidat v1.5 ajouté** : le barreau 3 de §8 écrit « prépaiement » sans dire s'il couvre un versement fait au titre d'une lettre d'intention, sans engagement d'achat ferme (Oklo, 25 millions de dollars). Tenu au barreau 2 par la définition écrite, qui ne nomme que le « prépaiement » d'un accord définitif.
> - **Mention « au plus tard »** : quand la première ligne d'une fiche a un solde positif, sa première Bascule s'affiche « au plus tard le [date] ». On ne remonte pas au-delà de huit publications.
> - **Transposée le 2 décembre 2026** sur la même branche : `tracker-methode.md` porte la v1.4 (section 11, précisions 9 à 20 ; section 12, rejeu spatial), le modèle, le générateur public, les pages et les tests suivent. Le rejeu spatial garde `methode_version` 1.3, celle sous laquelle il a été lu ; les deux versions sont lisibles par le validateur. **Ce document n'est plus qu'une archive de travail** : `tracker-methode.md` fait foi.
>
> **Statut d'origine : proposée le 28 novembre 2026, non figée, non appliquée.** La seule source de vérité du calcul reste `tracker-methode.md`, v1.3 figée le 21 novembre 2026. Rien de ce document n'est dans le moteur, dans les fiches ni sur le site tant que Flo ne l'a pas validé, proposition par proposition.
>
> Origine : la lecture de dix-huit sociétés tirées par règle (`tracker-univers-spatial.md`) et son bilan (`tracker-bilan-rejeu-spatial.md`). La v1.3 n'a pas été modifiée pendant ce rejeu ; ce qui suit est ce qu'il a montré.

## Avant de lire : ce que la v1.4 ne peut pas prétendre

**Ces propositions sont écrites en connaissant le résultat du rejeu spatial.** Ce rejeu ne peut donc plus servir de test hors échantillon à la v1.4, exactement comme les sept premiers cas du backtest ne valent pas pour la v1.2. Deux conséquences :

- Les propositions de la **partie A** précisent un texte que la v1.3 laissait ouvert. Elles décrivent la lecture déjà faite dans le rejeu : les adopter ne change aucune de ses alertes.
- Les propositions de la **partie B** changent des alertes. Elles ne devraient être adoptées qu'avec un nouvel univers tiré par règle, lu après qu'elles ont été figées. Aucun effet n'a été mesuré ici, exprès : mesurer chaque variante sur le rejeu et garder la meilleure serait régler la méthode sur ses propres données.

La numérotation continue celle des huit précisions de la v1.3.

## Partie A — Précisions de texte

Aucune ne change une alerte du rejeu spatial. La colonne « Lecture publique » dit si une fiche du tracker public serait touchée.

| N° | Précision proposée | Ce que dit la v1.3 | Cas qui l'a montrée | Lecture publique |
|---|---|---|---|---|
| 9 | **D1 se calcule sur le chiffre d'affaires de la thèse ; D2, D4 et le garde-fou de marge brute sur les totaux de la société.** Un segment n'est retenu comme chiffre d'affaires de la thèse que s'il porte entièrement le récit | D1 parle du « chiffre d'affaires de la thèse », D2 du « chiffre d'affaires du trimestre », sans qualificatif | Iridium, Lockheed Martin (« Space »), Northrop Grumman (« Space Systems ») ; L3Harris et Boeing, segments mixtes, lus sur le total | Centrus (segment LEU) : déjà lue ainsi |
| 10 | **La croissance organique ne remplace la croissance publiée que si elle porte sur le chiffre d'affaires de la thèse.** Elle se calcule sur les montants quand le communiqué imprime un rapprochement ; sinon le pourcentage imprimé sert tel quel | « Si la société publie une croissance organique, c'est elle qu'on prend » | RTX et Trimble, lues d'abord sur la croissance publiée, puis relues ; Northrop Grumman, dont l'organique ne porte que sur le total | Vertiv, à vérifier |
| 11 | **Entre deux pourcentages imprimés arrondis à l'unité**, un écart de deux points ou plus donne le sens, un écart nul donne « stable », un écart d'un point est indécidable : sens « stable » et drapeau « hésitation ». Même raisonnement pour tout montant imprimé arrondi : le sens n'est publié que s'il tient aux deux bornes de l'arrondi | « Les seuils sont stricts », sans règle pour un montant arrondi | Honeywell (six lignes sur douze), Trimble, RTX (carnet au milliard), L3Harris (commandes au dixième de milliard) | aucune |
| 12 | **Un montant arrondi par la société reste un montant ; une borne n'en est pas un.** « Approximately $1.7 billion » se lit, avec son intervalle. « Over $900 million » est non publié | Rien | Trimble (carnet écarté à tort, puis rétabli), Planet Labs, Honeywell (« over $37 billion ») | aucune |
| 13 | **Un rapport trimestriel ou annuel déposé le jour même du communiqué fait partie de la publication** : le carnet qu'il porte est publié sur la ligne, même si le communiqué ne l'imprime pas | Précision 4 : un rapport « sert s'il est déposé au plus tard le jour de la publication » | Trimble, Honeywell, Rocket Lab | **Rocket Lab : la Bascule passerait du 7 août 2025 au 6 mai 2024**, sa fiche devant aussi remonter à février 2024 |
| 14 | **Un quatrième trimestre non imprimé peut se dériver** (exercice moins neuf mois) si la même soustraction redonne au moins un montant trimestriel imprimé dans le même communiqué. Sinon il est non publié | Rien | Northrop Grumman (dérivé, vérifié), EchoStar (non publié, rien à vérifier) | aucune |
| 15 | **Un trou dans la série de l'indicateur de demande donne « non publié » sur la ligne**, sans repli sur un autre indicateur, et sans dérivation depuis un total annuel | « On ne le remplace pas » vise l'arrêt définitif, pas le trou | L3Harris (commandes annuelles seulement aux quatrièmes trimestres) | aucune |
| 16 | **Le plafond du barreau 2 ne vaut que pour les annonces.** Un montant inscrit aux comptes (prépaiement reçu, obligation d'achat) se classe sur l'échelle quel que soit le dépôt d'un 8-K rubrique 1.01 | « Une annonce qui n'a pas donné lieu au dépôt d'un 8-K rubrique 1.01 ne dépasse pas le barreau 2 » | AST SpaceMobile | Oklo, à vérifier |
| 17 | **La prévision principale est celle du chiffre d'affaires, quel que soit le titre du communiqué.** « Raises guidance » pour le résultat ou la trésorerie ne relève pas le statut si la fourchette de ventes baisse | « La prévision principale est la prévision annuelle de chiffre d'affaires » | Northrop Grumman, juillet et octobre 2025 ; L3Harris, avril 2024 | aucune |
| 18 | **Une cadence de production et un jalon de certification ne sont pas une prévision**, hors pré-revenus. Sans prévision chiffrée d'un exercice, D3 est non publié | Le jalon daté vaut « pour un pré-revenus sans prévision chiffrée » | Boeing ; EchoStar et Comcast, sans aucun énoncé chiffré | aucune |
| 19 | **La liste des dépôts se contrôle dans les deux sens.** Une publication de résultats peut être déposée sous une autre rubrique que 2.02 ; un 8-K rubrique 2.02 peut n'être qu'une pré-annonce ou une refonte de segments, sans ligne | Précision 2, pour les pré-annonces seulement | Garmin (rubrique 2.01), Honeywell (sept 8-K 2.02 sans ligne), Boeing | aucune |
| 20 | **Une fiche remonte au moins à huit publications**, ou à la cotation si elle est plus récente | Rien | Rocket Lab : sur sept publications la Bascule tombe quinze mois trop tard ; Centrus : une Rechute invisible sur quatre | **toutes les fiches publiques de moins de huit publications** : IonQ, Vertiv, SentinelOne, Oklo, Rocket Lab |

## Partie B — Vrais choix, qui changent des alertes

Chacun demande une décision de Flo, puis un test hors échantillon. Pour chacun : le problème, deux ou trois options, et celle que je recommande.

### B1. Le périmètre

**Problème.** La v1.3 n'a aucune règle pour une cession, une scission ou une acquisition. Six sociétés du rejeu sur dix-huit en ont connu une : la croissance, le carnet ou la prévision y bougent pour une raison qui n'est pas la thèse (EchoStar, −69 % après la cession de DISH TV ; Comcast, dont la Rechute suit la séparation de Versant ; Honeywell, deux scissions).

- **Option 1 — lire ce que la société rebase elle-même** (recommandée). La prévision se compare à l'ancienne fourchette que le communiqué ramène au nouveau périmètre. Un indicateur séquentiel (carnet, clients) est non publié sur la seule ligne de rupture quand aucun précédent comparable n'est imprimé. Si la société n'imprime ni croissance organique ni comparatif retraité, D1 est non publié sur les quatre lignes qui suivent l'opération, et la ligne porte un drapeau « périmètre ». C'est la lecture retenue pour Honeywell.
- **Option 2 — tout lire tel quel**, et laisser le lecteur juger, avec le seul drapeau « périmètre ». Aucune dimension ne se tait, mais des alertes continuent de naître d'une opération de portefeuille.
- **Option 3 — fixer un seuil** : la règle de l'option 1 ne joue que si l'opération pèse plus de 10 % du chiffre d'affaires. Plus juste, mais demande un chiffre que les sociétés ne donnent pas toujours.

### B2. Les éléments exceptionnels dans la marge

**Problème.** Une charge ponctuelle fait baisser D4, puis la fait remonter un an plus tard, quand le trimestre sert de comparatif. Quatre sociétés sur dix-huit (RTX, Lockheed Martin, Northrop Grumman, Boeing). La v1.3 interdit les résultats ajustés, à raison.

- **Option 1 — un drapeau, sans toucher au sens** (recommandée). Quand le communiqué chiffre lui-même une charge ou un gain qui déplace la marge de plus de deux points, la ligne porte le drapeau « élément exceptionnel », ce trimestre-là et un an plus tard. Le sens reste GAAP. On garde la règle « aucun résultat ajusté » et on dit au lecteur pourquoi la marge bouge.
- **Option 2 — neutraliser l'écho** : D4 est « stable » sur la ligne dont le comparatif porte un élément exceptionnel déjà signalé. Supprime la fausse hausse, garde la vraie baisse.
- **Option 3 — exclure l'élément du calcul.** Revient à introduire un résultat ajusté dans la méthode. Déconseillée.

### B3. Le retrait d'une prévision pour cause de rachat

**Problème.** Une société visée par une offre suspend ses prévisions (Globalstar, Iridium). La v1.3 classe tout retrait « abaissée ».

- **Option 1 — « non publié »** quand le communiqué donne l'offre pour motif du retrait (recommandée). Une prévision suspendue par une procédure n'est pas une prévision revue en baisse.
- **Option 2 — garder « abaissée »**, une fois, comme aujourd'hui.

### B4. Les régimes qui battent la mesure

**Problème.** Globalstar reçoit six alertes en douze publications : chiffre d'affaires reconnu par à-coups, marge qui change de signe. Un régime s'ouvre et se ferme tous les deux trimestres.

- **Option 1 — un délai de carence** : après la fermeture d'un régime, aucune alerte du sens opposé pendant deux publications.
- **Option 2 — une alerte confirmée** : le seuil doit être tenu deux publications de suite. Retarde toutes les alertes d'un trimestre.
- **Option 3 — ne rien changer, et le dire** (recommandée pour l'instant) : un seul cas sur dix-huit, et les deux premières options retardent ou suppriment aussi de bonnes alertes. À rouvrir si un second univers montre le même défaut.

### B5. La demande qui s'érode sans à-coup

**Problème.** D2 mesure une variation de croissance. Des abonnés qui reculent de 1 % par an, régulièrement, la laissent « stable » pendant des années (Sirius XM, onze lignes ; Comcast, huit).

- **Option 1 — une règle de niveau** : quand l'indicateur recule sur un an trois publications de suite, D2 est « baisse », quelle que soit la variation.
- **Option 2 — ne rien changer** (recommandée pour l'instant) : la méthode lit des inflexions, pas des niveaux, et une règle de niveau en ferait un autre outil. Le constat mérite une mention sur la page de méthode.

### B6. Les sociétés qui ne laissent que deux ou trois dimensions

**Problème.** Sans prévision (EchoStar, Comcast, Boeing) ou sans indicateur de demande (Garmin), le solde va de −3 à +3, voire de −2 à +2. Une Rechute part alors sur deux baisses, sans que rien ne puisse la contredire.

- **Option 1 — un plancher** : aucune alerte quand moins de trois dimensions sont publiées sur la ligne (recommandée). Aurait retenu la Rechute de Comcast, partie sur deux dimensions — constat fait après coup, donc sans valeur de preuve. Ne change rien à celle de L3Harris, qui a trois dimensions publiées.
- **Option 2 — un drapeau « lecture étroite »**, sans toucher aux alertes.

## Partie C — Le domaine d'application : une règle d'éligibilité pour le prochain protocole

**Ce que la v1.4 disait jusqu'ici.** Rien qui tienne lieu de règle. La précision 9 dit *comment lire* une société dont la thèse n'est qu'une partie (D1 sur le segment, le reste sur les totaux). B1 traite des cessions et des scissions. Le bilan constate que les succès sont tous des sociétés purement spatiales. Aucun des trois ne dit **quelles sociétés la méthode a le droit de juger**.

**Ce que cette règle n'est pas.** Elle est écrite en connaissant le résultat du rejeu spatial : elle n'y est donc pas appliquée, et son effet n'y est pas mesuré, exprès. Recompter le rejeu sur les seules sociétés éligibles donnerait un chiffre flatteur et sans valeur. Elle s'écrit dans le protocole du **prochain** univers, avant le tirage ; c'est lui qui la testera.

**Proposition (option 1, recommandée) — un critère lu dans un document daté d'avant le tirage.**

1. **Le document.** Le dernier rapport annuel (10-K ou équivalent) déposé au plus tard à la date de composition de l'univers. Rien de postérieur n'est lu pour décider de l'éligibilité.
2. **Le critère.** Une société est éligible dans l'un de ces deux cas :
   - elle ne publie **qu'un seul segment**, et la description de son activité (rubrique 1 du rapport) est la thèse de l'univers ;
   - elle publie plusieurs segments, et ceux qui portent **entièrement** la thèse (au sens de la précision 9) font **plus de la moitié** du chiffre d'affaires de l'exercice.
3. **Le pré-revenus.** Sans chiffre d'affaires, seul le premier cas vaut : une activité unique, qui est la thèse.
4. **L'absence de mesure.** Une société dont le rapport ne permet pas de chiffrer la part de la thèse (aucun segment qui la porte entièrement) est **non éligible**. On ne l'estime pas.
5. **Jugée une fois.** L'éligibilité se décide à la date de composition et ne se révise pas pendant la lecture, même si la société cède ou acquiert une activité ensuite (c'est alors B1 qui s'applique).
6. **Tout est publié.** Le protocole liste, avant la première lecture, chaque société de l'univers avec son verdict, le chiffre et l'adresse du rapport. Les non-éligibles restent visibles, avec leur motif.

Le seuil d'une moitié est une **convention** (« l'essentiel de l'activité »), pas une mesure : aucun autre seuil n'a été essayé.

**Les autres options.**

- **Option 2 — ne rien exclure, mais annoncer deux strates.** Toutes les sociétés sont lues ; le protocole fixe d'avance que le bilan est rendu séparément pour les éligibles et pour les autres. C'est le seul moyen de *vérifier* que la méthode lit moins bien un conglomérat, au lieu de le tenir pour acquis sur un seul rejeu. Coût : la lecture de tout l'univers.
- **Option 3 — un seuil plus haut** (les trois quarts, par exemple). Plus proche du « pur », mais écarte davantage de sociétés et réduit un échantillon déjà petit.

**Ma recommandation.** L'option 1 comme règle, et l'option 2 si le temps de lecture le permet : la règle dit où la méthode s'applique, la seconde strate dit si la règle a raison.

**Ce que cela oblige à écrire sur le site, quelle que soit l'option.** Que la méthode se donne un domaine : les sociétés dont la thèse fait l'essentiel de l'activité. Et que les fiches du tracker public y soient soumises comme les autres, avec le même document daté.

## La couche « lecture de marché » : ce que la v1.4 y changerait

La couche est hors du protocole de test, et aucune de ces propositions ne touche à ses seuils ni à sa grille. Mais elle **lit la dernière alerte émise par le moteur** (`marcheAlerteDeReference`), et rien d'autre du tracker. Tout ce qui déplace, supprime ou ajoute la dernière alerte d'une fiche publique peut donc changer son étiquette ; ce qui ne change que la date d'une alerte de même famille ne change que la note d'ancienneté.

État au 28 novembre 2026 (instantané du 26 novembre), et effet de la partie A :

| Société | Publications | Dernière alerte | Étiquette aujourd'hui | Effet de la partie A |
|---|---:|---|---|---|
| Centrus Energy | 8 | Signal faible, 2026-05-05 | À surveiller | **Aucun.** Huit publications : la précision 20 ne la touche pas |
| Rocket Lab | 7 | Bascule, 2025-08-07 | Sans lecture tranchée | **Étiquette inchangée**, calculée sur la fiche de rejeu (précisions 13 et 20) : la dernière alerte devient la Bascule du 2024-05-06. Seule la note change : « il y a 10 publications » au lieu de 5 |
| IonQ | 6 | Bascule, 2025-11-05 | Sans lecture tranchée | **Inconnu** tant que les publications antérieures ne sont pas lues (précision 20) |
| Vertiv | 5 | Bascule, 2026-04-22 | Sans lecture tranchée | **Inconnu** : précision 20, et précision 10 (croissance organique) à vérifier |
| SentinelOne | 5 | Bascule, 2025-12-04 | Asymétrie favorable | **Inconnu** (précision 20). C'est la seule étiquette tranchée : elle ne tient que si la dernière alerte reste une Bascule |
| Oklo | 4 | aucune | Sans alerte | **Inconnu** : précision 20, et précision 16 (plafond du barreau 2) à vérifier |
| Agility Robotics | 0 | aucune | Sans alerte | Aucun |

**Pourquoi « inconnu » et non « inchangé ».** Remonter une fiche ajoute des lignes anciennes, et une ligne ancienne peut ouvrir plus tôt un régime : l'alerte aujourd'hui affichée n'est alors plus réémise. C'est ce qui arrive à Rocket Lab, dont la Bascule d'août 2025 disparaît au profit de celle de mai 2024. Une Rechute intercalée changerait, elle, la famille de la dernière alerte, donc l'étiquette. Rien de cela ne se devine : il faut lire les publications.

**La partie B** change des alertes par construction ; son effet sur les étiquettes est à mesurer fiche par fiche, après décision.

## Ce que le bilan demande d'écrire, sans rien changer au calcul

- **La Bascule ne trie pas, et le rejeu le confirme** : six gagnantes sur sept en ont reçu une, huit des onze autres aussi ; six Bascules mesurables sur quatorze battent à la fois le marché et le secteur. La section 12 ne portait que le backtest choisi ; elle doit porter les deux.
- **La Rechute n'est plus « le signal le plus fiable »** sur ce rejeu : trois confirmées sur six. La phrase de la section 12 est à nuancer.
- **Le Signal faible** : un succès sur dix. À dire.
- **La méthode lit mieux une société portée tout entière par sa thèse** qu'un conglomérat : tous les succès du rejeu sont des sociétés purement spatiales.

## Où transposer, une fois la v1.4 validée

Rien de cette liste n'est fait. L'ordre compte : le texte d'abord, le code ensuite, les pages en dernier.

1. `docs/tracker-methode.md` : statut, sections 2 à 8 selon les propositions retenues, section 11 (les précisions 9 et suivantes, avec la même table), section 12 (bilan du rejeu).
2. `scripts/lib/tracker-sens.mjs` et ses tests (`test/tracker-sens.test.mjs`) : précisions 10, 11, 13 et 15 ; options B1, B3 et B6 si elles sont retenues.
3. `tracker-modele.js` : `TRACKER_METHODE.version`, et le moteur seulement si B4 ou B6 est retenue. Les trois suites de référence de la section 13 (`test/tracker-moteur.test.mjs`) doivent alors être rejouées.
4. Les générateurs : `scripts/tracker-collecte-2026-11-21.mjs` (précisions 13 et 20 : Rocket Lab et les fiches courtes) et `scripts/tracker-rejeu-spatial.mjs` (`methode_version`).
5. `data/tracker/README.md` et `CLAUDE.md` : la version.
6. `methode.html` : le statut, les « huit précisions » qui deviennent plus nombreuses, la bande du backtest ; `index.html` (bande backtest) ; `entreprise.html` et `marche.html`, qui citent la version.
7. `test/tracker-coquilles.test.mjs` : il vérifie la version « 1.3 », le nombre de précisions et les mentions de `methode.html` — à mettre à jour en même temps que les pages.
8. La couche « lecture de marché », dès qu'une fiche publique change : `node scripts/marche/figer-reference-tracker.mjs` pour refiger `test/fixtures/marche/tracker-reference.json` (le script le prévoit pour une correction du tracker lui-même, jamais pour faire passer un test de la couche) ; `data/marche/README.md`, qui cite la v1.3 et « la Bascule de Rocket Lab d'août 2025 » ; `marche.html` et l'en-tête de `lecture-marche-config.js`, qui citent la version ; la section `#lecture-marche` de `methode.html`.
9. Le prochain protocole d'univers : la règle d'éligibilité de la partie C, écrite avant le tirage.

**Ce qui ne dépend pas de la v1.4** : le bilan du rejeu, repris dans `methode.html#rejeu` ; et la correction de la fiche publique de Rocket Lab, qui relève déjà de la précision 4 de la v1.3 — non faite.
