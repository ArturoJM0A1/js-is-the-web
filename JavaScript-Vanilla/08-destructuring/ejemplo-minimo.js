// Destructuring
// Ejemplo mínimo para aislar el concepto.
// Consulta teoria.md para reglas, contexto y limitaciones.

const usuario = { nombre: "Ana", edad: 30 };

// Extraer propiedades y renombrar una variable.
const { nombre, edad: anios, pais = "México" } = usuario;

// Extraer posiciones de un array.
const coordenadas = [19.4, -99.1];
const [latitud, longitud] = coordenadas;

console.log(nombre, anios, pais, latitud, longitud);
