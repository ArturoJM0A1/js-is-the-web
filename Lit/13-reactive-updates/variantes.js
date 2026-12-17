// Reactive Updates: variantes en distintos contextos.
// Cada bloque es independiente salvo que se indique lo contrario.

import { LitElement, html } from "lit";

// Auto: modificar propiedad numérica.
class AutoUpdate extends LitElement {
  static properties = { price: { type: Number } };
  constructor() { super(); this.price = 100; }
  subirPrecio() { this.price += 10; }
  render() { return html\`<button @click=\${this.subirPrecio}>$\${this.price}</button>\`; }
}
customElements.define("auto-update", AutoUpdate);

// Perfume: reemplazar array, no mutarlo sin notificar.
class PerfumeUpdate extends LitElement {
  static properties = { brands: { state: true } };
  constructor() { super(); this.brands = ["Dior"]; }
  agregar() { this.brands = [...this.brands, "Chanel"]; }
  render() { return html\`<button @click=\${this.agregar}>\${this.brands.join(", ")}</button>\`; }
}
customElements.define("perfume-update", PerfumeUpdate);

// Equipo: pedir actualización después de mutación interna.
class TeamUpdate extends LitElement {
  static properties = { team: { state: true } };
  constructor() { super(); this.team = { points: 0 }; }
  sumar() { this.team.points += 3; this.requestUpdate(); }
  render() { return html\`<button @click=\${this.sumar}>Puntos: \${this.team.points}</button>\`; }
}
customElements.define("team-update", TeamUpdate);
