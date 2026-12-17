// Observers
// Ejemplo mínimo para aislar el concepto.
// Consulta teoria.md para reglas, contexto y limitaciones.

import { of } from "rxjs";

const observer = {
  next: value => console.log("Recibido:", value),
  error: error => console.error("Falló:", error),
  complete: () => console.log("Secuencia completa")
};

of("A", "B", "C").subscribe(observer);
