// Lifecycle Methods
// Ejemplo mínimo para aislar el concepto.
// Consulta teoria.md para reglas, contexto y limitaciones.

import { LitElement, html } from "lit";

class CicloLit extends LitElement {
  static properties = { name: { type: String } };

  constructor() {
    super();
    this.name = "Lit";
  }

  firstUpdated() {
    console.log("Primer render terminado");
  }

  updated(changedProperties) {
    if (changedProperties.has("name")) {
      console.log("Cambió name");
    }
  }

  render() {
    return html\`<p>Hola \${this.name}</p>\`;
  }
}
customElements.define("ciclo-lit", CicloLit);
