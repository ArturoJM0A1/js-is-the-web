// disconnectedCallback()
// Ejemplo mínimo para aislar el concepto.
// Consulta teoria.md para reglas, contexto y limitaciones.

class ContadorActivo extends HTMLElement {
  connectedCallback() {
    this.intervalo = setInterval(() => {
      console.log("Componente activo");
    }, 1000);
  }

  disconnectedCallback() {
    // Evita que el intervalo siga ejecutándose fuera del documento.
    clearInterval(this.intervalo);
  }
}
customElements.define("contador-activo", ContadorActivo);
