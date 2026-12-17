// Spread y Rest Operators
// Ejemplo mínimo para aislar el concepto.
// Consulta teoria.md para reglas, contexto y limitaciones.

const numeros = [1, 2, 3];
const copia = [...numeros, 4]; // spread: expande elementos

const usuario = { nombre: "Ana", activo: true };
const actualizado = { ...usuario, activo: false }; // sobrescribe

function sumar(...valores) { // rest: agrupa argumentos
  return valores.reduce((total, valor) => total + valor, 0);
}

console.log(copia, actualizado, sumar(2, 4, 6));
