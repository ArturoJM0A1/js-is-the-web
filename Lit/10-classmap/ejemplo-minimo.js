// classMap
// Ejemplo mínimo para aislar el concepto.
// Consulta teoria.md para reglas, contexto y limitaciones.

import { LitElement, html } from "lit";
import { classMap } from "lit/directives/class-map.js";

class TarjetaClase extends LitElement {
  static properties = { selected: { type: Boolean } };
  constructor() {
    super();
    this.selected = false;
  }

  render() {
    const classes = { selected: this.selected, muted: !this.selected };
    return html\`<article class=\${classMap(classes)}>Elemento</article>\`;
  }
}
customElements.define("tarjeta-clase", TarjetaClase);
