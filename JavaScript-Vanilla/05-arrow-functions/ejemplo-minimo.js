// Arrow Functions
// Ejemplo mínimo para aislar el concepto.
// Consulta teoria.md para reglas, contexto y limitaciones.

// Retorno implícito.
const duplicar = numero => numero * 2;

// Cuerpo de varias instrucciones y retorno explícito.
const calcularIVA = precio => {
  const iva = precio * 0.16;
  return precio + iva;
};

// Parámetros múltiples.
const sumar = (a, b) => a + b;

console.log(duplicar(5), calcularIVA(100), sumar(3, 4));
