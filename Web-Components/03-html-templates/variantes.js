// HTML Templates: variantes en distintos contextos.
// Cada bloque es independiente salvo que se indique lo contrario.

// Plantilla de automóvil.
const plantillaAuto = document.querySelector("#plantilla-auto");
const catalogoAutos = document.querySelector("#autos");
if (plantillaAuto && catalogoAutos) {
  const fragmento = plantillaAuto.content.cloneNode(true);
  fragmento.querySelector(".modelo").textContent = "Civic";
  catalogoAutos.append(fragmento);
}

// Plantilla de perfume.
const plantillaPerfume = document.querySelector("#plantilla-perfume");
const catalogoPerfumes = document.querySelector("#perfumes");
if (plantillaPerfume && catalogoPerfumes) {
  const fragmento = plantillaPerfume.content.cloneNode(true);
  fragmento.querySelector(".nombre").textContent = "Chanel N°5";
  catalogoPerfumes.append(fragmento);
}

// Plantilla de equipo.
const plantillaEquipo = document.querySelector("#plantilla-equipo");
const catalogoEquipos = document.querySelector("#equipos");
if (plantillaEquipo && catalogoEquipos) {
  const fragmento = plantillaEquipo.content.cloneNode(true);
  fragmento.querySelector(".nombre").textContent = "Pumas";
  catalogoEquipos.append(fragmento);
}
