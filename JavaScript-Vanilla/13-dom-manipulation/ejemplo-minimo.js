// DOM Manipulation
// Ejemplo mínimo para aislar el concepto.
// Consulta teoria.md para reglas, contexto y limitaciones.

// Este ejemplo requiere un elemento <div id="app"></div> en el HTML.
const app = document.querySelector("#app");

if (app) {
  const titulo = document.createElement("h2");
  titulo.textContent = "Catálogo de productos";
  titulo.classList.add("titulo");

  app.append(titulo);
  app.setAttribute("data-renderizado", "true");
}
