// Modules (Import / Export): variantes en distintos contextos.
// Cada bloque es independiente salvo que se indique lo contrario.

// archivo: catalogo-autos.js
export const autos = ["Civic", "Corolla"];
export function buscarAuto(modelo) {
  return autos.find(auto => auto === modelo);
}

// archivo: catalogo-perfumes.js
const perfumes = ["Dior", "Chanel"];
export default perfumes;

// archivo: equipos.js
export const equipos = ["Pumas", "Tigres"];

// archivo: app.js
import perfumes from "./catalogo-perfumes.js";
import { autos, buscarAuto } from "./catalogo-autos.js";
import { equipos } from "./equipos.js";

console.log(autos, buscarAuto("Civic"), perfumes, equipos);
