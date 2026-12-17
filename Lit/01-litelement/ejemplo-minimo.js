// LitElement
// Ejemplo mínimo para aislar el concepto.
// Consulta teoria.md para reglas, contexto y limitaciones.

import { LitElement, html, css } from "lit";

class SaludoLit extends LitElement {
  static styles = css\`:host { display: block; }\`;

  render() {
    return html\`<p>Hola desde Lit</p>\`;
  }
}

customElements.define("saludo-lit", SaludoLit);

// HTML: <saludo-lit></saludo-lit>
