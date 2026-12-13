/* Zones (polygones colorés)
   Coordonnées en pixels de la photo (707 × 735). Mode édition : touche E.
   color (optionnel) : remplace la couleur du type, ex. color: "#e11d48" */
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
  { id : "bleu", type : "couchages", name : "Bleus", color: "BLUE",
    points : [[311,233],[290,259],[362,323],[392,318],[422,328],[427,310],[355,253],[329,227]]
  },
  { id : "stvictoire_1", type : "couchages", name : "AEC",
    points : [[502,316],[511,383],[545,397],[539,308]]
  },
  { id : "stvictoire_2", type : "couchages", name : "Farfa", color : "LIGHTGREEN",
    points : [[544,306],[551,395],[594,390],[594,305]]
  },
  { id : "stvictoire_3", type : "couchages", name : "Orga", color : "violet",
    points : [[595,306],[598,388],[644,407],[643,302]]
  },
  { id : "stvictoire_4", type : "couchages", name : "Orga", color : "violet",
    points : [[647,298],[648,405],[687,404],[684,306]]
  },
  { id : "orga_1", type : "logistique", name : "Orga", color : "violet",
    points : [[507,422],[482,449],[526,483],[548,469],[537,438]]
  },
  { id : "orga_2", type : "logistique", name : "Parking Logistique",
    points : [[544,472],[529,484],[554,502],[562,494]]
  },
  { id : "entree", type : "entree", name : "Entrée",
    points : [[99,36],[111,31],[113,38],[100,39]]
  },
  { id : "puit_1", type : "intendance", name : "Puit 1", color : "RED",
    points : [[398,391],[394,407],[418,424],[431,406]]
  },
  { id : "puit_2", type : "couchages", name : "Puit 2", color : "RED",
    points : [[393,412],[382,428],[413,448],[417,428]]
  },
  { id : "puit_3", type : "couchages", name : "Puit 3", color : "RED",
    points : [[380,431],[369,449],[399,477],[412,450]]
  },
  { id : "puit_4", type : "couchages", name : "Puit 4", color : "RED",
    points : [[368,455],[342,479],[369,531],[397,480]]
  },
  { id : "puit_et_1", type : "couchages", name : "Puit Etendu 1", color : "RED",
    points : [[260,309],[253,330],[324,382],[340,345]]
  },
  { id : "puit_et_2", type : "couchages", name : "Puit Etendu 2", color : "RED",
    points : [[251,334],[235,356],[311,426],[320,382]]
  },
  { id : "puit_super_et", type : "couchages", name : "Puit Super Etendu", color : "RED",
    points : [[311,457],[310,514],[330,563],[360,541],[330,483]]
  },
  // { id : "puit", type : "couchages", name : "Rouge", color : "RED",
  //   points : [[257,301],[253,325],[230,367],[308,437],[305,511],[327,560],[369,538],[421,423],[435,406],[393,386],[339,353]]
  // },
  { id: "stbaume_champs", type: "couchages", name: "Orange", color: "ORANGE",
    points: [[297,436],[233,372],[202,464],[143,569],[135,591],[163,608],[156,651],[270,692],[317,726],[322,659],[314,575],[301,514],[305,447]]
  },
  { id : "garlaban", type : "couchages", name : "Compa", color : "DARKGREEN",
    points : [[430,425],[378,531],[433,642],[539,507]]
  },
];

/*
  { id : "id", type : "type", name : "name",
    points : [[0, 0], [10, 10]]
  },
*/