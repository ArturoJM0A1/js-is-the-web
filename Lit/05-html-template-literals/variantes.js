// Tagged Template Literals (html): variantes en distintos contextos.
// Cada bloque es independiente salvo que se indique lo contrario.

import { LitElement, html } from "lit";

// Interpolación de automóvil.
class AutoTemplate extends LitElement {
  static properties = { model: { type: String } };
  constructor() { super(); this.model = "Civic"; }
  render() { return html\`<p>Modelo: \${this.model}</p>\`; }
}
customElements.define("auto-template", AutoTemplate);

// Lista de perfumes.
class PerfumeTemplate extends LitElement {
  constructor() { super(); this.items = ["Dior", "Chanel", "Prada"]; }
  render() {
    return html\`<ul>\${this.items.map(item => html\`<li>\${item}</li>\`)}</ul>\`;
  }
}
customElements.define("perfume-template", PerfumeTemplate);

// Plantilla con marcador.
class TeamTemplate extends LitElement {
  static properties = { goals: { type: Number } };
  constructor() { super(); this.goals = 2; }
  render() { return html\`<strong>Pumas: \${this.goals} goles</strong>\`; }
}
customElements.define("team-template", TeamTemplate);
