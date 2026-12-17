// Component Composition
// Ejemplo mínimo para aislar el concepto.
// Consulta teoria.md para reglas, contexto y limitaciones.

import { LitElement, html } from "lit";

class PrecioSimple extends LitElement {
  render() { return html\`<span>$250</span>\`; }
}
customElements.define("precio-simple", PrecioSimple);

class ProductoCompuesto extends LitElement {
  render() {
    return html\`<article>
      <h2><slot></slot></h2>
      <precio-simple></precio-simple>
    </article>\`;
  }
}
customElements.define("producto-compuesto", ProductoCompuesto);

// HTML: <producto-compuesto>Artículo</producto-compuesto>
