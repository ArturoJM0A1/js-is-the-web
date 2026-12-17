// Schedulers
// Ejemplo mínimo para aislar el concepto.
// Consulta teoria.md para reglas, contexto y limitaciones.

import { of, asyncScheduler } from "rxjs";
import { observeOn } from "rxjs/operators";

console.log("Antes");

of("A", "B").pipe(
  observeOn(asyncScheduler)
).subscribe(valor => console.log("Valor:", valor));

console.log("Después"); // se imprime antes de las notificaciones
