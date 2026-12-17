// Arrays
// Ejemplo mínimo para aislar el concepto.
// Consulta teoria.md para reglas, contexto y limitaciones.

// Array dinámico de tareas.
const tareas = ["estudiar", "practicar"];
tareas.push("repasar");       // agrega al final
tareas[1] = "programar";      // actualiza un elemento
const primera = tareas[0];    // consulta por índice
const ultima = tareas.pop(); // elimina y devuelve el último

console.log({ tareas, primera, ultima, cantidad: tareas.length });
