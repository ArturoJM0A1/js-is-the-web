// Directives
// Ejemplo mínimo para aislar el concepto.
// Consulta teoria.md para reglas, contexto y limitaciones.

import { LitElement, html } from "lit";
import { ifDefined } from "lit/directives/if-defined.js";

class EnlaceDirectiva extends LitElement {
  static properties = { url: { type: String } };
  constructor() {
    super();
    this.url = undefined;
  }

  render() {
    return html\`<a href=\${ifDefined(this.url)}>Abrir recurso</a>\`;
  }
}
customElements.define("enlace-directiva", EnlaceDirectiva);
