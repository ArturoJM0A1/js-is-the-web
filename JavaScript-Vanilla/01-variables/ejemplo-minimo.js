// Variables (let, const, var)
// Ejemplo mínimo para aislar el concepto.
// Consulta teoria.md para reglas, contexto y limitaciones.

// const conserva la referencia; el contenido del objeto puede cambiar.
const usuario = { nombre: "Ana" };
usuario.nombre = "Lucía";

// let permite reasignar el valor.
let contador = 0;
contador += 1;

// var tiene alcance de función, no de bloque.
if (true) {
  var mensaje = "Disponible fuera del bloque";
}
console.log(usuario.nombre, contador, mensaje);
