/* Zones (polygones colorés)
   Coordonnées en pixels de la photo (735 × 707). Mode édition : touche E.

   Champs :
     id       identifiant unique (utilisé par les tentes : data/tents.js → zone)
     type     clé de PLAN.zoneTypes (index.html) : entree, parking, distribution,
              intendance, logistique, animation, spi, couchages
     name     nom affiché sur le plan
     points   contour [[x,y], [x,y], ...]
   Optionnels :
     group    super-zone (data/groups.js), qui donne sa couleur à la zone
     color    couleur propre, prioritaire sur group et type, ex. "#e11d48"
     note     texte affiché au survol
     tentes   nombre de tentes prévues, additionné par super-zone
     labelAt  [x,y] position du nom (sinon : centre du polygone)
     sub      sous-titre sous le nom
     hidden   true pour masquer la zone

   L'ordre compte : une zone déclarée plus bas est dessinée par-dessus.

   Modèle :
   { id: "id", type: "couchages", name: "Nom", group: "bleu",
     points: [[0,707], [0,697], [10,697]] },
*/
PLAN.zones = [

  /* ================= ANIMATION ================= */

  { id: "plaine_1", type: "animation", name: "Animation 1",
    points: [[348,239],[409,269],[432,238],[414,198],[370,203],[353,206],[346,207]] },

  { id: "plaine_2", type: "animation", name: "Animation 2",
    points: [[307,273],[383,309],[405,272],[311,228],[305,254]] },


  /* ================= VILLAGE ROUGE - Champ rouge ================= */

  { id: "champ_rouge", type: "couchages", name: "Rouge", group: "rouge", color: "#ef4444",
    note: "Champ rouge · 65 × 20 m", tentes: 40, labelAt: [300,347],
    points: [[239,398],[268,421],[297,395],[312,368],[325,343],[332,328],[318,308],[330,287],[307,275],[307,294],[288,324],[264,353],[233,386]] },
  { id: "distribution_rouge", type: "distribution", name: "Distribution Rouge", group: "rouge", color: "#14b8a6",
    note: "Bouffe",
    points: [[320,308],[335,331],[358,341],[368,306],[329,289]] },



  /* ================= VILLAGE BLEU - Puits ================= */

  { id: "puit_1", type: "distribution", name: "Puit 1", group: "bleu", color: "#14b8a6",
    note: "Bouffe",
    points: [[381,333],[398,335],[430,294],[408,284],[397,293]] },

  { id: "puit_2", type: "couchages", name: "Puit 2", group: "bleu", tentes: 7,
    points: [[354,367],[377,335],[401,337],[435,292],[460,304],[394,376]] },

  { id: "puit_3", type: "couchages", name: "Puit 3", group: "bleu", tentes: 6,
    points: [[494,317],[420,387],[393,378],[462,304]] },

  { id: "puit_4", type: "couchages", name: "Puit 4", group: "bleu", tentes: 7,
    points: [[496,318],[423,388],[437,393],[488,369],[537,340]] },

  { id: "puit_et_1", type: "couchages", name: "Puit Etendu 1", group: "bleu", tentes: 9,
    points: [[304,448],[330,454],[382,383],[354,370]] },

  { id: "puit_et_2", type: "couchages", name: "Puit Etendu 2", group: "bleu", tentes: 7,
    points: [[332,454],[362,471],[426,396],[384,384]] },

  { id: "puit_super_et", type: "couchages", name: "Puit Super Etendu", group: "bleu", tentes: 7,
    note: "Dessus grillage",
    points: [[450,392],[451,396],[458,397],[511,400],[558,379],[541,347],[483,377]] },


  /* ================= VILLAGE ORANGE - Sainte-Baume ================= */

  { id: "stbaume_champs", type: "couchages", name: "Champ", group: "orange", color: "#f97316", tentes: 35,
    note: "Sainte-Baume : champ 53 x 25 m 35 tentes",
    points: [[608,540],[635,485],[659,454],[685,452],[650,550]] },
  { id: "stbaume_sous_bois", type: "couchages", name: "Sous-bois", group: "orange", color: "#f97316", tentes: 15,
    note: "Sainte-Baume : sous-bois bas 15 tentes",
    points: [[559,424],[572,393],[634,387],[674,386],[657,453],[612,477],[610,448]] },
  { id: "stbaume_ligne", type: "couchages", name: "Ligne elec", group: "orange", color: "#f97316", tentes: 10,
    note: "Sainte-Baume : ligne élec 10 tentes",
    points: [[590,570],[608,542],[564,505],[524,488],[521,453],[495,448],[476,488],[472,507],[526,530]] },
  { id: "stbaume_chemin", type: "couchages", name: "Chemin", group: "orange", color: "#f97316", tentes: 10,
    note: "Sainte-Baume : chemin 10 tentes",
    points: [[558,560],[561,553],[528,532],[431,492],[429,502]] },


  { id: "distribution-orange", type: "distribution", name: "Distribution Orange", group: "orange", color: "#14b8a6",
    points: [[524,488],[564,504],[599,464],[568,437]] },


  /* ================= SAINTE-VICTOIRE - Farfa, AEC, Orga ================= */

  { id: "stvictoire_1_distrib", type: "distribution", name: "Ste Victoire 1",
    points: [[337,203],[335,169],[394,160],[396,193]] },

  { id: "stvictoire_1", type: "couchages", name: "AEC",
    note: "Sainte-Victoire 1 · Arc-en-ciel",
    points: [[318,204],[313,170],[334,168],[336,203]] },

  { id: "stvictoire_2", type: "couchages", name: "Farfa", group: "farfa", tentes: 10,
    note: "Sainte-Victoire 2 · 20 × 20 m",
    points: [[306,163],[395,156],[390,113],[305,113]] },

  { id: "stvictoire_3", type: "couchages", name: "Orga", group: "orga",
    note: "Sainte-Victoire 3 · logistique",
    points: [[306,112],[388,109],[407,63],[302,64]] },

  { id: "stvictoire_4", type: "couchages", name: "Orga", group: "orga",
    note: "Sainte-Victoire 4 · logistique",
    points: [[298,60],[405,59],[404,20],[306,23]] },


  /* ================= VILLAGE COMPA - Garlaban ================= */

  { id: "garlaban", type: "couchages", name: "Compa", group: "vert",
    note: "Garlaban",
    points: [[488,249],[505,215],[529,182],[551,199],[576,220],[564,239],[545,269],[521,263]] },


  /* ================= LOGISTIQUE & INTENDANCE ================= */

  { id: "orga_1", type: "logistique", name: "Orga",
    points: [[450,223],[458,219],[467,216],[478,198],[457,185],[458,178],[434,176],[423,201]] },

  { id: "cuisine", type: "intendance", name: "Intendance",
    points: [[450,175],[458,164],[486,183],[478,198],[458,184],[460,176]] },

  { id: "orga_2", type: "logistique", name: "Parking Logistique",
    points: [[472,163],[484,178],[502,153],[494,145]] },


  /* ================= ACCUEIL & PARKINGS ================= */

  { id: "parking_depose", type: "parking", name: "Dépose minute",
    points: [[34,608],[56,569],[76,550],[113,582],[116,585],[99,612],[80,626],[62,635]] },

  { id: "parking_1", type: "parking", name: "Parking",
    points: [[116,585],[76,550],[167,441],[187,436],[219,433],[235,441],[179,517]] },

  { id: "entree", type: "entree", name: "Entrée",
    points: [[29,613],[26,599],[32,597],[34,609]] },

  { id: "emmargement", type: "logistique", name: "Emmargement",
    note: "Emmargement",
    points: [[203,422],[246,438],[262,421],[233,396]] },

];
