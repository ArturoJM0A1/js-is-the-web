# Slots

## Teoría

Los slots permiten proyectar contenido proporcionado por quien utiliza un Web Component dentro de su Shadow DOM. Un `<slot>` sin nombre recibe contenido no asignado; los slots con `name` reciben elementos cuyo atributo `slot` coincide. `slotchange` notifica cambios en la asignación.

## Reglas prácticas

- El slot predeterminado no necesita atributo `name`.
- El contenido asignado usa `slot="nombre"`.
- Los slots se declaran en el Shadow DOM.
- `assignedElements()` permite consultar los elementos asignados.

## Error frecuente

El slot no mueve físicamente el nodo al Shadow DOM; crea un punto de proyección dentro del árbol encapsulado.

## Archivos de práctica

- `ejemplo-minimo.js`: implementación mínima comentada.
- `variantes.js`: implementaciones alternativas en contextos diferentes.
