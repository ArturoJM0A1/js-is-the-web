// attachShadow(): variantes en distintos contextos.
// Cada bloque es independiente salvo que se indique lo contrario.

// Auto: Shadow Root abierto para permitir pruebas.
class AutoShadow extends HTMLElement {
  constructor() {
    super();
    this.root = this.attachShadow({ mode: "open" });
    this.root.innerHTML = "<h2>Honda Civic</h2>";
  }
}
customElements.define("auto-shadow", AutoShadow);

// Perfume: Shadow Root cerrado.
class PerfumeShadow extends HTMLElement {
  constructor() {
    super();
    const root = this.attachShadow({ mode: "closed" });
    root.innerHTML = "<p>Chanel N°5</p>";
  }
}
customElements.define("perfume-shadow", PerfumeShadow);

// Equipo: estilo encapsulado.
class TeamShadow extends HTMLElement {
  constructor() {
    super();
    const root = this.attachShadow({ mode: "open" });
    root.innerHTML = "<style>b{color:green}</style><b>Pumas UNAM</b>";
  }
}
customElements.define("team-shadow", TeamShadow);
