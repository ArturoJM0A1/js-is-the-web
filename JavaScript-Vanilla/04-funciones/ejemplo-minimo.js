// Funciones
// Ejemplo mínimo para aislar el concepto.
// Consulta teoria.md para reglas, contexto y limitaciones.

// Función declarada.
function calcularSubtotal(precio, cantidad = 1) {
  return precio * cantidad;
}

const subtotal = calcularSubtotal(120, 2);
console.log(subtotal); // 240

// Función como expresión.
const aplicarImpuesto = function (importe) {
  return importe * 1.16;
};

console.log(aplicarImpuesto(subtotal));
