// Custom Elements
// Ejemplo mínimo para aislar el concepto.
// Consulta teoria.md para reglas, contexto y limitaciones.

class SaludoSimple extends HTMLElement {
  connectedCallback() {
    // Se ejecuta cuando el elemento entra en el documento.
    this.textContent = "Hola desde un Custom Element";
  }
}

// Registrar la etiqueta personalizada.
if (!customElements.get("saludo-simple")) {
  customElements.define("saludo-simple", SaludoSimple);
}

// HTML: <saludo-simple></saludo-simple>
