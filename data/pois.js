/* Points d'intérêt
   Coordonnées en pixels de la photo (707 × 735). Mode édition : touche E.
   Format : { type: "eau", point: [x, y], name: "…", note: "…" }
   nombre (optionnel) : nombre d'unités à cet endroit (ex. 8 toilettes), compté dans la légende */
PLAN.pois = [
  { type: "eau", point: [563, 305], name: "Point d'eau" },
  { type: "eau", point: [500, 410], name: "Point d'eau" },
  { type: "eau", point: [233, 544], name: "Point d'eau" },
  { type: "eau", point: [381, 343], name: "Point d'eau" },
  { type: "parking", point: [194, 148], name: "Parking" },
  { type: "scene", point: [477, 341], name: "Scène" },
  { type: "secours", point: [511, 465], name: "Infirmerie" },
  { type: "distribution", point: [243, 578], name: "Distribution Orange" },
  { type: "distribution", point: [394, 349], name: "Distribution Bleu" },
  { type: "distribution", point: [400, 397], name: "Distribution Rouge/Compa" },
  { type: "distribution", point: [527, 377], name: "Distribution Farfa/Orga" },
  { type: "douches", point: [577, 396], name: "Douches", nombre: 2 },
  { type: "sanitaires", point: [561, 398], name: "Sanitaires Farfa", nombre: 4 },
  { type: "sanitaires_pmr", point: [546, 401], name: "Sanitaires PMR" },
  { type: "sanitaires", point: [207, 555], name: "Sanitaires Orange", nombre: 8 },
  { type: "sanitaires", point: [346, 369], name: "Sanitaires Bleu", nombre: 7 },
  { type: "sanitaires", point: [410, 326], name: "Sanitaires Rouge", nombre: 5 },
  { type: "sanitaires", point: [475, 545], name: "Sanitaires Compa", nombre: 2 },
  { type: "sanitaires", point: [479, 430], name: "Sanitaires Centraux", nombre: 5 },
  { type: "compost", point: [500, 485], name: "Compost" },
  { type: "compost", point: [260, 478], name: "Compost" },
  { type: "electricite", point: [506, 346], name: "Arrivée électrique", hidden: true },
];