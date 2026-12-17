# Component Composition

## Teoría

La composición consiste en construir componentes complejos a partir de componentes más pequeños. En Web Components puede lograrse anidando etiquetas personalizadas, proyectando contenido con slots y coordinando eventos. Cada elemento conserva una responsabilidad y una interfaz pública concreta.

## Reglas prácticas

- Prefiere componentes pequeños con responsabilidades claras.
- Usa slots para contenido proporcionado por el consumidor.
- Coordina cambios mediante propiedades, atributos y eventos.
- Evita que los hijos dependan de detalles internos de sus padres.

## Error frecuente

No conviertas todos los elementos en componentes personalizados: la abstracción debe aportar reutilización o una frontera de responsabilidad.

## Archivos de práctica

- `ejemplo-minimo.js`: implementación mínima comentada.
- `variantes.js`: implementaciones alternativas en contextos diferentes.
