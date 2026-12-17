// Objetos
// Ejemplo mínimo para aislar el concepto.
// Consulta teoria.md para reglas, contexto y limitaciones.

const usuario = {
  nombre: "Arturo",
  edad: 28,
  activo: true,
  saludar() {
    return "Hola, " + this.nombre;
  }
};

// Leer y actualizar propiedades.
usuario.edad += 1;
usuario["activo"] = false;

console.log(usuario.nombre, usuario.saludar());
console.log(Object.keys(usuario));
