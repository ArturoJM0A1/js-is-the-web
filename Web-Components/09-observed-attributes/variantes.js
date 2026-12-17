// observedAttributes: variantes en distintos contextos.
// Cada bloque es independiente salvo que se indique lo contrario.

// Observar marca y año de un auto.
class AutoObserved extends HTMLElement {
  static observedAttributes = ["marca", "anio"];
  attributeChangedCallback(name, oldValue, newValue) {
    console.log("Auto:", name, oldValue, newValue);
  }
}
customElements.define("auto-observed", AutoObserved);

// Observar nombre de perfume y tamaño.
class PerfumeObserved extends HTMLElement {
  static observedAttributes = ["nombre", "ml"];
  attributeChangedCallback(name, oldValue, newValue) {
    this.dataset[name] = newValue ?? "";
  }
}
customElements.define("perfume-observed", PerfumeObserved);

// Observar nombre y puntos de un equipo.
class TeamObserved extends HTMLElement {
  static observedAttributes = ["nombre", "puntos"];
  attributeChangedCallback(name, _oldValue, newValue) {
    console.log("Equipo actualizado:", name, newValue);
  }
}
customElements.define("team-observed", TeamObserved);
