/* Super-zones (unités) : regroupent plusieurs zones sous une même couleur.
   Dans data/zones.js, ajoutez  group: "rouge"  à une zone pour l'y rattacher.
   - color   : couleur appliquée à toutes les zones du groupe
               (une zone peut toujours la remplacer avec son propre color)
   - points  : (optionnel) contour englobant, dessiné en pointillés
   - note    : (optionnel) texte affiché dans la légende et au survol des zones membres
   - labelAt : (optionnel) [x,y] position du nom de la super-zone
   - personnes : (optionnel) nombre de personnes attendues, affiché dans la légende
   Sans points, le nom est placé au centre des zones membres (s'il y en a plusieurs). */
PLAN.groups = [
  { id: "farfa", name: "Farfa", note: "Sainte-Victoire", personnes: 100,  color: "#a3e635" },
    { id: "orange", name: "Orange", note: "Sainte-Baume", personnes: 368, color: "#f97316",
    points: [[297,436],[233,372],[215,412],[206,430],[190,463],[142,569],[135,591],[163,608],[156,651],[270,692],[317,726],[322,659],[314,575],[301,514],[305,447]]
  },
  { id: "bleu",   name: "Bleu",  note: "Puits", personnes: 342,  color: "#3b82f6", labelAt : [351, 430],
    points: [[257,301],[253,325],[230,367],[308,437],[305,511],[327,560],[369,538],[421,423],[426,411],[414,396],[393,386],[339,353]] },
  { id: "rouge",  name: "Rouge", note: "Champ rouge", personnes: 231,   color: "#ef4444", labelAt : [360, 300],
    points :  [[309,239],[286,268],[312,297],[339,312],[364,325],[379,332],[399,318],[420,330],[432,307],[413,307],[383,288],[354,264],[321,233]]
   },
  { id: "vert",   name: "Compa", note: "Garlaban", personnes: 38,  color: "#16a34a",
    points : [[430,425],[378,531],[433,642],[534,519],[476,477]]
   },
  { id: "orga",   name: "Orga", note: "Sainte-Victoire", personnes: 75,   color: "#a855f7", labelAt: [641,350] },
];
