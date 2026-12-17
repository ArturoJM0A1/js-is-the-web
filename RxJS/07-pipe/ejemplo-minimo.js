// Pipe
// Ejemplo mínimo para aislar el concepto.
// Consulta teoria.md para reglas, contexto y limitaciones.

import { of } from "rxjs";
import { map, filter } from "rxjs/operators";

const resultado$ = of(2, 4, 6, 8).pipe(
  filter(valor => valor > 4),
  map(valor => valor * 2)
);

resultado$.subscribe(console.log); // 12, 16
