// Component Composition: variantes en distintos contextos.
// Cada bloque es independiente salvo que se indique lo contrario.

import { LitElement, html } from "lit";

// Auto: un componente ficha reutiliza una etiqueta de precio.
class AutoSummary extends LitElement {
  render() {
    return html\`<article><h2>Toyota Corolla</h2><price-tag .value=\${250000}></price-tag></article>\`;
  }
}
customElements.define("auto-summary", AutoSummary);

// Perfume: catálogo compone tarjetas.
class PerfumeCatalog extends LitElement {
  constructor() { super(); this.items = ["Dior", "Chanel"]; }
  render() {
    return html\`<section>\${this.items.map(name => html\`<perfume-card .name=\${name}></perfume-card>\`)}</section>\`;
  }
}
customElements.define("perfume-catalog", PerfumeCatalog);

// Equipo: panel escucha evento emitido por hijo.
class TeamComposition extends LitElement {
  manejarSeleccion(evento) { console.log("Equipo elegido:", evento.detail.name); }
  render() {
    return html\`<team-picker @team-selected=\${this.manejarSeleccion}></team-picker>\`;
  }
}
customElements.define("team-composition", TeamComposition);

// Los elementos price-tag, perfume-card y team-picker son componentes independientes del proyecto.
