// Métodos de Arrays: variantes en distintos contextos.
// Cada bloque es independiente salvo que se indique lo contrario.

// Autos disponibles para venta.
const autos = [
  { modelo: "Civic", precio: 280000, disponible: true },
  { modelo: "Corolla", precio: 310000, disponible: false }
];
const disponibles = autos.filter(auto => auto.disponible);
const modelos = disponibles.map(auto => auto.modelo);

// Marcas de perfumes sin duplicados.
const marcas = ["Dior", "Chanel", "Dior", "Prada"];
const marcasUnicas = [...new Set(marcas)];

// Puntos anotados por un equipo en sus últimos partidos.
const puntos = [3, 1, 3, 0, 3];
const totalPuntos = puntos.reduce((suma, valor) => suma + valor, 0);
const obtuvoVictoria = puntos.some(valor => valor === 3);

console.log({ modelos, marcasUnicas, totalPuntos, obtuvoVictoria });
