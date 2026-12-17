// Funciones: variantes en distintos contextos.
// Cada bloque es independiente salvo que se indique lo contrario.

// Calcular costo de mantenimiento de un automóvil.
function costoServicio(costoPieza, manoDeObra) {
  return costoPieza + manoDeObra;
}

// Calcular precio de un perfume con descuento.
function precioFinal(precio, porcentaje = 0) {
  return precio - precio * (porcentaje / 100);
}

// Obtener promedio de un equipo.
function promedioPuntos(partidos) {
  const total = partidos.reduce((suma, puntos) => suma + puntos, 0);
  return partidos.length === 0 ? 0 : total / partidos.length;
}

console.log(costoServicio(850, 500));
console.log(precioFinal(2400, 15));
console.log(promedioPuntos([3, 1, 3, 0]));
