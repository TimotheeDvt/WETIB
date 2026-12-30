/* Points d'intérêt
   Coordonnées en pixels de la photo (735 × 707). Mode édition : touche E.
   Format : { type: "eau", point: [x, y], name: "…", note: "…" }
   nombre (optionnel) : nombre d'unités à cet endroit (ex. 8 toilettes), compté dans la légende */
PLAN.pois = [
  { type: "eau", point: [305, 144], name: "Point d'eau" },
  { type: "eau", point: [410, 207], name: "Point d'eau" },
  { type: "eau", point: [544, 474], name: "Point d'eau" },
  { type: "eau", point: [343, 326], name: "Point d'eau" },
  { type: "parking", point: [148, 513], name: "Parking" },
  { type: "scene", point: [341, 230], name: "Scène" },
  { type: "secours", point: [465, 196], name: "Infirmerie" },
  { type: "distribution", point: [578, 464], name: "Distribution Orange" },
  { type: "distribution", point: [349, 313], name: "Distribution Bleu" },
  { type: "distribution", point: [397, 307], name: "Distribution Rouge/Compa" },
  { type: "distribution", point: [377, 180], name: "Distribution Farfa/Orga" },
  { type: "douches", point: [396, 130], name: "Douches", nombre: 2 },
  { type: "sanitaires", point: [398, 146], name: "Sanitaires Farfa", nombre: 4 },
  { type: "sanitaires_pmr", point: [401, 161], name: "Sanitaires PMR" },
  { type: "sanitaires", point: [555, 500], name: "Sanitaires Orange", nombre: 8 },
  { type: "sanitaires", point: [369, 361], name: "Sanitaires Bleu", nombre: 7 },
  { type: "sanitaires", point: [326, 297], name: "Sanitaires Rouge", nombre: 5 },
  { type: "sanitaires", point: [545, 232], name: "Sanitaires Compa", nombre: 2 },
  { type: "sanitaires", point: [430, 228], name: "Sanitaires Centraux", nombre: 5 },
  { type: "compost", point: [485, 207], name: "Compost" },
  { type: "compost", point: [478, 447], name: "Compost" },
  { type: "electricite", point: [346, 201], name: "Arrivée électrique", hidden: true },
];