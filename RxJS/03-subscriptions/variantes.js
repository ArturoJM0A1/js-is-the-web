// Subscriptions: variantes en distintos contextos.
// Cada bloque es independiente salvo que se indique lo contrario.

import { interval, Subscription } from "rxjs";

// Automóviles: detener la vigilancia del inventario.
const autoSub = interval(2000).subscribe(() => console.log("Revisar inventario"));
setTimeout(() => autoSub.unsubscribe(), 5000);

// Perfumes: agrupar dos fuentes.
const grupo = new Subscription();
grupo.add(interval(1000).subscribe(n => console.log("Stock:", n)));
grupo.add(interval(1500).subscribe(n => console.log("Precio:", n)));
setTimeout(() => grupo.unsubscribe(), 4000);

// Equipo: cancelar actualización del marcador.
const marcadorSub = interval(1000).subscribe(n => console.log("Jornada:", n));
setTimeout(() => marcadorSub.unsubscribe(), 2500);
