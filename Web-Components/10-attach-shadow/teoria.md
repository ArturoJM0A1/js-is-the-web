# attachShadow()

## Teoría

`attachShadow()` crea y asocia un Shadow Root a un elemento anfitrión. Recibe un objeto de opciones que incluye `mode` (`open` o `closed`) y opciones adicionales como `delegatesFocus`. El Shadow Root proporciona un ámbito separado para la estructura y los estilos del componente.

## Reglas prácticas

- Se llama normalmente desde el constructor del Custom Element.
- La mayoría de elementos personalizados autónomos pueden recibir un Shadow Root.
- No puedes adjuntar un segundo Shadow Root al mismo anfitrión.
- Decide el modo de acceso en función de la API que quieras exponer.

## Error frecuente

Llamar `attachShadow()` repetidamente en el mismo elemento produce un error; crea la raíz una sola vez.

## Archivos de práctica

- `ejemplo-minimo.js`: implementación mínima comentada.
- `variantes.js`: implementaciones alternativas en contextos diferentes.
