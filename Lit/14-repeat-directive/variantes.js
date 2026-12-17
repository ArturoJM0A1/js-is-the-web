// Repeat Directive: variantes en distintos contextos.
// Cada bloque es independiente salvo que se indique lo contrario.

import { LitElement, html } from "lit";
import { repeat } from "lit/directives/repeat.js";

// Lista de automóviles con id estable.
class AutoRepeat extends LitElement {
  constructor() {
    super();
    this.autos = [{ id: "a1", modelo: "Civic" }, { id: "a2", modelo: "Corolla" }];
  }
  render() {
    return html\`<ul>\${repeat(this.autos, auto => auto.id, auto => html\`<li>\${auto.modelo}</li>\`)}</ul>\`;
  }
}
customElements.define("auto-repeat", AutoRepeat);

// Lista de perfumes.
class PerfumeRepeat extends LitElement {
  constructor() { super(); this.items = [{ id: 1, name: "Dior" }, { id: 2, name: "Chanel" }]; }
  render() { return html\`<ul>\${repeat(this.items, p => p.id, p => html\`<li>\${p.name}</li>\`)}</ul>\`; }
}
customElements.define("perfume-repeat", PerfumeRepeat);

// Tabla de equipos.
class TeamRepeat extends LitElement {
  constructor() { super(); this.teams = [{ id: 10, name: "Pumas" }, { id: 20, name: "Tigres" }]; }
  render() { return html\`<ol>\${repeat(this.teams, t => t.id, t => html\`<li>\${t.name}</li>\`)}</ol>\`; }
}
customElements.define("team-repeat", TeamRepeat);
