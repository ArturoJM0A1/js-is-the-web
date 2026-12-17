// Component Composition
// Ejemplo mínimo para aislar el concepto.
// Consulta teoria.md para reglas, contexto y limitaciones.

class PrecioProducto extends HTMLElement {
  connectedCallback() {
    this.textContent = "$250";
  }
}
customElements.define("precio-producto", PrecioProducto);

class TarjetaProducto extends HTMLElement {
  constructor() {
    super();
    const root = this.attachShadow({ mode: "open" });
    root.innerHTML = "<article><h2><slot></slot></h2><precio-producto></precio-producto></article>";
  }
}
customElements.define("tarjeta-producto", TarjetaProducto);

// HTML: <tarjeta-producto>Producto de ejemplo</tarjeta-producto>
