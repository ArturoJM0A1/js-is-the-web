// Custom Elements: variantes en distintos contextos.
// Cada bloque es independiente salvo que se indique lo contrario.

// Tarjeta de automóvil.
class AutoCard extends HTMLElement {
  connectedCallback() {
    this.textContent = "Toyota Corolla";
  }
}
customElements.define("auto-card", AutoCard);

// Etiqueta de perfume.
class PerfumeLabel extends HTMLElement {
  connectedCallback() {
    this.textContent = "Chanel N°5";
  }
}
customElements.define("perfume-label", PerfumeLabel);

// Indicador de equipo.
class TeamBadge extends HTMLElement {
  connectedCallback() {
    this.textContent = "Pumas UNAM";
  }
}
customElements.define("team-badge", TeamBadge);

// HTML de prueba:
// <auto-card></auto-card><perfume-label></perfume-label><team-badge></team-badge>
