// Render Method
// Ejemplo mínimo para aislar el concepto.
// Consulta teoria.md para reglas, contexto y limitaciones.

import { LitElement, html } from "lit";

class EstadoRender extends LitElement {
  static properties = { ready: { type: Boolean } };

  constructor() {
    super();
    this.ready = false;
  }

  render() {
    return html\`<p>\${this.ready ? "Listo" : "Cargando"}</p>\`;
  }
}
customElements.define("estado-render", EstadoRender);
