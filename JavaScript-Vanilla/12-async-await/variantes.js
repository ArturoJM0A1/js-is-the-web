// Async / Await: variantes en distintos contextos.
// Cada bloque es independiente salvo que se indique lo contrario.

// Obtener un automóvil por identificador.
async function obtenerAuto(id) {
  const respuesta = await fetch("/api/autos/" + id);
  if (!respuesta.ok) throw new Error("No se pudo obtener el automóvil");
  return respuesta.json();
}

// Cargar catálogo de perfumes.
async function obtenerPerfumes() {
  const respuesta = await fetch("/api/perfumes");
  if (!respuesta.ok) throw new Error("Error al cargar perfumes");
  return respuesta.json();
}

// Cargar dos tablas independientes en paralelo.
async function cargarTablas() {
  const [liga, copa] = await Promise.all([
    fetch("/api/tabla-liga").then(r => r.json()),
    fetch("/api/tabla-copa").then(r => r.json())
  ]);
  return { liga, copa };
}

// Ejecución: requiere que las rutas de API existan.
console.log("Funciones preparadas:", obtenerAuto, obtenerPerfumes, cargarTablas);
