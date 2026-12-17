// Event Listeners: variantes en distintos contextos.
// Cada bloque es independiente salvo que se indique lo contrario.

// Botón para marcar un automóvil como favorito.
document.querySelector("#favorito-auto")?.addEventListener("click", () => {
  console.log("Automóvil agregado a favoritos");
});

// Leer una búsqueda de perfumes.
document.querySelector("#buscar-perfume")?.addEventListener("input", evento => {
  console.log("Búsqueda:", evento.target.value);
});

// Evitar el envío tradicional de un formulario de equipo.
document.querySelector("#form-equipo")?.addEventListener("submit", evento => {
  evento.preventDefault();
  console.log("Formulario procesado por JavaScript");
});

// Delegación: un listener para todos los botones de una lista.
document.querySelector("#lista-equipos")?.addEventListener("click", evento => {
  const boton = evento.target.closest("button[data-equipo]");
  if (boton) console.log("Equipo:", boton.dataset.equipo);
});
