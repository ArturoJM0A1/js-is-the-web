// Modules (Import / Export)
// Ejemplo mínimo para aislar el concepto.
// Consulta teoria.md para reglas, contexto y limitaciones.

// archivo: calculadora.js
export function sumar(a, b) {
  return a + b;
}
export const IVA = 0.16;

// archivo: app.js
import { sumar, IVA } from "./calculadora.js";

console.log(sumar(100, 50));
console.log(100 * (1 + IVA));

// HTML: <script type="module" src="./app.js"></script>
