// styleMap: variantes en distintos contextos.
// Cada bloque es independiente salvo que se indique lo contrario.

import { LitElement, html } from "lit";
import { styleMap } from "lit/directives/style-map.js";

// Auto: opacidad según disponibilidad.
class AutoStyleMap extends LitElement {
  render() {
    const styles = { opacity: 1, borderColor: "green" };
    return html\`<article style=\${styleMap(styles)}>Corolla</article>\`;
  }
}
customElements.define("auto-style-map", AutoStyleMap);

// Perfume: color dinámico según familia.
class PerfumeStyleMap extends LitElement {
  render() {
    const styles = { color: "purple", fontWeight: "600" };
    return html\`<p style=\${styleMap(styles)}>Dior</p>\`;
  }
}
customElements.define("perfume-style-map", PerfumeStyleMap);

// Equipo: ancho de barra calculado a partir de puntos.
class TeamStyleMap extends LitElement {
  render() {
    const puntos = 9;
    return html\`<div style=\${styleMap({ width: (puntos * 10) + "%", backgroundColor: "green" })}>Pumas</div>\`;
  }
}
customElements.define("team-style-map", TeamStyleMap);
