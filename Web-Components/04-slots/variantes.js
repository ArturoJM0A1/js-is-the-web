// Slots: variantes en distintos contextos.
// Cada bloque es independiente salvo que se indique lo contrario.

// Auto: título y ficha técnica proyectados.
class AutoSlot extends HTMLElement {
  constructor() {
    super();
    const root = this.attachShadow({ mode: "open" });
    root.innerHTML = "<article><h2><slot name='modelo'></slot></h2><slot name='detalle'></slot></article>";
  }
}
customElements.define("auto-slot", AutoSlot);

// Perfume: contenido principal y nota adicional.
class PerfumeSlot extends HTMLElement {
  constructor() {
    super();
    const root = this.attachShadow({ mode: "open" });
    root.innerHTML = "<div><slot></slot><footer><slot name='nota'></slot></footer></div>";
  }
}
customElements.define("perfume-slot", PerfumeSlot);

// Equipo: escudo y nombre se insertan desde fuera.
// <auto-slot><span slot="modelo">Civic</span><p slot="detalle">Híbrido</p></auto-slot>
// <perfume-slot><b>Dior Sauvage</b><small slot="nota">Eau de parfum</small></perfume-slot>
