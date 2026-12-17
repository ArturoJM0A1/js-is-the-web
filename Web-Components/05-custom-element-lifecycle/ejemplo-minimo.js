// Custom Element Lifecycle
// Ejemplo mínimo para aislar el concepto.
// Consulta teoria.md para reglas, contexto y limitaciones.

class RelojEstado extends HTMLElement {
  connectedCallback() {
    console.log("Conectado al documento");
  }

  disconnectedCallback() {
    console.log("Desconectado del documento");
  }

  adoptedCallback() {
    console.log("Adoptado en otro documento");
  }
}
customElements.define("reloj-estado", RelojEstado);
