# observedAttributes

## Teoría

`observedAttributes` es un miembro estático que indica qué atributos deben activar `attributeChangedCallback()`. Puede definirse como getter estático o como propiedad estática. Los nombres se expresan en minúsculas en HTML y el callback recibe el nombre del atributo junto con sus valores anterior y nuevo.

## Reglas prácticas

- Define solo los atributos que el componente necesita observar.
- Usa nombres de atributo HTML, normalmente en minúsculas.
- Cambiar un atributo no listado no invoca `attributeChangedCallback()`.
- `observedAttributes` se consulta durante la definición de la clase.

## Error frecuente

Declarar `attributeChangedCallback()` sin `observedAttributes` no hace que todos los cambios de atributos sean observados.

## Archivos de práctica

- `ejemplo-minimo.js`: implementación mínima comentada.
- `variantes.js`: implementaciones alternativas en contextos diferentes.
