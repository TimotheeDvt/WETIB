/* Chemins (smooth: courbe lissée passant par les points)
   Coordonnées en pixels de la photo (707 × 735). Mode édition : touche E. */
PLAN.paths = [
  // Relevé du terrain existant (à retyper : "vehicule", "secours", "pieton"...)
  { id: "route-ouest", type: "route", name: "Route Ouest", smooth: true,
    points: [[0,33],[50,31],[100,30],[130,22],[155,8],[165,0]] },
  { id: "route-nord", type: "route", name: "Route Nord", smooth: true,
    points: [[341,3],[520,88],[574,106],[625,129],[663,156],[700,166]] },
  { id: "piste", type: "vehicule", name: "Piste principale", smooth: true,
    points: [[101,32],[147,57],[179,89],[213,117],[243,145],[269,169],[277,192],[277,211],[267,246],[261,268],[258,295],[285,315],[314,336],[361,359],[402,373],[415,397],[430,413],[445,424],[467,444],[483,455],[494,471],[526,490],[539,497]] },
  { id: "chemin-orange", type: "pieton", name: "Chemin Orange", smooth: true,
    points: [[339,349],[332,365],[327,378],[318,412],[308,441],[300,478],[299,511],[285,546],[268,570]] },
  { id: "chemin-compa", type: "pieton", name: "Chemin Compa", smooth: true,
    points: [[429,412],[425,422],[422,429],[420,441],[425,456],[434,484],[444,507],[472,544],[493,566],[525,566],[544,534],[549,514],[539,504],[517,492],[503,480],[491,468]] },
  { id: "chemin-orga-farfa", type: "pieton", name: "Chemin Orga/Farfa", smooth: true,
    points: [[506,386],[512,389],[530,396],[555,389],[567,385],[592,390],[610,394],[633,391],[644,382],[658,380]] },
  { id: "secours-sud", type: "secours", name: "Secours", smooth: true,
    points: [[258,296],[250,321],[241,337],[232,358],[226,382],[218,404],[215,419],[224,440],[230,457],[214,489],[197,510],[181,517],[168,555],[169,571],[217,587],[244,602],[277,565],[298,520],[303,474],[309,454],[313,434],[326,388],[330,370],[339,349]] },
  { id: "secours-est", type: "secours", name: "Secours", smooth: true,
    points: [[312,438],[323,465],[338,494],[361,536],[378,567],[398,619],[409,642],[418,664],[431,671],[476,618],[513,589],[542,537],[549,509],[544,500],[539,497]] },
  { id: "secours-nord", type: "secours", name: "Secours", smooth: true,
    points: [[273,175],[297,198],[321,225],[361,269],[403,299],[424,306],[484,299],[533,296],[588,302],[622,303],[678,290]] },
  { id: "depose", type: "vehicule", name: "Dépose minute", smooth: true,
    points: [[152,61],[133,83],[114,104],[101,99],[91,89],[89,77],[99,70],[110,61],[122,49],[124, 44]] },
 ];
