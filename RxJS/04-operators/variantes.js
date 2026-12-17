// Operators: variantes en distintos contextos.
// Cada bloque es independiente salvo que se indique lo contrario.

import { from } from "rxjs";
import { filter, map, tap } from "rxjs/operators";

// Autos: conservar modelos disponibles y obtener nombres.
from([
  { modelo: "Civic", disponible: true },
  { modelo: "Corolla", disponible: false }
]).pipe(
  filter(auto => auto.disponible),
  map(auto => auto.modelo),
  tap(modelo => console.log("Disponible:", modelo))
).subscribe();

// Perfumes: convertir precio a precio con impuesto.
from([1200, 1800, 2400]).pipe(
  map(precio => precio * 1.16)
).subscribe(total => console.log("Total:", total));

// Equipos: filtrar puntajes positivos.
from([3, 0, 1, 3]).pipe(
  filter(puntos => puntos > 0)
).subscribe(puntos => console.log("Puntos:", puntos));
