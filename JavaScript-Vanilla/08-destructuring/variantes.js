// Destructuring: variantes en distintos contextos.
// Cada bloque es independiente salvo que se indique lo contrario.

// Datos de un automóvil.
const auto = { marca: "Honda", modelo: "Civic", anio: 2024 };
const { marca, modelo } = auto;

// Primer y último perfume.
const perfumes = ["Dior", "Chanel", "Prada"];
const [primero, , ultimo] = perfumes;

// Resultado de un partido.
const partido = { local: "Pumas", visitante: "Tigres", marcador: [2, 1] };
const { marcador: [golesLocal, golesVisitante] } = partido;

console.log({ marca, modelo, primero, ultimo, golesLocal, golesVisitante });
