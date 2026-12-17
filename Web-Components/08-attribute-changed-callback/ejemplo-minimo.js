// attributeChangedCallback()
// Ejemplo mínimo para aislar el concepto.
// Consulta teoria.md para reglas, contexto y limitaciones.

class EtiquetaProducto extends HTMLElement {
  static get observedAttributes() {
    return ["nombre"];
  }

  attributeChangedCallback(nombre, anterior, nuevo) {
    if (nombre === "nombre" && anterior !== nuevo) {
      this.textContent = nuevo ?? "Sin nombre";
    }
  }

  connectedCallback() {
    this.textContent = this.getAttribute("nombre") ?? "Sin nombre";
  }
}
customElements.define("etiqueta-producto", EtiquetaProducto);

// HTML: <etiqueta-producto nombre="Inicial"></etiqueta-producto>
