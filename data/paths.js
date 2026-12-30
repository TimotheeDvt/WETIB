/* Chemins (smooth: courbe lissée passant par les points)
   Coordonnées en pixels de la photo (735 × 707). Mode édition : touche E.
   hidden (optionnel) : true = élément masqué (plutôt que de le commenter) */
PLAN.paths = [
  { id: "route-ouest", type: "route", name: "Route Ouest", smooth: true,
    points: [[33,707],[31,657],[30,607],[22,577],[8,552],[0,542]] },
  { id: "route-nord", type: "route", name: "Route Nord", smooth: true,
    points: [[3,366],[88,187],[106,133],[129,82],[156,44],[166,7]] },
  { id: "piste", type: "vehicule", name: "Piste principale", smooth: true,
    points: [[32,606],[57,560],[89,528],[117,494],[145,464],[169,438],[192,430],[211,430],[246,440],[268,446],[295,449],[315,422],[336,393],[359,346],[373,305],[397,292],[413,277],[424,262],[444,240],[455,224],[471,213],[490,181],[497,168]] },
  { id: "chemin-orange", type: "pieton", name: "Chemin Orange", smooth: true,
    points: [[349,368],[365,375],[378,380],[412,389],[441,399],[478,407],[511,408],[546,422],[570,439]] },
  { id: "chemin-orange", type: "pieton", name: "Chemin Orange", smooth: true,
    points: [[440,399],[429,398],[412,416],[393,444],[372,469],[362,475],[353,473]] },
  { id: "chemin-compa", type: "pieton", name: "Chemin Compa", smooth: true,
    points: [[412,278],[422,282],[429,285],[441,287],[456,282],[484,273],[507,263],[544,235],[566,214],[566,182],[534,163],[514,158],[504,168],[492,190],[480,204],[468,216]] },
  { id: "chemin-orga-farfa", type: "secours", name: "Chemin Orga/Farfa", smooth: true,
    points: [[454,224],[440,206],[416,194],[404,192],[396,177],[389,152],[385,140],[390,115],[394,97],[391,74],[387,56],[385,26],[334,23],[295,23],[290,29]] },
  { id: "chemin-orga-farfa-pieton", type: "pieton", name: "Chemin Orga/Farfa", smooth: true,
    points: [[386,201],[389,195],[396,177],[389,152],[385,140],[390,115],[394,97],[391,74],[382,63],[380,49]] },
  { id: "secours-sud", type: "secours", name: "Secours", smooth: true,
    points: [[296,449],[321,457],[337,466],[358,475],[382,481],[404,489],[419,492],[440,483],[457,477],[489,493],[510,510],[517,526],[555,539],[571,538],[587,490],[602,463],[565,430],[520,409],[474,404],[454,398],[434,394],[388,381],[370,377],[349,368]] },
  { id: "secours-est", type: "secours", name: "Secours", smooth: true,
    points: [[438,395],[465,384],[494,369],[536,346],[567,329],[619,309],[642,298],[664,289],[671,276],[618,231],[589,194],[537,165],[509,158],[500,163],[497,168]] },
  { id: "secours-nord", type: "secours", name: "Secours", smooth: true,
    points: [[175,434],[198,410],[225,386],[269,346],[299,304],[306,283],[299,223],[296,174],[302,119],[303,85],[290,29]] },
  { id: "depose", type: "vehicule", name: "Dépose minute", smooth: true,
    points: [[61,555],[83,574],[104,593],[99,606],[89,616],[77,618],[70,608],[61,597],[49,585],[44,583]] },
];
