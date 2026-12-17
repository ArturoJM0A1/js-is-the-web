// Promises
// Ejemplo mínimo para aislar el concepto.
// Consulta teoria.md para reglas, contexto y limitaciones.

// Simula una operación asíncrona.
const obtenerUsuario = new Promise((resolve, reject) => {
  const existe = true;
  setTimeout(() => {
    if (existe) resolve({ id: 1, nombre: "Ana" });
    else reject(new Error("Usuario no encontrado"));
  }, 300);
});

obtenerUsuario
  .then(usuario => {
    console.log("Usuario:", usuario.nombre);
    return usuario.id;
  })
  .then(id => console.log("ID:", id))
  .catch(error => console.error(error.message))
  .finally(() => console.log("Operación terminada"));
