# Bilan du rejeu — univers spatial tiré par règle

> **Écrit le 28 novembre 2026.** Repris sur le site dans `methode.html#rejeu` (titre, phrase « Ce que le site peut en dire », tableau des trente alertes, limites) ; les dix-huit fiches, elles, ne sont pas au tracker public. Bilan du rejeu enregistré le 22 novembre 2026 dans `tracker-univers-spatial.md`. Le protocole s'engageait à le publier « même s'il est mauvais ». Il décrit des publications passées et ne constitue pas un conseil en investissement.
>
> Tout se recalcule : `node scripts/tracker-rejeu-spatial.mjs` engendre les fiches, `node scripts/rejeu/bilan.mjs` mesure les alertes. Les rendements sont dans `data/rejeu-spatial/bilan.json`, cours arrêtés au 27 novembre 2026.

## Ce qui a été fait

Dix-huit sociétés, tirées de la composition du fonds Procure Space (UFO) au 31 janvier 2024. Dix-huit fiches dans `data/rejeu-spatial/` (209 publications lues, du 1er février 2024 à novembre 2026). Rocket Lab, seule société de l'univers déjà au tracker public, a ici sa propre fiche de rejeu sur douze publications : la fiche publique ne commençait qu'en mai 2025. Méthode v1.3, figée, non modifiée pendant la lecture.

**Quarante alertes** : 19 Bascules (dont une Bascule commerciale), 10 Rechutes, 11 Signaux faibles. Une seule société n'en reçoit aucune : Virgin Galactic.

## La mesure, fixée d'avance

Une alerte est un **succès** si le rendement total sur douze mois à compter de sa date de publication dépasse celui du S&P 500 **et** celui du témoin sectoriel (UFO, la société jugée en étant exclue). Pour une Rechute, le sens est inversé. Une alerte dont la fenêtre de douze mois n'est pas close est **non mesurable**, et comptée comme telle.

Cours : clôtures quotidiennes ajustées de Yahoo Finance, comme pour le backtest d'origine ; cours du jour de l'alerte, cours douze mois plus tard. S&P 500 : indice de rendement total.

## Résultat

| Alerte | Émises | Mesurables | Conformes au critère du protocole | Contre le seul S&P 500 |
|---|---:|---:|---:|---:|
| Bascule | 19 | 14 | **6 succès** (43 %) | 12 au-dessus |
| Rechute | 10 | 6 | **3 confirmées** (50 %) | 3 en dessous |
| Signal faible | 11 | 10 | **1 succès** | — |

Dix alertes sur quarante ne sont pas mesurables : toutes celles émises depuis décembre 2025, dont quatre Bascules et une Bascule commerciale.

**Rappel.** Sept sociétés sur dix-huit battent les deux repères sur toute la période (1er février 2024 – 27 novembre 2026). Six ont reçu une Bascule ; la septième, EchoStar, n'en a reçu aucune. Mais huit des onze autres en ont reçu une aussi.

### Ce que ces chiffres disent

- **La Bascule ne trie pas.** Elle apparaît chez six gagnantes sur sept et chez huit perdantes sur onze. C'est le constat du backtest d'origine (cinq succès sur cinq, trois échecs sur cinq), retrouvé sur un univers que personne n'a choisi.
- **Sa précision est inférieure à une chance sur deux** : six Bascules mesurables sur quatorze satisfont le critère.
- **Le témoin décide de presque tout.** Sur la période, UFO fait bien mieux que le S&P 500 : son rendement à douze mois va de +43 % à +153 % selon la date de départ. Douze Bascules sur quatorze battent le S&P 500 ; six seulement battent aussi le secteur. Dans un secteur qui monte en bloc, une alerte ne se distingue que par rapport à lui — c'est la raison d'être du témoin.
- **Les six succès sont des sociétés purement spatiales** (Globalstar deux fois, Viasat, Planet Labs, Rocket Lab, Sirius XM). **Aucune Bascule d'un conglomérat ne réussit** (Garmin deux fois, RTX deux fois, L3Harris, Trimble, Boeing, Lockheed Martin). Le protocole l'avait annoncé : « si la méthode produit des Bascules sur [un conglomérat], c'est un résultat sur la méthode ».
- **La Rechute ne se confirme qu'une fois sur deux** (Globalstar, Sirius XM, Iridium ; pas Trimble, Boeing, ni la Rechute de Globalstar de mai 2025, suivie de +307 %). Le backtest d'origine la donnait pour le signal le plus fiable (six sur huit) : ce rejeu ne le retrouve pas, sur six cas.
- **Le Signal faible ne vaut rien ici** : un succès sur dix.

## Les alertes, une par une

Rendements à douze mois. « Témoin » = UFO hors la société.

| Société | Alerte | Date | Société | S&P 500 | Témoin | Verdict |
|---|---|---|---:|---:|---:|---|
| Garmin | Bascule | 2024-05-01 | +16,1 % | +13,2 % | +49,2 % | échec |
| Trimble | Rechute | 2024-05-03 | +14,6 % | +11,7 % | +50,7 % | non confirmée |
| Rocket Lab | Bascule | 2024-05-06 | +451,0 % | +9,7 % | +25,0 % | succès |
| Globalstar | Rechute | 2024-05-08 | +5,2 % | +10,7 % | +53,5 % | confirmée |
| Lockheed Martin | Signal faible | 2024-07-23 | −14,1 % | +16,0 % | +88,3 % | échec |
| Honeywell | Signal faible | 2024-07-25 | +13,1 % | +19,9 % | +80,7 % | échec |
| Northrop Grumman | Signal faible | 2024-07-25 | +23,2 % | +19,9 % | +80,4 % | échec |
| Boeing | Rechute | 2024-07-31 | +16,4 % | +16,3 % | +69,4 % | non confirmée |
| Trimble | Signal faible | 2024-08-06 | +63,3 % | +22,7 % | +92,2 % | échec |
| Globalstar | Signal faible | 2024-08-08 | +58,2 % | +21,7 % | +77,9 % | échec |
| EchoStar | Signal faible | 2024-08-09 | +64,0 % | +20,9 % | +78,2 % | échec |
| RTX | Bascule | 2024-10-22 | +44,6 % | +16,0 % | +95,8 % | échec |
| Lockheed Martin | Signal faible | 2024-10-22 | −13,2 % | +16,0 % | +97,0 % | échec |
| L3Harris | Bascule | 2024-10-24 | +22,4 % | +18,4 % | +106,9 % | échec |
| Sirius XM | Rechute | 2024-10-31 | −14,8 % | +21,5 % | +108,2 % | confirmée |
| Trimble | Bascule | 2024-11-06 | +8,5 % | +14,8 % | +70,4 % | échec |
| Globalstar | Bascule | 2024-11-07 | +81,9 % | +14,1 % | +68,1 % | succès |
| Boeing | Signal faible | 2025-01-28 | +35,9 % | +16,5 % | +97,4 % | échec |
| Viasat | Bascule | 2025-02-06 | +338,0 % | +15,4 % | +63,3 % | succès |
| Iridium | Rechute | 2025-02-13 | −25,6 % | +13,2 % | +75,6 % | confirmée |
| Boeing | Bascule | 2025-04-23 | +35,8 % | +33,9 % | +153,3 % | échec |
| Globalstar | Rechute | 2025-05-08 | +306,6 % | +32,3 % | +127,0 % | non confirmée |
| Planet Labs | Bascule | 2025-06-04 | +991,0 % | +28,6 % | +115,4 % | succès |
| RTX | Bascule | 2025-07-22 | +32,7 % | +20,3 % | +43,4 % | échec |
| Garmin | Bascule | 2025-07-30 | +36,5 % | +18,3 % | +47,3 % | échec |
| Globalstar | Bascule | 2025-08-07 | +231,2 % | +23,8 % | +50,3 % | succès |
| Lockheed Martin | Bascule | 2025-10-21 | +15,6 % | +16,5 % | +6,0 % | échec |
| Northrop Grumman | Signal faible | 2025-10-21 | −8,6 % | +16,5 % | +6,6 % | échec |
| Sirius XM | Bascule | 2025-10-30 | +30,8 % | +12,4 % | +7,2 % | succès |
| EchoStar | Signal faible | 2025-11-06 | +33,9 % | +11,1 % | +13,2 % | succès |

**Non mesurables, fenêtre non close** : Northrop Grumman (Bascule, 2026-01-27), L3Harris (Rechute, 2026-01-29 ; Bascule, 2026-04-30), AST SpaceMobile (Bascule, 2026-03-02 ; Bascule commerciale, 2026-05-11), Iridium (Signal faible, 2026-04-23), Comcast (Rechute, 2026-07-23), Globalstar (Rechute, 2026-08-06), Honeywell (Bascule, 2026-10-22), Trimble (Rechute, 2026-11-04).

## Les sociétés, sur toute la période

Du 1er février 2024 au 27 novembre 2026. S&P 500 : +54,2 %.

| Société | Rendement | Témoin | Bat les deux | Bascule | Rechute |
|---|---:|---:|---|---|---|
| Rocket Lab | +1 165,7 % | +84,6 % | oui | oui | — |
| AST SpaceMobile | +825,9 % | +127,5 % | oui | oui (2026) | — |
| EchoStar | +560,0 % | +100,1 % | oui | **non** | — |
| Planet Labs | +384,8 % | +132,0 % | oui | oui | — |
| Globalstar | +243,7 % | +132,9 % | oui | oui | oui |
| Viasat | +187,2 % | +136,3 % | oui | oui | — |
| Garmin | +148,6 % | +138,2 % | oui | oui | — |
| RTX | +127,8 % | +139,0 % | non | oui | — |
| Lockheed Martin | +51,6 % | +140,8 % | non | oui | — |
| L3Harris | +33,7 % | +141,5 % | non | oui | oui |
| Northrop Grumman | +31,8 % | +141,2 % | non | oui | — |
| Iridium | +30,0 % | +143,7 % | non | — | oui |
| Honeywell | +24,3 % | +141,5 % | non | oui | — |
| Trimble | +6,5 % | +146,1 % | non | oui | oui |
| Boeing | −20,3 % | +142,2 % | non | oui | oui |
| Sirius XM | −28,7 % | +148,0 % | non | oui | oui |
| Comcast | −33,4 % | +143,4 % | non | — | oui |
| Virgin Galactic | −96,8 % | +148,2 % | non | — | — |

**EchoStar est le rappel manqué** : +560 % sans aucune Bascule. La société ne donne aucune prévision et sa hausse tient à des cessions de fréquences, que la méthode ne lit pas. **Virgin Galactic est le silence juste** : −97 %, aucune alerte, pas même une Rechute — la méthode n'a rien vu monter, mais elle n'a rien vu tomber non plus.

## Ce qui limite ce bilan

1. **Deux conventions n'étaient pas fixées au protocole** et ont été écrites au moment de mesurer : le témoin « hors société » est approché par le poids du 31 janvier 2024, tenu fixe ; une société « à succès » est celle qui bat les deux repères sur toute la période. La première ne change aucun verdict : recalculés contre UFO brut, sans retirer la société, les trente verdicts sont identiques. La seconde décide du rappel.
2. **Deux verdicts tiennent à moins d'un point.** La Rechute de Boeing du 31 juillet 2024 n'est « non confirmée » que parce que le titre fait +16,4 % contre +16,3 % pour le S&P 500. La Bascule de Lockheed Martin du 21 octobre 2025 est un « échec » pour +15,6 % contre +16,5 %. À un point près, le bilan compterait quatre Rechutes confirmées sur six et sept Bascules réussies sur quatorze.
3. **La fiche publique de Rocket Lab ne dit pas la même chose que sa fiche de rejeu.** Lue sur douze publications, avec le carnet du rapport déposé le jour du communiqué (précision 4), la Bascule tombe le 6 mai 2024 — la date que donnait le backtest d'origine. La fiche publique, qui commence en mai 2025 et tient le carnet pour non publié jusqu'au T4 2025, l'affiche le 7 août 2025. Une série courte déplace une alerte de quinze mois. La fiche publique n'a pas été modifiée.
4. **Dix alertes sur quarante attendent leur fenêtre.** Le bilan est à refaire fin 2027.
5. **Les cours viennent de Yahoo Finance**, recoupés une fois avec le Nasdaq. Cinq sociétés ont connu une opération sur titres (scissions chez Honeywell et Comcast, regroupements d'actions chez Globalstar, Sirius XM et Virgin Galactic) ; la source ajuste ces opérations, ce qui n'a pas été vérifié à la main. **Recoupement fait le 28 novembre 2026** : sur les trente alertes mesurables, le rendement hors dividendes calculé sur les clôtures du Nasdaq est identique à celui de Yahoo, au dixième de point ; l'écart entre les deux colonnes de Yahoo (ajusté ou non) n'est que le dividende. Le témoin UFO concorde de même sur trois dates. EchoStar a changé de symbole (« ECHO ») : l'ancien, « SATS », désigne aujourd'hui une autre société, et le script contrôle désormais le nom rendu par la source.
6. **Un seul lecteur.** Le backtest d'origine avait deux lecteurs indépendants ; celui-ci n'en a qu'un, et deux sociétés (RTX, Trimble) ont dû être relues après une erreur de lecture de la règle de D1.
7. **Un seul secteur, une seule période, un marché porteur.** Rien ici ne dit ce que la méthode vaut dans un secteur qui baisse.
8. **Cinq premières Bascules ne sont datées qu'« au plus tard »** (limite ajoutée le 1er décembre 2026). La première ligne d'une fiche n'émet jamais d'alerte ; quand elle a déjà un solde positif, un régime de bascule a pu s'ouvrir avant le début de la fiche, et la première Bascule lue n'est qu'une borne. C'est le cas de Garmin (2024-05-01), L3Harris (2024-10-24), Planet Labs (2025-06-04), Rocket Lab (2024-05-06) et RTX (2024-10-22). Sans ces cinq Bascules, il en reste neuf mesurables : quatre satisfont le critère du protocole, et sept font mieux que le seul S&P 500. Le résultat principal — six sur quatorze — ne change pas.

## Ce que la lecture a montré de la méthode — candidats à une v1.4

Aucun n'a été appliqué : changer une règle pendant un rejeu l'invaliderait.

- **Aucune règle de périmètre.** Cessions, scissions et acquisitions déplacent D1, D2 et D3 chez EchoStar, Viasat, Comcast, L3Harris, Honeywell et Northrop Grumman. La Rechute de Comcast vient en partie de la séparation de Versant.
- **Aucune règle pour les éléments exceptionnels.** Une charge ponctuelle fait baisser D4, puis la fait remonter un an plus tard quand le trimestre sert de comparatif (RTX, Lockheed Martin, Northrop Grumman, Boeing).
- **Les sociétés qui publient peu laissent deux ou trois dimensions.** EchoStar, Comcast et Boeing ne donnent aucune prévision ; Garmin ne publie aucun indicateur de demande. Une Bascule y demande deux hausses sans aucune baisse ; une Rechute peut partir sur deux dimensions (Comcast).
- **Un trou de publication peut faire une alerte.** La Rechute de L3Harris du 29 janvier 2026 tient à l'absence des commandes du trimestre.
- **D2 reste muette sur une érosion régulière.** Sirius XM et Comcast perdent des clients à rythme constant : la dimension, qui mesure une variation de croissance, ne bouge jamais.
- **Les régimes n'ont pas d'hystérésis.** Globalstar reçoit six alertes en douze publications.
- **Le plafond de §8 ne vaut que pour les annonces**, pas pour les montants inscrits aux comptes (AST SpaceMobile).
- **L'ambiguïté D1 / D2 demeure** : D1 sur le chiffre d'affaires de la thèse, D2 et le garde-fou sur les totaux.

## Ce que le site peut en dire

Que sur dix-huit sociétés tirées par règle, la Bascule est apparue chez six des sept gagnantes et chez huit des onze autres ; que six Bascules mesurables sur quatorze ont fait mieux que le marché et que leur secteur ; et que dix alertes attendent encore leur mesure. Rien de plus : ni qu'une Bascule annonce une réussite, ni aucune promesse de performance.
