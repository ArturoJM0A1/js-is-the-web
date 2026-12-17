// customElements.define(): variantes en distintos contextos.
// Cada bloque es independiente salvo que se indique lo contrario.

// Registro de un componente de automóvil.
class AutoTag extends HTMLElement {
  connectedCallback() { this.textContent = "Auto"; }
}
if (!customElements.get("auto-tag")) customElements.define("auto-tag", AutoTag);

// Registro de un componente de perfume.
class PerfumeTag extends HTMLElement {
  connectedCallback() { this.textContent = "Perfume"; }
}
if (!customElements.get("perfume-tag")) customElements.define("perfume-tag", PerfumeTag);

// Registro de un componente de equipo.
class TeamTag extends HTMLElement {
  connectedCallback() { this.textContent = "Equipo"; }
}
if (!customElements.get("team-tag")) customElements.define("team-tag", TeamTag);
