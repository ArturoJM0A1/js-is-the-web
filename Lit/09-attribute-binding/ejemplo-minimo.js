// Attribute Binding (?attribute)
// Ejemplo mínimo para aislar el concepto.
// Consulta teoria.md para reglas, contexto y limitaciones.

import { LitElement, html } from "lit";

class ControlAtributo extends LitElement {
  static properties = { blocked: { type: Boolean } };
  constructor() {
    super();
    this.blocked = true;
  }

  render() {
    return html\`
      <button ?disabled=\${this.blocked}>Enviar</button>
    \`;
  }
}
customElements.define("control-atributo", ControlAtributo);
