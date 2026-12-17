// Observables: variantes en distintos contextos.
// Cada bloque es independiente salvo que se indique lo contrario.

import { of, from, interval } from "rxjs";

// Catálogo de automóviles desde un array.
const autos$ = from(["Civic", "Corolla", "Mazda 3"]);
autos$.subscribe(auto => console.log("Auto:", auto));

// Marcas de perfumes emitidas como valores.
const perfumes$ = of("Dior", "Chanel", "Prada");
perfumes$.subscribe(marca => console.log("Perfume:", marca));

// Actualización periódica de un marcador.
// interval crea emisiones cada segundo: cancela la suscripción al terminar.
const marcador$ = interval(1000);
const sub = marcador$.subscribe(segundo => console.log("Segundo:", segundo));
// sub.unsubscribe(); // ejecutar cuando ya no se necesite
