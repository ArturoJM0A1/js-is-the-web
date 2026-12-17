// Objetos: variantes en distintos contextos.
// Cada bloque es independiente salvo que se indique lo contrario.

// Ficha de automóvil.
const auto = {
  marca: "Toyota",
  modelo: "Corolla",
  especificaciones: { combustible: "híbrido", puertas: 4 }
};
console.log(auto.especificaciones.combustible);

// Perfume con método.
const perfume = {
  marca: "Chanel",
  nombre: "N°5",
  etiqueta() {
    return this.marca + " " + this.nombre;
  }
};
console.log(perfume.etiqueta());

// Equipo de fútbol.
const equipo = { nombre: "Pumas", puntos: 12, victorias: 4 };
equipo.puntos += 3;
console.log(equipo);
