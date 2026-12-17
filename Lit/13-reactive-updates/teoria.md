# Reactive Updates

## Teoría

Las actualizaciones reactivas de Lit se programan cuando cambia una propiedad reactiva. Lit agrupa cambios realizados durante el mismo ciclo y actualiza el DOM de forma asíncrona. `requestUpdate()` permite solicitar una actualización manual; `updateComplete` permite esperar a que termine la actualización pendiente.

## Reglas prácticas

- Cambia propiedades reactivas para solicitar renderizado.
- Asigna nuevas referencias al reemplazar arrays u objetos.
- Usa `requestUpdate()` para cambios que el sistema no detecta automáticamente.
- Usa `await this.updateComplete` en pruebas o flujos que necesiten el DOM actualizado.

## Error frecuente

No asumas que el DOM ya cambió inmediatamente después de asignar una propiedad.

## Archivos de práctica

- `ejemplo-minimo.js`: implementación mínima comentada.
- `variantes.js`: implementaciones alternativas en contextos diferentes.
