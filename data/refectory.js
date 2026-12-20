// Choix Refectory de la semaine, préparés par Marcel le dimanche à partir du menu du compte de Ben (lecture seule).
// Ben commande le lundi, mardi et jeudi ; le mercredi seulement s'il est au bureau ; jamais le vendredi (télétravail).
// null = pas de sélection cette semaine. Champs : jours[].date (AAAA-MM-JJ), jours[].note (facultatif), jours[].choix[] = {nom, kcal, proteines, prix, pourquoi}.
const REFECT_PICKS = {
  "semaine": "s52",
  "maj": "2026-12-20",
  "jours": [
    {
      "date": "2026-12-21",
      "choix": [
        {
          "nom": "Bowl poulet sésame",
          "kcal": 562,
          "proteines": 30,
          "prix": 10.9,
          "pourquoi": "Poulet, boulgour, carottes rôties et edamames : 30 g de protéines et 10 g de fibres pour 562 kcal (l'extrait de shiitake de la sauce n'est pas un vrai champignon)."
        },
        {
          "nom": "Poulet tikka massala",
          "kcal": 626,
          "proteines": 36,
          "prix": 10.2,
          "pourquoi": "Le plus protéiné des plats chauds (36 g) pour 626 kcal : sauce tomate-yaourt, riz basmati. Laisse une partie du riz si tu veux alléger."
        }
      ]
    },
    {
      "date": "2026-12-22",
      "choix": [
        {
          "nom": "Chili végétarien de patates douces",
          "kcal": 512,
          "proteines": 16,
          "prix": 8.9,
          "pourquoi": "Le plus léger en gras de la carte (6 g) avec 12 g de fibres : haricots rouges, patate douce et riz pour 512 kcal."
        },
        {
          "nom": "Crevettes, fondue de poireaux et sauce coco",
          "kcal": 575,
          "proteines": 24,
          "prix": 11.9,
          "pourquoi": "Crevettes, fondue de poireaux et riz jasmin pour 575 kcal et 24 g de protéines, sans fromage ni friture."
        }
      ]
    },
    {
      "date": "2026-12-23",
      "note": "si tu es au bureau",
      "choix": [
        {
          "nom": "Tortellini ricotta-épinards & sauce napolitaine",
          "kcal": 592,
          "proteines": 26,
          "prix": 11.9,
          "pourquoi": "Sauce tomate napolitaine plutôt que crème : 26 g de protéines, 16 g de lipides seulement pour 592 kcal."
        },
        {
          "nom": "Gyozas poulet & nouilles sautées",
          "kcal": 512,
          "proteines": 19,
          "prix": 11.9,
          "pourquoi": "Gyozas poulet, brocolis et nouilles : 512 kcal, un des plats les plus légers, pour changer des bowls."
        }
      ]
    },
    {
      "date": "2026-12-24",
      "note": "veille de Noël, si tu travailles",
      "choix": [
        {
          "nom": "Poulet tikka massala",
          "kcal": 626,
          "proteines": 36,
          "prix": 10.2,
          "pourquoi": "Le plus protéiné des plats chauds (36 g) pour 626 kcal : sauce tomate-yaourt, riz basmati. Laisse une partie du riz si tu veux alléger."
        },
        {
          "nom": "Chili végétarien de patates douces",
          "kcal": 512,
          "proteines": 16,
          "prix": 8.9,
          "pourquoi": "Le plus léger en gras de la carte (6 g) avec 12 g de fibres : haricots rouges, patate douce et riz pour 512 kcal."
        }
      ]
    }
  ]
};
