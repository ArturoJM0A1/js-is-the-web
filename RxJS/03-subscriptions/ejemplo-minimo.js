// Subscriptions
// Ejemplo mínimo para aislar el concepto.
// Consulta teoria.md para reglas, contexto y limitaciones.

import { interval } from "rxjs";

const subscription = interval(1000).subscribe(valor => {
  console.log("Tick:", valor);
});

// Cancelar después de una condición o al destruir el consumidor.
setTimeout(() => {
  subscription.unsubscribe();
  console.log("Suscripción cancelada");
}, 3500);
