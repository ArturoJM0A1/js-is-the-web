// connectedCallback(): variantes en distintos contextos.
// Cada bloque es independiente salvo que se indique lo contrario.

// Auto: render inicial al conectarse.
class AutoConnect extends HTMLElement {
  connectedCallback() {
    this.textContent = "Toyota Corolla";
  }
}
customElements.define("auto-connect", AutoConnect);

// Perfume: enlazar una acción.
class PerfumeConnect extends HTMLElement {
  connectedCallback() {
    this.innerHTML = "<button>Ver perfume</button>";
    this.querySelector("button").addEventListener("click", () => {
      console.log("Dior Sauvage");
    }, { once: true });
  }
}
customElements.define("perfume-connect", PerfumeConnect);

// Equipo: leer una configuración del atributo.
class TeamConnect extends HTMLElement {
  connectedCallback() {
    this.textContent = this.getAttribute("nombre") ?? "Equipo sin nombre";
  }
}
customElements.define("team-connect", TeamConnect);
