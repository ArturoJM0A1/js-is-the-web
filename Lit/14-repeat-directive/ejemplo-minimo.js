// Repeat Directive
// Ejemplo mínimo para aislar el concepto.
// Consulta teoria.md para reglas, contexto y limitaciones.

import { LitElement, html } from "lit";
import { repeat } from "lit/directives/repeat.js";

class ListaRepeat extends LitElement {
  constructor() {
    super();
    this.items = [
      { id: 1, name: "Ana" },
      { id: 2, name: "Luis" }
    ];
  }

  render() {
    return html\`<ul>
      \${repeat(this.items, item => item.id,
        item => html\`<li>\${item.name}</li>\`)}
    </ul>\`;
  }
}
customElements.define("lista-repeat", ListaRepeat);
