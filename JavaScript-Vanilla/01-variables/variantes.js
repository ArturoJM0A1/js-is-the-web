// Variables (let, const, var): variantes en distintos contextos.
// Cada bloque es independiente salvo que se indique lo contrario.

// 1. Constante para configuración.
const API_BASE = "https://api.ejemplo.com";

// 2. let para un acumulador que cambia.
let total = 0;
for (const precio of [120, 80, 45]) {
  total += precio;
}

// 3. const para una colección cuya referencia no cambia.
const marcas = ["Chanel", "Dior"];
marcas.push("Hermès");

// 4. var: ejemplo legado; evita usarlo en código nuevo.
function ejemploLegado() {
  var equipo = "Pumas";
  if (true) {
    var equipo = "América"; // redeclara la misma variable de función
  }
  return equipo;
}

console.log(API_BASE, total, marcas, ejemploLegado());
