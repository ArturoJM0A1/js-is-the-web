// attributeChangedCallback(): variantes en distintos contextos.
// Cada bloque es independiente salvo que se indique lo contrario.

// Auto: reaccionar al atributo modelo.
class AutoAttribute extends HTMLElement {
  static observedAttributes = ["modelo"];
  attributeChangedCallback(_name, _oldValue, value) {
    this.textContent = value ?? "Modelo no especificado";
  }
}
customElements.define("auto-attribute", AutoAttribute);

// Perfume: reaccionar a concentración.
class PerfumeAttribute extends HTMLElement {
  static observedAttributes = ["concentracion"];
  attributeChangedCallback(_name, _oldValue, value) {
    this.dataset.nivel = value ?? "desconocido";
  }
}
customElements.define("perfume-attribute", PerfumeAttribute);

// Equipo: reaccionar al nombre.
class TeamAttribute extends HTMLElement {
  static observedAttributes = ["nombre"];
  attributeChangedCallback(_name, _oldValue, value) {
    this.textContent = value ?? "Equipo";
  }
}
customElements.define("team-attribute", TeamAttribute);
