# Reactive Properties

## Teoría

Las propiedades reactivas son valores que Lit observa para programar una actualización cuando cambian. Se declaran mediante `static properties` o decoradores, y pueden configurar conversión desde atributos, reflexión, comparación y visibilidad. La actualización se agrupa de forma asíncrona para evitar renderizados redundantes.

## Reglas prácticas

- Declara propiedades que deban afectar el render.
- Usa `attribute: false` para propiedades que no deban mapearse a atributos.
- Las propiedades de objetos y arrays suelen requerir asignar una nueva referencia para que Lit detecte el cambio.
- Espera `updateComplete` en pruebas cuando necesites aguardar el render.

## Error frecuente

Mutar un objeto en el mismo lugar no siempre dispara una actualización; asigna una nueva referencia o solicita actualización explícitamente.

## Archivos de práctica

- `ejemplo-minimo.js`: implementación mínima comentada.
- `variantes.js`: implementaciones alternativas en contextos diferentes.
