// Directives: variantes en distintos contextos.
// Cada bloque es independiente salvo que se indique lo contrario.

import { LitElement, html } from "lit";
import { when } from "lit/directives/when.js";
import { classMap } from "lit/directives/class-map.js";
import { repeat } from "lit/directives/repeat.js";

// Automóvil: when para una condición.
class AutoDirective extends LitElement {
  static properties = { available: { type: Boolean } };
  constructor() { super(); this.available = true; }
  render() {
    return html\`\${when(this.available, () => html\`<b>Disponible</b>\`, () => html\`<b>Vendido</b>\`)}\`;
  }
}
customElements.define("auto-directive", AutoDirective);

// Perfume: classMap para estado.
class PerfumeDirective extends LitElement {
  static properties = { featured: { type: Boolean } };
  constructor() { super(); this.featured = true; }
  render() {
    return html\`<p class=\${classMap({ destacado: this.featured })}>Dior</p>\`;
  }
}
customElements.define("perfume-directive", PerfumeDirective);

// Equipo: repeat con una clave estable.
class TeamDirective extends LitElement {
  constructor() { super(); this.teams = [{ id: 1, name: "Pumas" }]; }
  render() {
    return html\`<ul>\${repeat(this.teams, team => team.id, team => html\`<li>\${team.name}</li>\`)}</ul>\`;
  }
}
customElements.define("team-directive", TeamDirective);
