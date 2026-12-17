// Decorators (@property, @state): variantes en distintos contextos.
// Cada bloque es independiente salvo que se indique lo contrario.

import { LitElement, html } from "lit";
import { property, state } from "lit/decorators.js";

// Auto: marca pública y disponibilidad interna.
class AutoDecorated extends LitElement {
  @property() accessor model = "Civic";
  @state() accessor selected = false;
  render() {
    return html\`<button @click=\${() => this.selected = !this.selected}>
      \${this.model}: \${this.selected ? "seleccionado" : "disponible"}
    </button>\`;
  }
}
customElements.define("auto-decorated", AutoDecorated);

// Perfume: nombre público.
class PerfumeDecorated extends LitElement {
  @property() accessor brand = "Chanel";
  render() { return html\`<p>\${this.brand}</p>\`; }
}
customElements.define("perfume-decorated", PerfumeDecorated);

// Equipo: estado interno de marcador.
class TeamDecorated extends LitElement {
  @state() accessor goals = 0;
  render() {
    return html\`<button @click=\${() => this.goals++}>Goles: \${this.goals}</button>\`;
  }
}
customElements.define("team-decorated", TeamDecorated);
