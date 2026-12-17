// Promises: variantes en distintos contextos.
// Cada bloque es independiente salvo que se indique lo contrario.

// Consultar el catálogo de automóviles.
const autosPromise = Promise.resolve(["Civic", "Corolla"]);
autosPromise.then(autos => console.log("Autos:", autos));

// Consultar marcas de perfumes con un error controlado.
const perfumesPromise = Promise.reject(new Error("Catálogo temporalmente no disponible"));
perfumesPromise
  .catch(error => console.warn(error.message));

// Esperar varias tablas de posiciones.
const liga = Promise.resolve(["Pumas", "Tigres"]);
const copa = Promise.resolve(["América", "Cruz Azul"]);
Promise.all([liga, copa]).then(([tablaLiga, tablaCopa]) => {
  console.log({ tablaLiga, tablaCopa });
});
