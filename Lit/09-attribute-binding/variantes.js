// Attribute Binding (?attribute): variantes en distintos contextos.
// Cada bloque es independiente salvo que se indique lo contrario.

import { LitElement, html } from "lit";

// Auto: atributo booleano de disponibilidad.
class AutoAttributeBinding extends LitElement {
  static properties = { sold: { type: Boolean } };
  constructor() { super(); this.sold = false; }
  render() { return html\`<button ?disabled=\${this.sold}>Comprar</button>\`; }
}
customElements.define("auto-attribute-binding", AutoAttributeBinding);

// Perfume: atributo title de texto.
class PerfumeAttributeBinding extends LitElement {
  render() { return html\`<span title="Chanel N°5">Perfume</span>\`; }
}
customElements.define("perfume-attribute-binding", PerfumeAttributeBinding);

// Equipo: atributo aria-label para accesibilidad.
class TeamAttributeBinding extends LitElement {
  render() {
    const team = "Pumas";
    return html\`<button aria-label=\${"Ver equipo " + team}>Ver</button>\`;
  }
}
customElements.define("team-attribute-binding", TeamAttributeBinding);
