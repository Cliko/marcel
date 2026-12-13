// Choix Refectory de la semaine, préparés par Marcel le dimanche à partir du menu du compte de Ben (lecture seule).
// Ben commande le lundi, mardi et jeudi ; le mercredi seulement s'il est au bureau ; jamais le vendredi (télétravail).
// null = pas de sélection cette semaine. Champs : jours[].date (AAAA-MM-JJ), jours[].note (facultatif), jours[].choix[] = {nom, kcal, proteines, prix, pourquoi}.
const REFECT_PICKS = {
  "semaine": "s51",
  "maj": "2026-12-13",
  "jours": [
    {
      "date": "2026-12-14",
      "choix": [
        {
          "nom": "Bowl poulet sésame",
          "kcal": 562,
          "proteines": 30,
          "prix": 10.9,
          "pourquoi": "Poulet, boulgour, carottes rôties et edamames : 30 g de protéines et 10 g de fibres pour 560 kcal (l'extrait de shiitake de la sauce n'est pas un vrai champignon)."
        },
        {
          "nom": "Crevettes sautées aux deux poivres",
          "kcal": 479,
          "proteines": 18,
          "prix": 11.9,
          "pourquoi": "Le plus léger des plats chauds (479 kcal, 14 g de lipides) : crevettes, trio de poivrons et riz basmati, sauce soja-citronnelle."
        }
      ]
    },
    {
      "date": "2026-12-15",
      "choix": [
        {
          "nom": "Chakchouka revisitée au butternut",
          "kcal": 575,
          "proteines": 21,
          "prix": 9.9,
          "pourquoi": "Œuf poché, pois chiches, butternut et sauce tomate épicée : 8 g de fibres, un peu de chèvre seulement, et le moins cher (9,90 €)."
        },
        {
          "nom": "Filet de poulet, jus court infusé au thym et purée",
          "kcal": 554,
          "proteines": 28,
          "prix": 11.2,
          "pourquoi": "Filet de poulet maigre et simple jus au thym ; la purée est au beurre, donc garde ce plat pour un jour où tu as bougé."
        }
      ]
    },
    {
      "date": "2026-12-16",
      "note": "si tu es au bureau",
      "choix": [
        {
          "nom": "Salade façon César",
          "kcal": 644,
          "proteines": 37,
          "prix": 10.5,
          "pourquoi": "Le plus protéiné de la carte (37 g) : poulet, œuf et romaine ; un peu de penne et de lardons, à garder pour un midi actif."
        },
        {
          "nom": "Bowl poulet sésame",
          "kcal": 562,
          "proteines": 30,
          "prix": 10.9,
          "pourquoi": "Poulet, boulgour, carottes rôties et edamames : 30 g de protéines et 10 g de fibres pour 560 kcal (l'extrait de shiitake de la sauce n'est pas un vrai champignon)."
        }
      ]
    },
    {
      "date": "2026-12-17",
      "choix": [
        {
          "nom": "Porc au caramel",
          "kcal": 517,
          "proteines": 30,
          "prix": 10.2,
          "pourquoi": "Nouveauté du jeudi, nutriscore A : 30 g de protéines pour seulement 8 g de lipides, avec brocolis et riz (un peu de champignon dans la sauce soja, pas de vrais morceaux)."
        },
        {
          "nom": "Crevettes sautées aux deux poivres",
          "kcal": 479,
          "proteines": 18,
          "prix": 11.9,
          "pourquoi": "Le plus léger des plats chauds (479 kcal, 14 g de lipides) : crevettes, trio de poivrons et riz basmati, sauce soja-citronnelle."
        }
      ]
    }
  ]
};
