// Custom Element Lifecycle: variantes en distintos contextos.
// Cada bloque es independiente salvo que se indique lo contrario.

// Ciclo de vida de tarjeta de automóvil.
class AutoLife extends HTMLElement {
  connectedCallback() { this.textContent = "Auto visible"; }
  disconnectedCallback() { console.log("Tarjeta de auto retirada"); }
}
customElements.define("auto-life", AutoLife);

// Ciclo de vida de perfume con limpieza de timer.
class PerfumeLife extends HTMLElement {
  connectedCallback() {
    this.timer = setInterval(() => console.log("Perfume activo"), 5000);
  }
  disconnectedCallback() {
    clearInterval(this.timer);
  }
}
customElements.define("perfume-life", PerfumeLife);

// Ciclo de vida de equipo.
class TeamLife extends HTMLElement {
  adoptedCallback() { console.log("Equipo adoptado en otro documento"); }
}
customElements.define("team-life", TeamLife);
