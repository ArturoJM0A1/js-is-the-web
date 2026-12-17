// HTML Templates
// Ejemplo mínimo para aislar el concepto.
// Consulta teoria.md para reglas, contexto y limitaciones.

// HTML: <template id="fila"><li class="item"></li></template>
//       <ul id="lista"></ul>
const plantilla = document.querySelector("#fila");
const lista = document.querySelector("#lista");

function agregarItem(texto) {
  const fragmento = plantilla.content.cloneNode(true);
  fragmento.querySelector(".item").textContent = texto;
  lista.append(fragmento);
}

agregarItem("Primer elemento");
