// Tagged Template Literals (html)
// Ejemplo mínimo para aislar el concepto.
// Consulta teoria.md para reglas, contexto y limitaciones.

import { LitElement, html } from "lit";

class SaludoTemplate extends LitElement {
  static properties = { name: { type: String } };
  constructor() {
    super();
    this.name = "Arturo";
  }

  render() {
    return html\`<h2>Hola, \${this.name}</h2>\`;
  }
}
customElements.define("saludo-template", SaludoTemplate);
