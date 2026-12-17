// Tipos de datos: variantes en distintos contextos.
// Cada bloque es independiente salvo que se indique lo contrario.

// Datos de un vehículo.
const auto = { marca: "Toyota", anio: 2022, electrico: false };
console.log(typeof auto.anio); // number

// Catálogo de perfumes.
const perfumes = ["Dior Sauvage", "Bleu de Chanel"];
console.log(Array.isArray(perfumes)); // true

// Estadística: undefined no es lo mismo que null.
const resultado = { valor: null };
console.log(resultado.valor === null); // true
console.log(resultado.noExiste === undefined); // true

// NaN debe comprobarse con Number.isNaN.
const conversion = Number("no es un número");
console.log(Number.isNaN(conversion)); // true
