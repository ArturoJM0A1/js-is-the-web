// attachShadow()
// Ejemplo mínimo para aislar el concepto.
// Consulta teoria.md para reglas, contexto y limitaciones.

class PanelInterno extends HTMLElement {
  constructor() {
    super();

    // Crear un Shadow Root abierto.
    const shadow = this.attachShadow({
      mode: "open",
      delegatesFocus: true
    });

    shadow.innerHTML = "<button>Acción interna</button>";
  }
}
customElements.define("panel-interno", PanelInterno);
