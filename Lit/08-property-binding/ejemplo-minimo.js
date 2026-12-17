// Property Binding (.property)
// Ejemplo mínimo para aislar el concepto.
// Consulta teoria.md para reglas, contexto y limitaciones.

import { LitElement, html } from "lit";

class ConsumidorObjeto extends LitElement {
  render() {
    const usuario = { nombre: "Ana", rol: "admin" };
    return html\`<visor-usuario .user=\${usuario}></visor-usuario>\`;
  }
}
customElements.define("consumidor-objeto", ConsumidorObjeto);

// El elemento visor-usuario debe implementar una propiedad user.
