// Event Listeners
// Ejemplo mínimo para aislar el concepto.
// Consulta teoria.md para reglas, contexto y limitaciones.

// HTML esperado: <button id="guardar">Guardar</button>
const boton = document.querySelector("#guardar");

function manejarClick(evento) {
  console.log("Se hizo clic en:", evento.currentTarget.id);
}

boton?.addEventListener("click", manejarClick);
