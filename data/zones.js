/* Zones (polygones colorés)
   Coordonnées en pixels de la photo (707 × 735). Mode édition : touche E.
   group (optionnel) : rattache la zone à une super-zone (data/groups.js), qui lui donne sa couleur
   note (optionnel) : texte affiché au survol · tentes (optionnel) : nombre de tentes, additionné par super-zone
   color (optionnel) : couleur propre à la zone, prioritaire sur group et type, ex. color: "#e11d48" */
PLAN.zones = [
  // Exemple :
  { id: "plaine_1", type: "animation", name: "Animation 1",
    points: [[482,312],[438,409],[475,442],[509,414],[504,370],[501,353],[488,350],[491,338],[499,339],[499,317]]
  },
  { id: "plaine_2", type: "animation", name: "Animation 2",
    points: [[436,300],[398,383],[435,405],[479,310]]
  },
  { id: "parking_depose", type: "parking", name: "Dépose minute",
    points: [[103,40],[70,62],[111,120],[120,115],[156,76],[141,62],[106,98],[100,92],[131,57]]
  },
  { id: "parking_1", type: "parking", name: "Parking",
    points: [[122,116],[157,76],[266,167],[271,187],[274,219],[266,235],[190,179]]
  },
  { id : "stvictoire_1_distrib", type : "distribution", name : "Ste Victoire 1",
    points : [[507,350],[513,397],[547,394],[543,361]]
  },
  { id: "champ_rouge", type : "couchages", name: "Rouge", note: "Champ bleu · 65 × 20 m", tentes: 40, color: "#ef4444", labelAt : [360, 300], group: "rouge",
    points :  [[309,239],[286,268],[312,297],[339,312],[364,325],[379,332],[399,318],[420,330],[432,307],[413,307],[383,288],[354,264],[321,233]]
  },
  { id : "stvictoire_1", type : "couchages", name : "AEC", note: "Sainte-Victoire 1 · Arc-en-ciel",
    points : [[502,318],[539,308],[542,359],[506,349]]
  },
  { id : "stvictoire_2", type : "couchages", name : "Farfa", note: "Sainte-Victoire 2 · 20 × 20 m", tentes: 10, group: "farfa",
    points : [[544,306],[551,395],[594,390],[594,305]]
  },
  { id : "stvictoire_3", type : "couchages", name : "Orga", note: "Sainte-Victoire 3 · logistique", group: "orga",
    points : [[595,306],[598,388],[644,407],[643,302]]
  },
  { id : "stvictoire_4", type : "couchages", name : "Orga", note: "Sainte-Victoire 4 · logistique", group: "orga",
    points : [[647,298],[648,405],[687,404],[684,306]]
  },
  { id : "orga_1", type : "logistique", name : "Orga",
    points : [[484,450],[488,458],[491,467],[509,478],[522,457],[529,458],[531,434],[506,423]]
  },
  { id : "cuisine", type : "intendance", name : "Intendance",
    points : [[532,450],[543,458],[524,486],[509,478],[523,458],[531,460]]
  },
  { id : "emmargement", type : "logistique", name : "Emmargement", note: "Emmargement",
    points : [[285,203],[269,246],[286,262],[311,233]]
  },
  { id : "orga_2", type : "logistique", name : "Parking Logistique",
    points : [[544,472],[529,484],[554,502],[562,494]]
  },
  { id : "entree", type : "entree", name : "Entrée",
    points : [[99,36],[111,31],[113,38],[100,39]]
  },
  { id : "puit_1", type : "distribution", name : "Puit 1", note: "Bouffe", group: "bleu", color: "#14b8a6",
    points : [[374,381],[372,398],[413,430],[423,408],[414,397]]
  },
  { id : "puit_2", type : "couchages", name : "Puit 2", tentes: 7, group: "bleu",
    points : [[340,354],[372,377],[370,401],[415,435],[403,460],[331,394]]
  },
  { id : "puit_3", type : "couchages", name : "Puit 3", tentes: 6, group: "bleu",
    points : [[390,494],[320,420],[329,393],[403,462]]
  },
  { id : "puit_4", type : "couchages", name : "Puit 4", tentes: 7, group: "bleu",
    points : [[389,496],[319,423],[314,437],[338,488],[367,537]]
  },
  { id : "puit_et_1", type : "couchages", name : "Puit Etendu 1", tentes: 0, group: "bleu",
    points : [[260,309],[253,330],[324,382],[340,345]]
  },
  { id : "puit_et_2", type : "couchages", name : "Puit Etendu 2", tentes: 7, group: "bleu",
    points : [[251,334],[235,356],[311,426],[320,382]]
  },
  { id : "puit_super_et", type : "couchages", name : "Puit Super Etendu", note: "Dessus grillage", tentes: 7, group: "bleu",
    points : [[311,457],[310,514],[330,563],[360,541],[330,483]]
  },
  { id: "orange", type : "couchages", name: "Orange", note: "Sainte-Baume : sous-bois bas 15 tentes · champ 53 × 25 m 35 tentes · ligne élec 10 tentes · chemin 10 tentes", tentes: 70, color: "#f97316", group: "orange",
    points: [[297,436],[233,372],[202,464],[143,569],[135,591],[163,608],[156,651],[270,692],[317,726],[322,659],[314,575],[301,514],[305,447]]
  },
  { id : "distribution-orange", type : "distribution", name : "Distribution Orange", group: "orange", color: "#14b8a6",
    points : [[219,524],[203,564],[243,599],[270,568]]
  },
  { id : "garlaban", type : "couchages", name : "Compa", note: "Garlaban", group: "vert",
    points : [[438,479],[472,496],[485,510],[482,535],[474,549],[448,555],[418,536],[424,512]]
  },
];

/*
  { id : "id", type : "type", name : "name",
    points : [[0, 0], [10, 10]]
  },
*/