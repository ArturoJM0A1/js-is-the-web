// Tipos de datos
// Ejemplo mínimo para aislar el concepto.
// Consulta teoria.md para reglas, contexto y limitaciones.

const nombre = "Arturo";      // string
const edad = 28;              // number
const activo = true;          // boolean
const identificador = 9007199254740993n; // bigint
const simbolo = Symbol("id"); // symbol
const indefinido = undefined;
const nulo = null;
const perfil = { nombre };    // object

console.log(typeof nombre, typeof edad, typeof activo);
console.log(typeof nulo); // "object" (peculiaridad histórica)
console.log(Array.isArray([1, 2, 3])); // true
