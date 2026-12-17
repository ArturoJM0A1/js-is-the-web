# Shadow DOM

## Teoría

Shadow DOM permite adjuntar un árbol DOM encapsulado a un elemento. Su contenido y estilos quedan aislados del árbol principal en gran medida. Se crea con `attachShadow({ mode: 'open' })` o `mode: 'closed'`. El modo abierto permite acceder a `element.shadowRoot`; el cerrado no expone esa referencia desde la API pública.

## Reglas prácticas

- El Shadow Root pertenece a un elemento anfitrión.
- Los estilos declarados dentro del Shadow DOM no se filtran normalmente al documento.
- `mode: 'open'` permite inspeccionar `shadowRoot`.
- Los eventos pueden atravesar el límite si se configuran como `composed`.

## Error frecuente

Shadow DOM no es un mecanismo de seguridad; no coloques secretos ni datos sensibles esperando que queden protegidos.

## Archivos de práctica

- `ejemplo-minimo.js`: implementación mínima comentada.
- `variantes.js`: implementaciones alternativas en contextos diferentes.
