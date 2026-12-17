// Métodos de Arrays
// Ejemplo mínimo para aislar el concepto.
// Consulta teoria.md para reglas, contexto y limitaciones.

const precios = [100, 250, 80, 400];

// Transformación.
const conImpuesto = precios.map(precio => precio * 1.16);

// Filtrado.
const caros = precios.filter(precio => precio >= 200);

// Búsqueda.
const primeroMayor = precios.find(precio => precio > 200);

// Acumulación.
const total = precios.reduce((suma, precio) => suma + precio, 0);

console.log({ conImpuesto, caros, primeroMayor, total });
