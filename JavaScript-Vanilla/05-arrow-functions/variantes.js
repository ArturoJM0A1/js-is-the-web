// Arrow Functions: variantes en distintos contextos.
// Cada bloque es independiente salvo que se indique lo contrario.

// Convertir precios de automóviles.
const preciosAutos = [180000, 250000, 320000];
const preciosConImpuesto = preciosAutos.map(precio => precio * 1.16);

// Normalizar nombres de perfumes.
const perfumes = ["dior sauvage", "bleu de chanel"];
const nombres = perfumes.map(nombre => nombre.toUpperCase());

// Crear objetos para jugadores.
const nombresJugadores = ["Alex", "Luis"];
const jugadores = nombresJugadores.map((nombre, indice) => ({
  id: indice + 1,
  nombre
}));

console.log(preciosConImpuesto, nombres, jugadores);
