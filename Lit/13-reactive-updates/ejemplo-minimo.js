// Reactive Updates
// Ejemplo mínimo para aislar el concepto.
// Consulta teoria.md para reglas, contexto y limitaciones.

import { LitElement, html } from "lit";

class ActualizacionLit extends LitElement {
  static properties = { count: { type: Number } };
  constructor() {
    super();
    this.count = 0;
  }

  async incrementar() {
    this.count += 1;
    await this.updateComplete; // esperar el render solicitado
    console.log(this.shadowRoot.textContent);
  }

  render() {
    return html\`<button @click=\${this.incrementar}>Conteo: \${this.count}</button>\`;
  }
}
customElements.define("actualizacion-lit", ActualizacionLit);
