// observedAttributes
// Ejemplo mínimo para aislar el concepto.
// Consulta teoria.md para reglas, contexto y limitaciones.

class PerfilBasico extends HTMLElement {
  static get observedAttributes() {
    return ["nombre", "activo"];
  }

  attributeChangedCallback(name, oldValue, newValue) {
    console.log(name, oldValue, newValue);
  }
}
customElements.define("perfil-basico", PerfilBasico);

// HTML: <perfil-basico nombre="Ana" activo></perfil-basico>
