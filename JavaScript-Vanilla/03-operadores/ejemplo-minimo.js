// Operadores
// Ejemplo mínimo para aislar el concepto.
// Consulta teoria.md para reglas, contexto y limitaciones.

const precio = 100;
const cantidad = 3;

// Aritméticos y asignación.
const subtotal = precio * cantidad;
let total = subtotal;
total += 15;

// Comparación estricta.
const esMayor = total > 200;
const mismaCantidad = cantidad === 3;

// Lógicos y nullish coalescing.
const envioGratis = esMayor && mismaCantidad;
const descuento = 0;
const descuentoAplicado = descuento ?? 10;

console.log({ total, envioGratis, descuentoAplicado });
