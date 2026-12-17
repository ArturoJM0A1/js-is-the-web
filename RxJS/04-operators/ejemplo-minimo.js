// Operators
// Ejemplo mínimo para aislar el concepto.
// Consulta teoria.md para reglas, contexto y limitaciones.

import { of } from "rxjs";
import { filter, map } from "rxjs/operators";

of(1, 2, 3, 4, 5).pipe(
  filter(numero => numero % 2 === 0),
  map(numero => numero * 10)
).subscribe(valor => console.log(valor)); // 20, 40
