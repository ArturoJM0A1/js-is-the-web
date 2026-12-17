// Schedulers: variantes en distintos contextos.
// Cada bloque es independiente salvo que se indique lo contrario.

import { of, asyncScheduler, animationFrameScheduler } from "rxjs";
import { observeOn } from "rxjs/operators";

// Autos: diferir notificaciones del catálogo.
of("Civic", "Corolla").pipe(
  observeOn(asyncScheduler)
).subscribe(auto => console.log("Auto:", auto));

// Perfumes: coordinar una actualización visual con animation frame.
of("Dior").pipe(
  observeOn(animationFrameScheduler)
).subscribe(marca => console.log("Render perfume:", marca));

// Equipos: secuencia programada de datos.
of("Pumas", "Tigres").pipe(
  observeOn(asyncScheduler)
).subscribe(equipo => console.log("Equipo:", equipo));

// La elección del scheduler cambia el momento de ejecución,
// no el significado de los datos emitidos.
