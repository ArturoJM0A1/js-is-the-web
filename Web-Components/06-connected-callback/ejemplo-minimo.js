// connectedCallback()
// Ejemplo mínimo para aislar el concepto.
// Consulta teoria.md para reglas, contexto y limitaciones.

class EstadoConexion extends HTMLElement {
  connectedCallback() {
    // Se ejecuta al insertar la etiqueta en el documento.
    this.textContent = this.isConnected
      ? "Componente conectado"
      : "Componente desconectado";
  }
}
customElements.define("estado-conexion", EstadoConexion);
