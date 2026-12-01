# Partie A de la v1.4 appliquée aux cinq fiches publiques — avant / après

> **Aperçu du 1er décembre 2026. Rien n'est écrit dans `data/tracker/`.** Ce document attend la validation de Flo. Il se régénère par `node scripts/tracker-v14-apercu.mjs`, qui ne fait qu'afficher.
>
> Douze publications lues pour atteindre huit lignes par fiche : IonQ 2, Vertiv 3, SentinelOne 3, Oklo 4 — plus, pour chacune, le trimestre précédent comme point de comparaison, sans ligne. Rocket Lab reprend sa fiche de rejeu (douze publications). SentinelOne n'a pas encore publié son troisième trimestre fiscal 2027.

## Les alertes qui changent

| Société | Avant | Après |
|---|---|---|
| Rocket Lab | Bascule, 2025-08-07 | **Bascule, 2024-05-06** |
| IonQ | Bascule, 2025-11-05 | **Rechute, 2025-05-07**, puis **Bascule, 2025-08-06** |
| Vertiv | Bascule, 2026-04-22 | **Bascule, 2025-07-30** |
| SentinelOne | Bascule, 2025-12-04 | **Bascule, 2025-03-12** ; **Rechute, 2025-05-28** ; **Signal faible, 2025-08-28** ; Bascule, 2025-12-04 (inchangée) |
| Oklo | aucune | aucune |

Sept alertes seraient datées par cette relecture et porteraient la mention « date établie rétrospectivement le [date] ». Trois alertes aujourd'hui publiées disparaîtraient à leur date actuelle : elles sont émises plus tôt, et le régime qu'elles ouvrent est déjà en cours.

**Lecture de marché.** La dernière alerte de chaque fiche reste de la même famille (Bascule pour quatre sociétés, aucune pour Oklo) : aucune étiquette ne change. Seule la note d'ancienneté change pour Rocket Lab, IonQ et Vertiv.

## Cinq points de jugement, à trancher avant d'écrire

1. **IonQ — quel indicateur de demande en 2024.** La fiche déclare les obligations de prestation restantes (RPO). Je les ai lues dans le rapport déposé le jour du communiqué (précision 13) : c'est ce qui rend D2 lisible sur six lignes au lieu d'une. Mais en 2024 IonQ publiait aussi ses commandes (« bookings » : 22,7 millions au quatrième trimestre), et les a abandonnées en 2025. Avec les commandes, D2 serait en hausse au T4 2024 puis muette ensuite : la Rechute du 7 mai 2025 tiendrait (solde −2 au lieu de −3), mais la Bascule resterait au 5 novembre 2025 au lieu du 6 août. J'ai gardé le RPO, indicateur fixé à l'entrée.
2. **Oklo — barreau 3 au lieu de 2 (précision 16).** Un client a versé 25 millions de dollars en mars 2024 contre un droit de préemption et une remise sur l'électricité future ; le montant est au bilan de chaque rapport depuis. Je l'ai classé « prépaiement », barreau 3. Le barreau ne bouge pas dans la fenêtre : aucun sens ne change, seul le niveau affiché change.
3. **Oklo — le jalon.** « 2027 » en novembre 2024. En mars 2025, le 10-K écrit « fin 2027 ou début 2028 » mais la lettre aux actionnaires du même jour écrit encore « fin 2027 » : deux lectures, donc « maintenue » avec le drapeau d'hésitation. En novembre 2025, « 2028 » seul : je l'ai lu comme un jalon repoussé, « abaissée ». Sans effet sur les alertes (solde −1).
4. **SentinelOne — une Bascule qui tient à 0,17 point.** Au 12 mars 2025, D1 est en hausse parce que la croissance passe de 28,31 % à 29,48 %, soit 1,17 point pour un seuil d'un point. Calcul sur les montants, règle appliquée telle quelle. Sans cette hausse, pas de Bascule ce jour-là.
5. **La première ligne d'une fiche n'émet jamais d'alerte.** Vertiv a un solde de +2 dès sa première ligne (12 février 2025) ; la Bascule ne part qu'au 30 juillet 2025. Remonter plus loin la déplacerait peut-être encore. C'est la limite de toute fenêtre, huit publications comprises.

## Ce que la relecture a aussi vérifié

- **Précision 10, Vertiv** : la croissance organique, calculée sur les montants du rapprochement imprimé, donne les mêmes sens de D1 que la croissance publiée sur les cinq lignes déjà en place.
- **Précision 11, SentinelOne** : trois lignes portent désormais le drapeau d'hésitation (écart d'un point entre deux pourcentages arrondis) ; leur sens était déjà « stable ».
- **Montants arrondis remplacés par les montants exacts** sur les lignes en place de Vertiv et de SentinelOne : aucun sens ne change.
- **Précision 14, Oklo** : le résultat d'exploitation du quatrième trimestre n'est imprimé nulle part ; il n'est pas dérivé. Sans effet, le chiffre d'affaires étant nul.

## Ligne à ligne

Sens : `+` hausse, `0` stable, `−` baisse, `·` non publié. ⚑ : drapeau d'hésitation.

### Rocket Lab — 7 publications avant, 12 après

| Publication | Trimestre | Avant : D1 D2 D3 D4 | Solde | Alerte | Après : D1 D2 D3 D4 | Solde | Alerte | |
|---|---|---|---:|---|---|---:|---|---|
| 2024-02-27 | T4 2023 | — | — | — | + · + − | +1 | — | ajoutée |
| 2024-05-06 | T1 2024 | — | — | — | + − + + | +2 | Bascule | ajoutée |
| 2024-08-08 | T2 2024 | — | — | — | + + − + | +2 | — | ajoutée |
| 2024-11-12 | T3 2024 | — | — | — | − − + + | 0 | — | ajoutée |
| 2025-02-27 | T4 2024 | — | — | — | + + − + | +2 | — | ajoutée |
| 2025-05-08 | T1 2025 | − · + 0 | 0 | — | − 0 + 0 | 0 | — | **changée** |
| 2025-08-07 | T2 2025 | + · + 0 | +2 | Bascule | + − + 0 | +1 | — | **changée** |
| 2025-11-10 | T3 2025 | + · + + | +3 | — | + + + + | +4 | — | **changée** |
| 2026-02-26 | T4 2025 | − · + + | +1 | — | − + + + | +2 | — | **changée** |
| 2026-05-07 | T1 2026 | + + + + | +4 | — | + + + + | +4 | — |  |
| 2026-08-10 | T2 2026 | − + + + | +2 | — | − + + + | +2 | — |  |
| 2026-11-09 | T3 2026 | + + + + | +4 | — | + + + + | +4 | — |  |

### IonQ — 6 publications avant, 8 après

| Publication | Trimestre | Avant : D1 D2 D3 D4 | Solde | Alerte | Après : D1 D2 D3 D4 | Solde | Alerte | |
|---|---|---|---:|---|---|---:|---|---|
| 2025-02-26 | T4 2024 | — | — | — | − − 0 + | -1 | — | ajoutée |
| 2025-05-07 | T1 2025 | — | — | — | − − 0 − | -3 | Rechute | ajoutée |
| 2025-08-06 | T2 2025 | + · + − | +1 | — | + + + − | +2 | Bascule | **changée** |
| 2025-11-05 | T3 2025 | + · + + | +3 | Bascule | + + + + | +4 | — | **changée** |
| 2026-02-25 | T4 2025 | + · 0 + | +2 | — | + + 0 + | +3 | — | **changée** |
| 2026-05-06 | T1 2026 | + · + + | +3 | — | + + + + | +4 | — | **changée** |
| 2026-08-05 | T2 2026 | − · + + | +1 | — | − · + + | +1 | — |  |
| 2026-11-05 | T3 2026 | + · + + | +3 | — | + + + + | +4 | — | **changée** |

### Vertiv — 5 publications avant, 8 après

| Publication | Trimestre | Avant : D1 D2 D3 D4 | Solde | Alerte | Après : D1 D2 D3 D4 | Solde | Alerte | |
|---|---|---|---:|---|---|---:|---|---|
| 2025-02-12 | T4 2024 | — | — | — | + · 0 + | +2 | — | ajoutée |
| 2025-04-23 | T1 2025 | — | — | — | − + + 0 | +1 | — | ajoutée |
| 2025-07-30 | T2 2025 | — | — | — | + + + 0 | +3 | Bascule | ajoutée |
| 2025-10-22 | T3 2025 | − + + 0 | +1 | — | − + + 0 | +1 | — |  |
| 2026-02-11 | T4 2025 | − + 0 0 | 0 | — | − + 0 0 | 0 | — |  |
| 2026-04-22 | T1 2026 | + · + + | +3 | Bascule | + · + + | +3 | — | **changée** |
| 2026-07-29 | T2 2026 | − · + + | +1 | — | − · + + | +1 | — |  |
| 2026-10-28 | T3 2026 | + · + + | +3 | — | + · + + | +3 | — |  |

### SentinelOne — 5 publications avant, 8 après

| Publication | Trimestre | Avant : D1 D2 D3 D4 | Solde | Alerte | Après : D1 D2 D3 D4 | Solde | Alerte | |
|---|---|---|---:|---|---|---:|---|---|
| 2024-12-04 | T3 FY2025 | — | — | — | − 0 + + | +1 | — | ajoutée |
| 2025-03-12 | T4 FY2025 | — | — | — | + 0 0 + | +2 | Bascule ⚑ | ajoutée |
| 2025-05-28 | T1 FY2026 | — | — | — | − − − + | -2 | Rechute | ajoutée |
| 2025-08-28 | T2 FY2026 | − 0 + + | +1 | — | − 0 + + | +1 | Signal faible ⚑ | **changée** |
| 2025-12-04 | T3 FY2026 | + − + + | +2 | Bascule | + − + + | +2 | Bascule |  |
| 2026-03-12 | T4 FY2026 | − − 0 + | -1 | — | − − 0 + | -1 | — |  |
| 2026-05-28 | T1 FY2027 | 0 0 0 + | +1 | — | 0 0 0 + | +1 | — ⚑ |  |
| 2026-08-27 | T2 FY2027 | 0 − + 0 | 0 | — | 0 − + 0 | 0 | — |  |

### Oklo — 4 publications avant, 8 après

| Publication | Trimestre | Avant : D1 D2 D3 D4 | Solde | Alerte | Après : D1 D2 D3 D4 | Solde | Alerte | |
|---|---|---|---:|---|---|---:|---|---|
| 2025-03-24 | T4 2024 | — | — | — | 0 0 0 · | 0 | — ⚑ | ajoutée |
| 2025-05-13 | T1 2025 | — | — | — | 0 0 0 · | 0 | — | ajoutée |
| 2025-08-11 | T2 2025 | — | — | — | 0 0 0 · | 0 | — | ajoutée |
| 2025-11-12 | T3 2025 | — | — | — | 0 0 − · | -1 | — | ajoutée |
| 2026-03-17 | T4 2025 | 0 0 0 · | 0 | — | 0 0 0 · | 0 | — |  |
| 2026-05-12 | T1 2026 | 0 0 0 · | 0 | — | 0 0 0 · | 0 | — |  |
| 2026-08-07 | T2 2026 | 0 0 0 · | 0 | — | 0 0 0 · | 0 | — |  |
| 2026-11-06 | T3 2026 | 0 0 0 · | 0 | — ⚑ | 0 0 0 · | 0 | — ⚑ |  |
