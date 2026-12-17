// Reactive Properties: variantes en distintos contextos.
// Cada bloque es independiente salvo que se indique lo contrario.

import { LitElement, html } from "lit";

// Auto: propiedad numérica.
class AutoReactive extends LitElement {
  static properties = { price: { type: Number } };
  constructor() { super(); this.price = 250000; }
  render() { return html\`<p>Precio: \${this.price}</p>\`; }
}
customElements.define("auto-reactive", AutoReactive);

// Perfume: propiedad de texto.
class PerfumeReactive extends LitElement {
  static properties = { brand: { type: String } };
  constructor() { super(); this.brand = "Dior"; }
  render() { return html\`<p>Marca: \${this.brand}</p>\`; }
}
customElements.define("perfume-reactive", PerfumeReactive);

// Equipo: reemplazar referencia del array.
class TeamReactive extends LitElement {
  static properties = { teams: { attribute: false } };
  constructor() { super(); this.teams = ["Pumas"]; }
  agregar(nombre) { this.teams = [...this.teams, nombre]; }
  render() { return html\`<p>\${this.teams.join(", ")}</p>\`; }
}
customElements.define("team-reactive", TeamReactive);
