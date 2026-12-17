// Async / Await
// Ejemplo mínimo para aislar el concepto.
// Consulta teoria.md para reglas, contexto y limitaciones.

function esperar(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

async function cargarDatos() {
  try {
    console.log("Cargando...");
    await esperar(300);
    return { estado: "listo" };
  } catch (error) {
    console.error("Error:", error);
    throw error;
  }
}

cargarDatos().then(resultado => console.log(resultado));
