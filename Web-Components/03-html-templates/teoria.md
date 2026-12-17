# HTML Templates

## Teoría

El elemento nativo `<template>` contiene HTML que no se renderiza inmediatamente. Su contenido puede clonarse mediante `template.content.cloneNode(true)` e insertarse en el documento o en un Shadow Root. Es útil para separar estructura declarativa y lógica de creación de componentes.

## Reglas prácticas

- El contenido de `<template>` permanece inerte hasta clonarse.
- `template.content` es un `DocumentFragment`.
- Clona antes de insertar para reutilizar la plantilla.
- Usa `textContent` para datos de usuario y evita concatenar HTML no confiable.

## Error frecuente

No busques el contenido de la plantilla como si ya estuviera renderizado en el DOM principal.

## Archivos de práctica

- `ejemplo-minimo.js`: implementación mínima comentada.
- `variantes.js`: implementaciones alternativas en contextos diferentes.
