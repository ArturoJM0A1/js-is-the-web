// Component Composition: variantes en distintos contextos.
// Cada bloque es independiente salvo que se indique lo contrario.

// Componentes base para una ficha de auto.
class AutoPrice extends HTMLElement {
  connectedCallback() { this.textContent = "$280,000"; }
}
customElements.define("auto-price", AutoPrice);

class AutoCard extends HTMLElement {
  constructor() {
    super();
    const root = this.attachShadow({ mode: "open" });
    root.innerHTML = "<article><slot name='modelo'></slot><auto-price></auto-price></article>";
  }
}
customElements.define("auto-card", AutoCard);

// El mismo patrón puede ensamblar un catálogo de perfumes o equipos:
// <auto-card><b slot="modelo">Civic</b></auto-card>
// <auto-card><b slot="modelo">Corolla</b></auto-card>
