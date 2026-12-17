// Custom Events
// Ejemplo mínimo para aislar el concepto.
// Consulta teoria.md para reglas, contexto y limitaciones.

class BotonAccion extends HTMLElement {
  connectedCallback() {
    this.innerHTML = "<button type='button'>Guardar</button>";
    this.querySelector("button").addEventListener("click", () => {
      this.dispatchEvent(new CustomEvent("producto-guardado", {
        detail: { id: 42 },
        bubbles: true,
        composed: true
      }));
    });
  }
}
customElements.define("boton-accion", BotonAccion);

// Consumidor:
// document.addEventListener("producto-guardado", e => console.log(e.detail));
