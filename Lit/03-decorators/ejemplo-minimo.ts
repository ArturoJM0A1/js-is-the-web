// Decorators (@property, @state)
// Ejemplo mínimo para aislar el concepto.
// Consulta teoria.md para reglas, contexto y limitaciones.

import { LitElement, html } from "lit";
import { property, state } from "lit/decorators.js";

class ContadorDecorado extends LitElement {
  @property({ type: Number }) accessor initial = 0;
  @state() accessor count = 0;

  render() {
    return html\`
      <button @click=\${() => this.count++}>
        \${this.initial + this.count}
      </button>
    \`;
  }
}
customElements.define("contador-decorado", ContadorDecorado);

// Requiere configuración TypeScript compatible con decoradores estándar.
