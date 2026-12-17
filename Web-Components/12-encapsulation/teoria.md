# Encapsulación

## Teoría

En Web Components la encapsulación suele combinar Shadow DOM, estilos internos, atributos y una API pública controlada. El consumidor del componente interactúa mediante propiedades, atributos, slots y eventos, mientras que los detalles de implementación quedan dentro de la clase y del Shadow Root.

## Reglas prácticas

- Expón solo las propiedades, atributos y eventos necesarios.
- Mantén los nodos internos privados en la medida posible.
- Usa CSS Shadow Parts (`part` y `::part`) para personalización externa explícita.
- No confundas encapsulación con seguridad.

## Error frecuente

El contenido del Shadow DOM puede inspeccionarse con herramientas de desarrollo y no protege secretos.

## Archivos de práctica

- `ejemplo-minimo.js`: implementación mínima comentada.
- `variantes.js`: implementaciones alternativas en contextos diferentes.
