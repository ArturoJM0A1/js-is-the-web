# Lifecycle Methods

## Teoría

Lit ofrece métodos de ciclo de vida para controlar distintas fases de actualización: `connectedCallback()`, `disconnectedCallback()`, `shouldUpdate()`, `willUpdate()`, `update()`, `render()`, `firstUpdated()` y `updated()`. La clase base coordina estas fases y la actualización reactiva.

## Reglas prácticas

- Llama a `super.connectedCallback()` y `super.disconnectedCallback()` al sobrescribirlos.
- Usa `willUpdate()` para preparar valores derivados antes de renderizar.
- Usa `firstUpdated()` para trabajo que requiera el DOM inicial.
- Usa `updated()` con cuidado para evitar ciclos de actualización.

## Error frecuente

No actualices continuamente una propiedad reactiva dentro de `updated()` sin condición; puede producir un bucle.

## Archivos de práctica

- `ejemplo-minimo.js`: implementación mínima comentada.
- `variantes.js`: implementaciones alternativas en contextos diferentes.
