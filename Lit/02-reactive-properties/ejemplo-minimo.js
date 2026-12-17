// Reactive Properties
// Ejemplo mínimo para aislar el concepto.
// Consulta teoria.md para reglas, contexto y limitaciones.

import { LitElement, html } from "lit";

class ContadorLit extends LitElement {
  static properties = {
    count: { type: Number }
  };

  constructor() {
    super();
    this.count = 0;
  }

  render() {
    return html\`<button @click=\${() => this.count++}>
      Conteo: \${this.count}
    </button>\`;
  }
}
customElements.define("contador-lit", ContadorLit);
