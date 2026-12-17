// Subjects
// Ejemplo mínimo para aislar el concepto.
// Consulta teoria.md para reglas, contexto y limitaciones.

import { Subject } from "rxjs";

const mensajes$ = new Subject();

// Dos consumidores reciben la misma emisión.
mensajes$.subscribe(valor => console.log("A:", valor));
mensajes$.subscribe(valor => console.log("B:", valor));

mensajes$.next("Hola");
mensajes$.complete();
