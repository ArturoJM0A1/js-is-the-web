// BehaviorSubject: variantes en distintos contextos.
// Cada bloque es independiente salvo que se indique lo contrario.

import { BehaviorSubject } from "rxjs";

// Estado de inventario de automóviles.
const autosState$ = new BehaviorSubject(["Civic"]);
autosState$.subscribe(autos => console.log("Autos:", autos));
autosState$.next([...autosState$.value, "Corolla"]);

// Estado de marca de perfume seleccionada.
const perfumeState$ = new BehaviorSubject("Dior");
perfumeState$.subscribe(marca => console.log("Perfume activo:", marca));
perfumeState$.next("Chanel");

// Estado de marcador de equipo.
const scoreState$ = new BehaviorSubject({ equipo: "Pumas", goles: 0 });
scoreState$.subscribe(score => console.log(score));
scoreState$.next({ ...scoreState$.value, goles: 1 });
