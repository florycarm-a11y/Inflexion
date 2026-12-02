# Protocole du prochain univers — proposition

> **Statut : proposition du 1er décembre 2026, complétée le même jour après deux décisions de Flo (contrôle, asymétrie des seuils). Rien n'est tiré, rien n'est lu, aucun fonds ni aucun thème n'est choisi.** Ce document fixe les règles ; il devra être figé, daté et publié **avant** la composition de l'univers. Il reprend la partie C de `tracker-methode-v1.4-proposition.md`, retenue par Flo, et ses trois ajouts.
>
> Méthode lue : la v1.4 (v1.3 plus les précisions 9 à 20), figée avant le tirage. La partie B n'est pas adoptée.
>
> Ce protocole est écrit en connaissant le résultat du rejeu spatial. Ce rejeu ne sert ici qu'à **dimensionner** (combien de Bascules attendre par société), jamais à choisir un seuil qui l'arrangerait : aucun des chiffres ci-dessous n'a été essayé sur lui.

## 0. Le choix des thèmes et de la date : une règle, pas un choix

**Le risque.** Choisir à la main un thème, c'est choisir un secteur dont on connaît déjà le parcours. La règle ci-dessous retire ce choix à Flo comme au lecteur.

1. **La liste de départ : la SEC seule** (source A, retenue par Flo le 1er décembre 2026, vérifiée le 2 décembre). La SEC publie chaque année la liste des séries de fonds enregistrées (« Investment Company Series and Class Information », un fichier par an depuis 2010). La liste de départ est **l'union des fichiers annuels**, de l'année de la plus ancienne date candidate à la dernière : un fonds fermé depuis y figure, puisqu'il était dans le fichier de son vivant.

   **Ce qui a été vérifié sur deux cas connus, sans rien tirer :**

   | Contrôle | Procure Space ETF (UFO), vivant | VanEck Vectors Coal ETF (KOL), fermé fin 2020 |
   |---|---|---|
   | Présent dans les fichiers annuels | 2019 à 2022 (série S000061584) | 2019 à 2022 (série S000020424) : il y reste deux ans après sa fermeture |
   | Rapports N-PORT publics, par série | 26, de juin 2020 à septembre 2026 | 5, de novembre 2019 à novembre 2020 |
   | Composition lisible | Oui : 33 lignes au 31 janvier 2024 — celle du rejeu spatial | Oui : 27 lignes au 30 septembre 2020, dernier rapport avant fermeture |
   | Périodes publiques | Fin janvier, avril, juillet, octobre (exercice clos le 31 octobre) | Fin mars, juin, septembre (exercice clos le 31 décembre) |

   **Trois réserves que la vérification a montrées.**
   - Le fichier ne dit pas qu'un fonds est un ETF, ni quel est son thème : seuls le nom de la série et son symbole le laissent lire. C'est la règle de mots-clés qui fait le tri.
   - Les fichiers changent de nom d'une année à l'autre ; ceux de 2019 à 2022 ont été téléchargés, l'adresse de ceux de 2024 à 2026 reste à relever sur la page de la SEC.
   - UFO n'a aucun rapport N-PORT avant celui d'avril 2020 : les petits émetteurs n'y ont été tenus qu'à partir de 2020. D'où la première date candidate, ci-dessous.

   **L'ordre des opérations, sans exception.**
   1. La **règle de mots-clés** (mots retenus, mots exclus, appliqués au nom de la série) est écrite et **committée avant** d'ouvrir un seul fichier annuel pour la filtrer.
   2. Le filtre s'exécute par un script committé avec elle ; la **liste complète des fonds retenus est publiée avant le tirage**, fonds fermés compris, avec pour chacun l'identifiant de série et la date de son rapport retenu.
   3. La règle ne se retouche pas après avoir vu la liste. Si elle retient un fonds manifestement hors sujet, il reste dans la liste et le motif est noté.

   Les sources B (classement d'éditeur) et C (base académique) ne sont pas retenues : leur accès est payant ou réservé, et un tiers ne pourrait pas refaire le tirage.
2. **Les dates candidates.** Le 31 janvier de chaque année, **de 2021** à la dernière année qui laisse trente-six mois avant le jour de la mesure. Pas 2020 : les rapports N-PORT n'existent pas encore pour tous les fonds à cette date. **La composition retenue est celle du rapport N-PORT public dont la fin de période est la plus proche du 31 janvier**, avant ou après ; à égalité, le plus ancien. Un fonds dont les trimestres finissent en janvier a son rapport du 31 janvier ; un fonds calé sur l'année civile a celui du 31 décembre. L'écart ne dépasse jamais un mois et demi. **La date de composition est donc propre à chaque fonds** : la lecture commence au lendemain de cette date, et le fonds doit exister à cette date. Un fonds sans rapport public à moins de quarante-six jours du 31 janvier n'est pas candidat pour cette année-là.
   **Un rapport dont la composition ne se lit pas** (dépôt vide, tronqué, ou dont les lignes de portefeuille ne s'extraient pas — un cas sur cinq lors de la vérification du fonds charbon) : on prend le rapport public **suivant le plus proche** du 31 janvier, dans la même limite de quarante-six jours. À défaut, le fonds est **écarté pour cette date et consigné**, avec l'identifiant du dépôt et le motif. On ne reconstitue jamais une composition à partir d'une autre source.
3. **Deux strates de couples (thème, date).**
   - **Strate « baisse »** : les couples où le fonds a rendu moins de zéro sur les vingt-quatre mois qui suivent la date.
   - **Strate « autre »** : tous les autres.
   Le rendement du fonds est le **seul** chiffre de marché consulté avant le tirage, et il ne sert qu'à ce classement.
4. **Le tirage.** Au hasard, avec une graine publique que personne ne choisit : la clôture du S&P 500 d'une séance **postérieure** à la publication du protocole, nommée dans celui-ci. La liste triée des couples, la graine et le script sont publiés : n'importe qui peut refaire le tirage.
5. **L'ordre.** On tire d'abord **un couple dans la strate « baisse »**, puis dans la strate « autre », en alternant, jusqu'à atteindre la taille minimale de la section 3. Un même thème ne peut être tiré qu'une fois.
6. **Ce qui est écarté d'avance** : le spatial au 31 janvier 2024, déjà lu. Une société déjà lue ailleurs (backtest, rejeu spatial, tracker public) reste listée mais ne compte pas dans la mesure : elle a servi à écrire la méthode.
7. **Un couple tiré ne se remplace pas**, sauf si sa composition datée est introuvable ; le motif est alors publié et l'on tire le suivant.

Le verdict de la section 4 porte sur l'ensemble. Le résultat de la strate « baisse » est rendu à part, en colonne secondaire : elle sera trop petite pour un verdict propre.

**Deux limites à écrire au protocole.** La règle protège le *choix* des thèmes, pas la *lecture* : le lecteur connaît l'histoire récente des marchés, et seule la fixité des règles l'empêche d'en tenir compte. Et la strate « baisse » est sélectionnée sur le rendement du fonds, donc du témoin : les sociétés y ont plus de mal à battre le S&P 500 et plus de facilité à battre leur secteur. C'est voulu — c'est le cas que le rejeu spatial ne couvrait pas.

## 1. La thèse, en une phrase écrite d'avance

Chaque thème de l'univers a **une phrase**, écrite et publiée avant la liste des sociétés. Elle dit de quoi la société doit vivre. Exemple de forme, sans valeur de choix : « La société tire son chiffre d'affaires de la construction, du lancement ou de l'exploitation d'engins spatiaux. »

- La phrase ne se retouche pas après le tirage.
- **En cas de doute sur « son activité est la thèse », la société est non éligible.** Le doute se tranche contre l'éligibilité, jamais pour.

## 2. L'univers et l'éligibilité

**L'univers** : la composition d'un fonds indiciel thématique à une date passée, prise telle quelle. Le fonds, la date et l'adresse du document de composition sont écrits au protocole.

**L'éligibilité** se lit dans le dernier rapport annuel déposé au plus tard à la date de composition. Rien de postérieur n'est lu pour en décider.

1. La société est éligible si elle ne publie **qu'un seul segment** et que la description de son activité (rubrique 1) correspond à la phrase de la thèse ;
2. ou si les segments qui portent **entièrement** la thèse (précision 9) font **plus de la moitié** du chiffre d'affaires de l'exercice.
3. Pré-revenus : seul le premier cas vaut.
4. Part non chiffrable dans le rapport : non éligible. On n'estime pas.
5. Jugée une fois, à la date de composition ; aucune révision pendant la lecture.
6. Avant la première lecture, le protocole publie chaque société avec son verdict, le chiffre, et l'adresse du rapport. Les non-éligibles restent listées, avec leur motif.

Le seuil d'une moitié est une convention.

## 3. La taille minimale

**Proposition : au moins 32 sociétés éligibles, pour au moins 25 Bascules mesurables attendues. En dessous, on élargit l'univers à un autre thème au lieu de lancer la lecture.**

**Pourquoi 25 Bascules.** Un taux de réussite mesuré sur *n* cas porte une incertitude d'environ ±1,96 × √(0,25 / *n*) autour de 50 % :

| Bascules mesurables | Incertitude sur le taux |
|---:|---:|
| 14 (rejeu spatial) | ± 26 points |
| 20 | ± 22 points |
| 25 | ± 20 points |
| 30 | ± 18 points |
| 50 | ± 14 points |

À quatorze cas, on ne distingue pas 43 % de 69 %. À vingt-cinq, un écart de vingt points commence à se voir. Aller à cinquante ne gagne que six points de précision pour le double de lecture : le rendement décroît vite. Vingt-cinq est le plus petit nombre où le seuil de conclusion de la section 4 (vingt points) a un sens.

Ce calcul est **optimiste** : il suppose des Bascules indépendantes, alors que plusieurs viennent de la même société et toutes du même marché. La vraie incertitude est plus large. C'est une raison de ne pas descendre sous vingt-cinq, pas d'y voir une garantie.

**Pourquoi 32 sociétés.** On ne connaît pas le nombre de Bascules avant de lire. Seule base disponible : le rejeu spatial a donné 14 Bascules mesurables pour 18 sociétés, soit 0,78 par société. 25 ÷ 0,78 = 32. C'est une **hypothèse de planification** : rien ne dit que des sociétés éligibles émettent des Bascules au même rythme.

**Conditions qui vont avec.**

- **La fenêtre de lecture** : la date de composition précède d'au moins trente-six mois le jour de la mesure, pour que les alertes des vingt-quatre premiers mois aient leur fenêtre de douze mois close. Le rythme de 0,78 a été observé sur une fenêtre de cette longueur.
- **Élargir** veut dire ajouter un thème entier (sa phrase, son fonds, sa date, son témoin sectoriel), décidé avant toute lecture. On n'ajoute jamais des sociétés une à une.
- **Garde-fou après lecture** : si, lecture faite, il y a moins de 20 Bascules mesurables, le bilan est déclaré **non concluant** d'office, quel que soit l'écart. On n'élargit pas après avoir vu des alertes.
- **Coût** : 32 sociétés sur trois ans font environ 380 publications, contre 209 pour le rejeu spatial.

## 4. La comparaison, et la conclusion

**Le critère de succès d'une alerte** ne change pas : rendement total à douze mois supérieur à celui du S&P 500 **et** à celui du témoin sectoriel du thème, la société jugée en étant exclue.

**Le taux des Bascules (T)** : la part des Bascules mesurables qui satisfont ce critère.

**Le taux du contrôle (C)** : pour chaque Bascule mesurable, on prend les sociétés éligibles du même thème **qui ne sont pas en régime de bascule à cette date**, et on leur applique le même critère sur la **même fenêtre** de douze mois. C est la moyenne, sur les Bascules, de la part de ces sociétés qui le satisfont. Chaque Bascule pèse autant.

> **Décidé par Flo le 1er décembre 2026.** Le contrôle est « pas en régime de bascule à la date de l'alerte » : c'est connu ce jour-là. L'autre lecture — les sociétés sans aucune Bascule sur toute la période — reste en colonne secondaire, parce qu'elle est choisie avec une information postérieure.

### Quand peu de sociétés sont hors régime à une date

Une part calculée sur deux sociétés ne vaut rien : chacune y pèse cinquante points. D'où un effectif minimum et un ordre de repli, fixés d'avance.

1. **Effectif minimum : cinq sociétés de contrôle** pour une Bascule. À cinq, une société pèse vingt points sur cette date ; c'est grossier, mais C est une moyenne sur au moins vingt dates. Convention, non mesurée.
2. **Premier repli — regrouper les thèmes.** S'il y a moins de cinq sociétés hors régime dans le thème à cette date, on prend toutes les sociétés éligibles hors régime de l'univers à cette date, tous thèmes confondus. Chacune reste jugée contre le témoin de **son** thème.
3. **En dessous, même regroupé : la Bascule est « sans contrôle ».** Elle reste comptée dans le taux T publié. Mais l'écart E se calcule sur les seules Bascules qui ont un contrôle, des deux côtés : T′ − C.
4. **Si les Bascules avec contrôle sont moins de vingt, le bilan est non concluant**, comme pour le garde-fou de la section 3.
5. Le bilan publie, pour chaque Bascule, l'effectif de son contrôle et le niveau de repli employé.

La société qui reçoit la Bascule n'est jamais dans son propre contrôle. Une société de contrôle dont le cours manque sur la fenêtre est retirée de l'effectif, pas comptée comme un échec.

**L'écart** : E = T − C, en points.

| Verdict | Condition, fixée d'avance | Ce que le site peut écrire |
|---|---|---|
| **Favorable** | E ≥ +20 points | Que sur cet univers, les Bascules ont réussi plus souvent que les sociétés comparables sans Bascule, avec les deux taux |
| **Défavorable** | E ≤ 0 | Que la Bascule n'a pas fait mieux qu'une société comparable sans Bascule |
| **Non concluant** | 0 < E < +20 points, ou moins de 20 Bascules mesurables | Les deux taux, et que l'écart ne permet pas de conclure |

- **Pourquoi vingt points** : c'est l'incertitude du taux à vingt-cinq cas. Un écart plus petit ne se distingue pas du hasard.
- **Pourquoi l'asymétrie** (zéro d'un côté, vingt de l'autre) : la charge de la preuve pèse sur la méthode. Un écart nul ou négatif ne prouve pas que la Bascule nuit ; il suffit à lui retirer le droit de dire qu'elle aide. **Gardée par Flo le 1er décembre 2026.**
- Aucun test statistique n'est choisi après coup. Les seuils sont ceux-ci, quel que soit le résultat.
- **Colonnes secondaires, jamais des titres** : le taux contre le seul S&P 500 ; le contrôle « sans aucune Bascule sur la période » ; le rappel (sociétés gagnantes ayant reçu une Bascule) ; Rechutes et Signaux faibles, mesurés comme dans le rejeu spatial, sans verdict.

### La colonne « première Bascule par société »

Plusieurs Bascules d'une même société ne sont pas indépendantes : Globalstar en compte deux dans les six succès du rejeu spatial. Le bilan porte donc une seconde mesure, **E₁**, calculée exactement comme E mais en ne gardant que la première Bascule mesurable de chaque société.

> La règle :
>
> - E₁ ne peut jamais **améliorer** un verdict.
> - **Si elle contredit le verdict principal, celui-ci devient « non concluant ».** Contredire veut dire : verdict principal favorable alors que E₁ ≤ 0 ; ou verdict principal défavorable alors que E₁ ≥ +20 points.
> - Entre les deux, E₁ est publiée à côté de E, sans effet.
> - Aucun effectif minimum propre : E₁ porte sur moins de cas que E, elle sert de garde-fou, pas de mesure.
>
> **Confirmé par Flo le 1er décembre 2026.**

### Les Bascules « au plus tard »

La première ligne d'une fiche n'émet jamais d'alerte. Quand elle a déjà un solde positif, un régime de bascule a pu s'ouvrir avant le début de la fiche : la première Bascule lue n'est alors qu'une borne, « au plus tard le [date] ». La réserve tombe si deux soldes de suite inférieurs ou égaux à zéro, ou une Rechute, précèdent cette Bascule — un régime ouvert avant se serait fermé.

- Ces Bascules sont **signalées une à une dans le bilan**.
- Elles comptent dans T et dans E, comme les autres.
- Une **colonne secondaire** refait le calcul **sans elles**. Elle n'a pas d'effet sur le verdict.

À titre d'ordre de grandeur, cinq des dix-huit fiches du rejeu spatial sont dans ce cas : Garmin, L3Harris, Planet Labs, Rocket Lab et RTX.

## 5. La seconde strate, facultative

Les non-éligibles ne sont lues que si cela **ne réduit pas la première strate** : les 32 sociétés éligibles sont lues d'abord, en entier. Si elles le sont, le bilan des non-éligibles est rendu à part, avec la même comparaison, et sans verdict s'il compte moins de 20 Bascules mesurables.

## 6. Ce qui est figé avant le tirage

La version de la méthode · la source de la liste des fonds, les dates candidates, la séance de la graine et le script de tirage · la ou les phrases de thèse · les règles d'éligibilité · les seuils 32, 25 et 20 · la définition du contrôle, son effectif minimum de cinq et ses replis · les seuils de verdict et le rôle de E₁ · l'engagement de publier le bilan, même mauvais, même non concluant.

## 7. Ce qui reste ouvert

1. La règle de mots-clés (section 0) : à écrire et committer avant d'ouvrir la liste. Elle n'est pas écrite ici, et ne le sera qu'après la décision de Flo de lancer ou non ce protocole.
2. L'adresse des fichiers annuels de 2024 à 2026, à relever sur la page de la SEC.
3. L'ordre des opérations de la section 0 : les phrases de thèse ne peuvent être écrites qu'une fois les thèmes tirés, mais avant d'ouvrir la moindre composition.
4. Un ou plusieurs lecteurs : le rejeu spatial n'en avait qu'un, et c'est une de ses limites.
5. La source des cours, et la réserve sur les conditions d'utilisation du Nasdaq.
