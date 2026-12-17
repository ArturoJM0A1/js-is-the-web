// Custom Events: variantes en distintos contextos.
// Cada bloque es independiente salvo que se indique lo contrario.

// Auto: emitir evento al seleccionar.
class AutoSelector extends HTMLElement {
  connectedCallback() {
    this.addEventListener("click", () => {
      this.dispatchEvent(new CustomEvent("auto-seleccionado", {
        detail: { modelo: "Civic" }, bubbles: true, composed: true
      }));
    });
  }
}
customElements.define("auto-selector", AutoSelector);

// Perfume: emitir producto añadido a favoritos.
class PerfumeFavorito extends HTMLElement {
  connectedCallback() {
    this.dispatchEvent(new CustomEvent("perfume-cargado", {
      detail: { marca: "Dior" }, bubbles: true
    }));
  }
}
customElements.define("perfume-favorito", PerfumeFavorito);

// Equipo: emitir marcador actualizado.
class TeamScore extends HTMLElement {
  actualizar(goles) {
    this.dispatchEvent(new CustomEvent("marcador-cambiado", {
      detail: { equipo: "Pumas", goles }, bubbles: true, composed: true
    }));
  }
}
customElements.define("team-score", TeamScore);
