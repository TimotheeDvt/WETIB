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
    { id: "orange", name: "Orange", note: "Sainte-Baume", personnes: 368, color: "#f97316", labelAt: [430, 455],
    points: [[436,410],[372,474],[412,492],[430,501],[463,517],[569,565],[591,572],[608,544],[651,551],[692,437],[726,390],[659,385],[575,393],[514,406],[447,402]]
  },
  { id: "bleu",   name: "Bleu",  note: "Puits", personnes: 342,  color: "#3b82f6", labelAt : [430, 356],
    points: [[301,450],[325,454],[367,477],[437,399],[511,402],[560,380],[538,338],[423,286],[411,281],[396,293],[386,314],[353,368]] },
  { id: "rouge",  name: "Rouge", note: "Champ rouge", personnes: 231,   color: "#ef4444", labelAt : [300, 347],
    points :  [[239,398],[268,421],[297,395],[312,368],[325,343],[332,328],[318,308],[330,287],[307,275],[307,294],[288,324],[264,353],[233,386]]
   },
  { id: "vert",   name: "Compa", note: "Garlaban", personnes: 38,  color: "#16a34a",
    points : [[425,277],[531,329],[642,274],[519,173],[477,231]]
   },
  { id: "orga",   name: "Orga", note: "Sainte-Victoire", personnes: 75,   color: "#a855f7", labelAt: [350,66] },
];
