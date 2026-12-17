// DOM Manipulation: variantes en distintos contextos.
// Cada bloque es independiente salvo que se indique lo contrario.

// Renderizar automóviles en una lista.
const listaAutos = document.querySelector("#autos");
if (listaAutos) {
  for (const modelo of ["Civic", "Corolla", "Mazda 3"]) {
    const elemento = document.createElement("li");
    elemento.textContent = modelo;
    listaAutos.append(elemento);
  }
}

// Actualizar información de perfume.
const nombrePerfume = document.querySelector("[data-perfume]");
if (nombrePerfume) {
  nombrePerfume.textContent = "Chanel N°5";
}

// Cambiar estado visual de un equipo.
const tarjetaEquipo = document.querySelector(".equipo");
tarjetaEquipo?.classList.toggle("seleccionado");
