// classMap: variantes en distintos contextos.
// Cada bloque es independiente salvo que se indique lo contrario.

import { LitElement, html, css } from "lit";
import { classMap } from "lit/directives/class-map.js";

// Auto: destacar automóvil en oferta.
class AutoClassMap extends LitElement {
  static styles = css\`.oferta{font-weight:bold}.normal{opacity:.7}\`;
  render() {
    return html\`<p class=\${classMap({ oferta: true, normal: false })}>Civic</p>\`;
  }
}
customElements.define("auto-class-map", AutoClassMap);

// Perfume: indicar favorito.
class PerfumeClassMap extends LitElement {
  render() {
    const favorito = true;
    return html\`<span class=\${classMap({ favorito, comun: !favorito })}>Dior</span>\`;
  }
}
customElements.define("perfume-class-map", PerfumeClassMap);

// Equipo: indicar si clasifica.
class TeamClassMap extends LitElement {
  render() {
    const clasifica = false;
    return html\`<b class=\${classMap({ clasificado: clasifica, eliminado: !clasifica })}>Pumas</b>\`;
  }
}
customElements.define("team-class-map", TeamClassMap);
