// Choix Refectory de la semaine, préparés par Marcel le dimanche à partir du menu du compte de Ben (lecture seule).
// Ben commande le lundi, mardi et jeudi ; le mercredi seulement s'il est au bureau ; jamais le vendredi (télétravail).
// null = pas de sélection cette semaine. Champs : jours[].date (AAAA-MM-JJ), jours[].note (facultatif), jours[].choix[] = {nom, kcal, proteines, prix, pourquoi}.
const REFECT_PICKS = {
  "semaine": "s49",
  "maj": "2026-11-29",
  "jours": [
    {
      "date": "2026-11-30",
      "choix": [
        {
          "nom": "Poulet sauté au basilic thaï",
          "kcal": 500,
          "proteines": 32,
          "prix": 9.9,
          "pourquoi": "Toujours le meilleur ratio de la carte : 32 g de protéines pour 500 kcal, poulet, poivrons et haricots verts, riz basmati."
        },
        {
          "nom": "Colin, sauce vierge d'hiver et riz complet",
          "kcal": 496,
          "proteines": 24,
          "prix": 12.9,
          "pourquoi": "Poisson maigre, riz complet et brocolis, sauce vierge à l'huile d'olive : léger et rassasiant (11 g de fibres)."
        }
      ]
    },
    {
      "date": "2026-12-01",
      "choix": [
        {
          "nom": "Crevettes sautées aux deux poivres",
          "kcal": 479,
          "proteines": 18,
          "prix": 11.9,
          "pourquoi": "Crevettes maigres et poivrons sautés, sauce soja-citronnelle légère, moins de 480 kcal."
        },
        {
          "nom": "Bowl poulet sésame",
          "kcal": 540,
          "proteines": 25,
          "prix": 10.9,
          "pourquoi": "Poulet mariné, boulgour et carottes rôties, 25 g de protéines (l'extrait de shiitake de la sauce n'est pas un vrai champignon)."
        }
      ]
    },
    {
      "date": "2026-12-02",
      "note": "si tu es au bureau",
      "choix": [
        {
          "nom": "Crevettes sautées aux deux poivres",
          "kcal": 479,
          "proteines": 18,
          "prix": 11.9,
          "pourquoi": "Crevettes maigres et poivrons sautés, sauce soja-citronnelle légère, moins de 480 kcal."
        },
        {
          "nom": "Poulet sauté au basilic thaï",
          "kcal": 500,
          "proteines": 32,
          "prix": 9.9,
          "pourquoi": "Toujours le meilleur ratio de la carte : 32 g de protéines pour 500 kcal, poulet, poivrons et haricots verts, riz basmati."
        }
      ]
    },
    {
      "date": "2026-12-03",
      "choix": [
        {
          "nom": "Bowl poulet sésame",
          "kcal": 540,
          "proteines": 25,
          "prix": 10.9,
          "pourquoi": "Poulet mariné, boulgour et carottes rôties, 25 g de protéines (l'extrait de shiitake de la sauce n'est pas un vrai champignon)."
        },
        {
          "nom": "Poulet sauté au basilic thaï",
          "kcal": 500,
          "proteines": 32,
          "prix": 9.9,
          "pourquoi": "Toujours le meilleur ratio de la carte : 32 g de protéines pour 500 kcal, poulet, poivrons et haricots verts, riz basmati."
        }
      ]
    }
  ]
};
