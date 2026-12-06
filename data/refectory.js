// Choix Refectory de la semaine, préparés par Marcel le dimanche à partir du menu du compte de Ben (lecture seule).
// Ben commande le lundi, mardi et jeudi ; le mercredi seulement s'il est au bureau ; jamais le vendredi (télétravail).
// null = pas de sélection cette semaine. Champs : jours[].date (AAAA-MM-JJ), jours[].note (facultatif), jours[].choix[] = {nom, kcal, proteines, prix, pourquoi}.
const REFECT_PICKS = {
  "semaine": "s50",
  "maj": "2026-12-06",
  "jours": [
    {
      "date": "2026-12-07",
      "choix": [
        {
          "nom": "Bowl poulet sésame",
          "kcal": 540,
          "proteines": 25,
          "prix": 10.9,
          "pourquoi": "Poulet, boulgour, carottes rôties et edamames : 10 g de fibres pour 540 kcal (l'extrait de shiitake de la sauce n'est pas un vrai champignon)."
        },
        {
          "nom": "Crevettes, fondue de poireaux et sauce coco",
          "kcal": 575,
          "proteines": 24,
          "prix": 11.9,
          "pourquoi": "Crevettes maigres et poireaux, sauce coco-citronnelle légère, riz jasmin : sans crème ni fromage."
        }
      ]
    },
    {
      "date": "2026-12-08",
      "choix": [
        {
          "nom": "Filet de poulet à l'estragon, crème citronnée et quinotto",
          "kcal": 496,
          "proteines": 32,
          "prix": 11.2,
          "pourquoi": "Le meilleur ratio de la carte : 32 g de protéines pour 496 kcal, boulgour-quinoa et carottes. Un peu de crème, mais en petite quantité."
        },
        {
          "nom": "Lieu noir, purée de butternut et graines de courges",
          "kcal": null,
          "proteines": null,
          "prix": 12.2,
          "pourquoi": "Poisson blanc maigre sur une purée de butternut, sans féculent lourd. Pas de valeurs nutritionnelles affichées, compte environ 450-500 kcal."
        }
      ]
    },
    {
      "date": "2026-12-09",
      "note": "si tu es au bureau",
      "choix": [
        {
          "nom": "Mini Saint-Jacques, crème d'ail rôti, écrasé pomme de terre & butternut",
          "kcal": 329,
          "proteines": 17,
          "prix": 13.9,
          "pourquoi": "Le plat le plus léger de la carte (329 kcal), Saint-Jacques et courges. Peu de protéines : garde un dîner bien protéiné."
        },
        {
          "nom": "Bowl poulet sésame",
          "kcal": 540,
          "proteines": 25,
          "prix": 10.9,
          "pourquoi": "Poulet, boulgour, carottes rôties et edamames : 10 g de fibres pour 540 kcal (l'extrait de shiitake de la sauce n'est pas un vrai champignon)."
        }
      ]
    },
    {
      "date": "2026-12-10",
      "choix": [
        {
          "nom": "Poulet tikka massala",
          "kcal": 626,
          "proteines": 36,
          "prix": 10.2,
          "pourquoi": "Nouveauté du jeudi : 36 g de protéines, sauce tomate au yaourt, riz basmati. Un peu plus calorique, prends-le un jour de séance."
        },
        {
          "nom": "Crevettes, fondue de poireaux et sauce coco",
          "kcal": 575,
          "proteines": 24,
          "prix": 11.9,
          "pourquoi": "Crevettes maigres et poireaux, sauce coco-citronnelle légère, riz jasmin : sans crème ni fromage."
        }
      ]
    }
  ]
};
