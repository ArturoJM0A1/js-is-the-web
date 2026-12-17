// Properties and Attributes: variantes en distintos contextos.
// Cada bloque es independiente salvo que se indique lo contrario.

// Auto: atributo texto y propiedad calculada.
class AutoData extends HTMLElement {
  static observedAttributes = ["modelo"];
  get modelo() { return this.getAttribute("modelo") ?? "Sin modelo"; }
  set modelo(valor) { this.setAttribute("modelo", valor); }
}
customElements.define("auto-data", AutoData);

// Perfume: propiedad compleja desde JavaScript.
class PerfumeData extends HTMLElement {
  producto = { marca: "Chanel", nombre: "N°5" };
}
customElements.define("perfume-data", PerfumeData);

// Equipo: atributo numérico convertido explícitamente.
class TeamData extends HTMLElement {
  get puntos() { return Number(this.getAttribute("puntos") ?? 0); }
  set puntos(valor) { this.setAttribute("puntos", String(valor)); }
}
customElements.define("team-data", TeamData);
