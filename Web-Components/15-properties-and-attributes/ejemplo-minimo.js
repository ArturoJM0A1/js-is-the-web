// Properties and Attributes
// Ejemplo mínimo para aislar el concepto.
// Consulta teoria.md para reglas, contexto y limitaciones.

class SaludoPropiedad extends HTMLElement {
  static observedAttributes = ["nombre"];

  get nombre() {
    return this.getAttribute("nombre") ?? "invitado";
  }

  set nombre(valor) {
    this.setAttribute("nombre", valor);
  }

  attributeChangedCallback() {
    this.textContent = "Hola, " + this.nombre;
  }

  connectedCallback() {
    this.textContent = "Hola, " + this.nombre;
  }
}
customElements.define("saludo-propiedad", SaludoPropiedad);

// JavaScript: document.querySelector("saludo-propiedad").nombre = "Ana";
