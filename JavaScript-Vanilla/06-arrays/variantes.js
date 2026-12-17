// Arrays: variantes en distintos contextos.
// Cada bloque es independiente salvo que se indique lo contrario.

// 1. Automóviles.
const autos = ["Civic", "Corolla"];
autos.push("Mazda 3");
console.log(autos);

// 2. Marcas de perfumes.
const perfumes = ["Dior", "Chanel", "Hermès"];
const perfumesOrdenados = [...perfumes].sort();
console.log(perfumesOrdenados);

// 3. Equipos de fútbol.
const equipos = ["Pumas", "América", "Cruz Azul"];
const equiposConNuevo = [...equipos, "Tigres"];
console.log(equiposConNuevo);

// 4. Inventario numérico con orden ascendente.
const existencias = [12, 3, 25, 8];
existencias.sort((a, b) => a - b);
console.log(existencias);
