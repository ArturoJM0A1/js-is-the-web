// Render Method: variantes en distintos contextos.
// Cada bloque es independiente salvo que se indique lo contrario.

import { LitElement, html } from "lit";

// Renderizar un automóvil según disponibilidad.
class AutoRender extends LitElement {
  static properties = { available: { type: Boolean } };
  constructor() { super(); this.available = true; }
  render() {
    return html\`<article>Corolla: \${this.available ? "Disponible" : "Vendido"}</article>\`;
  }
}
customElements.define("auto-render", AutoRender);

// Renderizar perfume con precio.
class PerfumeRender extends LitElement {
  static properties = { price: { type: Number } };
  constructor() { super(); this.price = 1800; }
  render() { return html\`<p>Dior Sauvage — $\${this.price}</p>\`; }
}
customElements.define("perfume-render", PerfumeRender);

// Renderizar una lista de equipos.
class TeamRender extends LitElement {
  static properties = { teams: { attribute: false } };
  constructor() { super(); this.teams = ["Pumas", "Tigres"]; }
  render() {
    return html\`<ul>\${this.teams.map(team => html\`<li>\${team}</li>\`)}</ul>\`;
  }
}
customElements.define("team-render", TeamRender);
