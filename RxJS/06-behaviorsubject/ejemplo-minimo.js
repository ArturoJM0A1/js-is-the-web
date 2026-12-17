// BehaviorSubject
// Ejemplo mínimo para aislar el concepto.
// Consulta teoria.md para reglas, contexto y limitaciones.

import { BehaviorSubject } from "rxjs";

const contador$ = new BehaviorSubject(0);

// Recibe inmediatamente el valor actual: 0.
contador$.subscribe(valor => console.log("Contador:", valor));

contador$.next(1);
contador$.next(2);

console.log("Valor actual:", contador$.value);
