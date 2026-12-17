// Property Binding (.property): variantes en distintos contextos.
// Cada bloque es independiente salvo que se indique lo contrario.

import { LitElement, html } from "lit";

// Pasar un objeto de automóvil.
class AutoProperty extends LitElement {
  render() {
    const auto = { marca: "Honda", modelo: "Civic" };
    return html\`<auto-view .vehicle=\${auto}></auto-view>\`;
  }
}
customElements.define("auto-property", AutoProperty);

// Pasar un array de perfumes.
class PerfumeProperty extends LitElement {
  render() {
    const perfumes = ["Dior", "Chanel"];
    return html\`<perfume-list .items=\${perfumes}></perfume-list>\`;
  }
}
customElements.define("perfume-property", PerfumeProperty);

// Pasar una función como propiedad.
class TeamProperty extends LitElement {
  render() {
    const seleccionar = equipo => console.log(equipo);
    return html\`<team-picker .onSelect=\${seleccionar}></team-picker>\`;
  }
}
customElements.define("team-property", TeamProperty);
