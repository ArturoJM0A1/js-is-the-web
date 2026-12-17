# DOM Manipulation

## Teoría

El DOM (Document Object Model) representa el documento HTML como un árbol de nodos. JavaScript puede seleccionar elementos, crear nodos, cambiar texto, atributos, clases y estilos, y agregarlos o quitarlos. La manipulación del DOM conecta la lógica del programa con la interfaz del navegador.

## Reglas prácticas

- Selecciona con `querySelector()` o `querySelectorAll()`.
- Prefiere `textContent` para insertar texto plano.
- Crea nodos con `document.createElement()` y agrega con `append()` o `appendChild()`.
- Usa `classList` para gestionar clases.
- Evita insertar datos no confiables mediante `innerHTML`.

## Error frecuente

`querySelector()` puede devolver `null`; valida que el elemento exista antes de usar sus propiedades.

## Archivos de práctica

- `ejemplo-minimo.js`: implementación mínima comentada.
- `variantes.js`: implementaciones alternativas en contextos diferentes.
