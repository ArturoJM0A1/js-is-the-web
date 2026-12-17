// Observers: variantes en distintos contextos.
// Cada bloque es independiente salvo que se indique lo contrario.

import { of, throwError } from "rxjs";

// Observer para inventario de automóviles.
of("Civic", "Corolla").subscribe({
  next: modelo => console.log("Auto:", modelo),
  complete: () => console.log("Inventario leído")
});

// Observer para marcas de perfume.
of("Dior", "Chanel").subscribe({
  next: marca => console.log("Marca:", marca)
});

// Observer que recibe un error al consultar equipos.
throwError(() => new Error("No se pudo cargar la liga")).subscribe({
  next: equipo => console.log(equipo),
  error: error => console.error("Error de equipos:", error.message),
  complete: () => console.log("No se ejecuta tras error")
});
