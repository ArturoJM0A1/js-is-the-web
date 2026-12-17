// Spread y Rest Operators: variantes en distintos contextos.
// Cada bloque es independiente salvo que se indique lo contrario.

// Combinar inventarios de automóviles.
const autosAgenciaA = ["Civic", "Corolla"];
const autosAgenciaB = ["Mazda 3", "Jetta"];
const inventario = [...autosAgenciaA, ...autosAgenciaB];

// Añadir una marca de perfume sin modificar el original.
const marcas = ["Dior", "Chanel"];
const marcasActualizadas = [...marcas, "Prada"];

// Separar al capitán del resto del equipo.
const [capitan, ...restoDelEquipo] = ["Alex", "Luis", "Mario", "Diego"];

// Parámetros de puntuación.
const maximo = (...puntos) => Math.max(...puntos);

console.log(inventario, marcasActualizadas, capitan, restoDelEquipo, maximo(2, 5, 3));
