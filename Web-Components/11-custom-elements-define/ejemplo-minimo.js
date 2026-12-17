// customElements.define()
// Ejemplo mínimo para aislar el concepto.
// Consulta teoria.md para reglas, contexto y limitaciones.

class MiIndicador extends HTMLElement {
  connectedCallback() {
    this.textContent = "Indicador listo";
  }
}

const nombreTag = "mi-indicador";
if (!customElements.get(nombreTag)) {
  customElements.define(nombreTag, MiIndicador);
}

// Esperar el registro antes de utilizar una etiqueta.
customElements.whenDefined(nombreTag).then(() => {
  console.log("mi-indicador está definido");
});
