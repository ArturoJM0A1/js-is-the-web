// Encapsulación
// Ejemplo mínimo para aislar el concepto.
// Consulta teoria.md para reglas, contexto y limitaciones.

class ContadorEncapsulado extends HTMLElement {
  #valor = 0;

  constructor() {
    super();
    const root = this.attachShadow({ mode: "open" });
    root.innerHTML = "<button type='button'>0</button>";
    root.querySelector("button").addEventListener("click", () => {
      this.#valor += 1;
      root.querySelector("button").textContent = this.#valor;
    });
  }

  get value() {
    return this.#valor;
  }
}
customElements.define("contador-encapsulado", ContadorEncapsulado);
