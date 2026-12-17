// Event Binding (@event)
// Ejemplo mínimo para aislar el concepto.
// Consulta teoria.md para reglas, contexto y limitaciones.

import { LitElement, html } from "lit";

class BotonLit extends LitElement {
  manejarClick(evento) {
    console.log("Click en:", evento.currentTarget);
  }

  render() {
    return html\`<button @click=\${this.manejarClick}>Presionar</button>\`;
  }
}
customElements.define("boton-lit", BotonLit);
