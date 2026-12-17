// Lifecycle Methods: variantes en distintos contextos.
// Cada bloque es independiente salvo que se indique lo contrario.

import { LitElement, html } from "lit";

// Auto: preparar precio antes de renderizar.
class AutoLifecycle extends LitElement {
  static properties = { price: { type: Number }, total: { state: true } };
  constructor() { super(); this.price = 200000; this.total = 0; }
  willUpdate(changed) {
    if (changed.has("price")) this.total = this.price * 1.16;
  }
  render() { return html\`<p>Total: \${this.total}</p>\`; }
}
customElements.define("auto-lifecycle", AutoLifecycle);

// Perfume: consultar nodo al primer render.
class PerfumeLifecycle extends LitElement {
  firstUpdated() { console.log(this.shadowRoot.querySelector("p")); }
  render() { return html\`<p>Chanel N°5</p>\`; }
}
customElements.define("perfume-lifecycle", PerfumeLifecycle);

// Equipo: control de conexión.
class TeamLifecycle extends LitElement {
  connectedCallback() { super.connectedCallback(); console.log("Equipo conectado"); }
  disconnectedCallback() { console.log("Equipo desconectado"); super.disconnectedCallback(); }
  render() { return html\`<span>Pumas</span>\`; }
}
customElements.define("team-lifecycle", TeamLifecycle);
