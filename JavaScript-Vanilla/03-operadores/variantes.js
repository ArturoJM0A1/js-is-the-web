// Operadores: variantes en distintos contextos.
// Cada bloque es independiente salvo que se indique lo contrario.

// 1. Filtro de automóviles.
const auto = { precio: 250000, disponible: true };
const puedeComprarse = auto.disponible && auto.precio <= 300000;

// 2. Preferencia de usuario: 0 es un valor válido.
const limiteSolicitado = 0;
const limite = limiteSolicitado ?? 20;

// 3. Datos opcionales de un perfume.
const perfume = { fabricante: { nombre: "Dior" } };
const fabricante = perfume.fabricante?.nombre ?? "Sin fabricante";

// 4. Validación de un equipo.
const puntos = 3;
const clasifica = puntos >= 3 || false;

console.log({ puedeComprarse, limite, fabricante, clasifica });
