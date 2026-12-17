// Shadow DOM
// Ejemplo mínimo para aislar el concepto.
// Consulta teoria.md para reglas, contexto y limitaciones.

class CajaAislada extends HTMLElement {
  constructor() {
    super();
    const raiz = this.attachShadow({ mode: "open" });

    // Este estilo solo afecta al contenido del Shadow Root.
    raiz.innerHTML = \`
      <style>p { color: darkblue; }</style>
      <p>Contenido encapsulado</p>
    \`;
  }
}
customElements.define("caja-aislada", CajaAislada);

// HTML: <caja-aislada></caja-aislada>
