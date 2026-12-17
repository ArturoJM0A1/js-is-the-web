// Subjects: variantes en distintos contextos.
// Cada bloque es independiente salvo que se indique lo contrario.

import { Subject } from "rxjs";

// Automóviles: emitir cambios de inventario.
const autos$ = new Subject();
autos$.subscribe(auto => console.log("Nuevo auto:", auto));
autos$.next("Honda Civic");

// Perfumes: notificar cambios de catálogo.
const perfumes$ = new Subject();
perfumes$.subscribe(marca => console.log("Nueva marca:", marca));
perfumes$.next("Chanel");

// Equipos: compartir avisos de marcador.
const marcador$ = new Subject();
marcador$.subscribe(evento => console.log("Marcador:", evento));
marcador$.next({ equipo: "Pumas", goles: 2 });
