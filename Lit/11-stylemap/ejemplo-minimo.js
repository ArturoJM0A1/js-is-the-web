// styleMap
// Ejemplo mínimo para aislar el concepto.
// Consulta teoria.md para reglas, contexto y limitaciones.

import { LitElement, html } from "lit";
import { styleMap } from "lit/directives/style-map.js";

class BarraProgreso extends LitElement {
  static properties = { progress: { type: Number } };
  constructor() {
    super();
    this.progress = 60;
  }

  render() {
    const styles = { width: this.progress + "%", height: "12px" };
    return html\`<div style=\${styleMap(styles)}></div>\`;
  }
}
customElements.define("barra-progreso", BarraProgreso);
