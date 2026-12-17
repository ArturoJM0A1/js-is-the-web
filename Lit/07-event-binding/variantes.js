// Event Binding (@event): variantes en distintos contextos.
// Cada bloque es independiente salvo que se indique lo contrario.

import { LitElement, html } from "lit";

// Auto: evento de selección.
class AutoEvent extends LitElement {
  seleccionar() { console.log("Civic seleccionado"); }
  render() { return html\`<button @click=\${this.seleccionar}>Elegir auto</button>\`; }
}
customElements.define("auto-event", AutoEvent);

// Perfume: leer un input.
class PerfumeEvent extends LitElement {
  actualizar(evento) { console.log("Marca:", evento.target.value); }
  render() { return html\`<input @input=\${this.actualizar} placeholder="Marca de perfume">\`; }
}
customElements.define("perfume-event", PerfumeEvent);

// Equipo: cambiar marcador.
class TeamEvent extends LitElement {
  static properties = { goals: { type: Number } };
  constructor() { super(); this.goals = 0; }
  sumarGol() { this.goals += 1; }
  render() {
    return html\`<button @click=\${this.sumarGol}>Goles: \${this.goals}</button>\`;
  }
}
customElements.define("team-event", TeamEvent);
