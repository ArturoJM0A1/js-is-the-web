// Pipe: variantes en distintos contextos.
// Cada bloque es independiente salvo que se indique lo contrario.

import { from, of } from "rxjs";
import { filter, map, tap } from "rxjs/operators";

// Autos: filtrar y convertir a etiqueta.
const autos$ = from(["Civic", "Corolla", "Mazda 3"]).pipe(
  filter(modelo => modelo !== "Corolla"),
  map(modelo => "Auto: " + modelo)
);
autos$.subscribe(console.log);

// Perfumes: aplicar impuesto en una tubería.
const precios$ = of(1000, 1500).pipe(
  map(precio => precio * 1.16),
  tap(total => console.log("Calculado:", total))
);
precios$.subscribe();

// Equipos: transformar puntos y filtrar clasificación.
const puntos$ = of(0, 1, 3, 3).pipe(
  filter(puntos => puntos >= 3),
  map(puntos => ({ puntos, clasifica: true }))
);
puntos$.subscribe(console.log);
