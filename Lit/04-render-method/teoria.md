# Render Method

## Teoría

`render()` es el método que devuelve la plantilla que Lit debe mostrar. Normalmente se implementa con el template tag `html`. Lit vuelve a ejecutar `render()` durante una actualización reactiva y actualiza el DOM según las diferencias de la plantilla. Debe centrarse en describir la interfaz a partir del estado actual.

## Reglas prácticas

- Devuelve una plantilla `html` o un valor renderizable compatible.
- Evita modificar estado dentro de `render()`.
- Mantén operaciones de cálculo pequeñas; prepara datos complejos fuera del render.
- Usa expresiones condicionales para mostrar estados.

## Error frecuente

Cambiar propiedades continuamente dentro de `render()` puede crear ciclos de actualización o comportamientos impredecibles.

## Archivos de práctica

- `ejemplo-minimo.js`: implementación mínima comentada.
- `variantes.js`: implementaciones alternativas en contextos diferentes.
