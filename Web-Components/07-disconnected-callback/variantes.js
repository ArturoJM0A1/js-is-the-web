// disconnectedCallback(): variantes en distintos contextos.
// Cada bloque es independiente salvo que se indique lo contrario.

// Auto: retirar un listener de window.
class AutoResize extends HTMLElement {
  alRedimensionar = () => console.log("Auto: ajustar diseño");
  connectedCallback() { window.addEventListener("resize", this.alRedimensionar); }
  disconnectedCallback() { window.removeEventListener("resize", this.alRedimensionar); }
}
customElements.define("auto-resize", AutoResize);

// Perfume: desconectar un observer.
class PerfumeObserver extends HTMLElement {
  connectedCallback() {
    this.observer = new ResizeObserver(() => console.log("Tamaño actualizado"));
    this.observer.observe(this);
  }
  disconnectedCallback() { this.observer?.disconnect(); }
}
customElements.define("perfume-observer", PerfumeObserver);

// Equipo: detener actualización periódica.
class TeamTicker extends HTMLElement {
  connectedCallback() { this.timer = setInterval(() => this.textContent = "Pumas", 2000); }
  disconnectedCallback() { clearInterval(this.timer); }
}
customElements.define("team-ticker", TeamTicker);
