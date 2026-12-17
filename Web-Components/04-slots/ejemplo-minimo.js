// Slots
// Ejemplo mínimo para aislar el concepto.
// Consulta teoria.md para reglas, contexto y limitaciones.

class TarjetaBase extends HTMLElement {
  constructor() {
    super();
    const root = this.attachShadow({ mode: "open" });
    root.innerHTML = \`
      <article>
        <header><slot name="titulo">Título por defecto</slot></header>
        <section><slot>Contenido por defecto</slot></section>
      </article>
    \`;
  }
}
customElements.define("tarjeta-base", TarjetaBase);

// HTML:
// <tarjeta-base>
//   <strong slot="titulo">Mi título</strong>
//   <p>Contenido proyectado</p>
// </tarjeta-base>
