// LitElement: variantes en distintos contextos.
// Cada bloque es independiente salvo que se indique lo contrario.

import { LitElement, html } from "lit";

// Tarjeta de automóvil.
class AutoLitCard extends LitElement {
  render() { return html\`<article><h2>Toyota Corolla</h2></article>\`; }
}
customElements.define("auto-lit-card", AutoLitCard);

// Etiqueta de perfume.
class PerfumeLitLabel extends LitElement {
  render() { return html\`<strong>Chanel N°5</strong>\`; }
}
customElements.define("perfume-lit-label", PerfumeLitLabel);

// Ficha de equipo.
class TeamLitPanel extends LitElement {
  render() { return html\`<p>Pumas UNAM</p>\`; }
}
customElements.define("team-lit-panel", TeamLitPanel);

// HTML:
// <auto-lit-card></auto-lit-card>
// <perfume-lit-label></perfume-lit-label>
// <team-lit-panel></team-lit-panel>
