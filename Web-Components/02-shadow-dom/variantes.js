// Shadow DOM: variantes en distintos contextos.
// Cada bloque es independiente salvo que se indique lo contrario.

// Tarjeta de automóvil con estilos aislados.
class AutoPanel extends HTMLElement {
  constructor() {
    super();
    const root = this.attachShadow({ mode: "open" });
    root.innerHTML = "<style:invalid></style:invalid>"; // línea reemplazada abajo
    root.innerHTML = "<style>strong{color:navy}</style><strong>Toyota Corolla</strong>";
  }
}
customElements.define("auto-panel", AutoPanel);

// Etiqueta de perfume con Shadow DOM cerrado.
class PerfumePanel extends HTMLElement {
  constructor() {
    super();
    const root = this.attachShadow({ mode: "closed" });
    root.innerHTML = "<style>span{color:purple}</style><span>Dior Sauvage</span>";
  }
}
customElements.define("perfume-panel", PerfumePanel);

// HTML: <auto-panel></auto-panel><perfume-panel></perfume-panel>
