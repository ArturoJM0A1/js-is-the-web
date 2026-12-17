// Encapsulación: variantes en distintos contextos.
// Cada bloque es independiente salvo que se indique lo contrario.

// Auto: los detalles visuales no salen del Shadow DOM.
class AutoPrivate extends HTMLElement {
  constructor() {
    super();
    const root = this.attachShadow({ mode: "open" });
    root.innerHTML = "<style>span{color:navy}</style><span part='modelo'>Civic</span>";
  }
}
customElements.define("auto-private", AutoPrivate);

// Perfume: estado interno privado.
class PerfumePrivate extends HTMLElement {
  #stock = 5;
  get disponible() { return this.#stock > 0; }
}
customElements.define("perfume-private", PerfumePrivate);

// Equipo: parte personalizable de forma explícita.
class TeamPrivate extends HTMLElement {
  constructor() {
    super();
    const root = this.attachShadow({ mode: "open" });
    root.innerHTML = "<b part='nombre'>Pumas</b>";
  }
}
customElements.define("team-private", TeamPrivate);

// CSS consumidor: team-private::part(nombre) { font-weight: 700; }
