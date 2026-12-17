// Observables
// Ejemplo mínimo para aislar el concepto.
// Consulta teoria.md para reglas, contexto y limitaciones.

import { Observable } from "rxjs";

// El productor define la secuencia.
const conteo$ = new Observable(subscriber => {
  subscriber.next(1);
  subscriber.next(2);
  subscriber.next(3);
  subscriber.complete();
});

// La suscripción activa la emisión.
conteo$.subscribe({
  next: valor => console.log("Valor:", valor),
  complete: () => console.log("Terminado")
});
