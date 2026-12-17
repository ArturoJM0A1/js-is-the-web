# attributeChangedCallback()

## Teoría

`attributeChangedCallback(name, oldValue, newValue)` se ejecuta cuando cambia un atributo que el componente ha declarado como observado. También se invoca al conectar un elemento si ese atributo ya estaba presente. Permite sincronizar atributos HTML con el estado interno y la representación del componente.

## Reglas prácticas

- Devuelve los nombres observados desde `static get observedAttributes()`.
- Compara `oldValue` y `newValue` cuando la actualización dependa del cambio.
- Convierte explícitamente los valores string a number o boolean cuando corresponda.
- Evita volver a escribir el mismo atributo desde el callback sin controlar ciclos.

## Error frecuente

Los atributos HTML se reciben como strings o `null`; no asumas que un atributo numérico ya es un number.

## Archivos de práctica

- `ejemplo-minimo.js`: implementación mínima comentada.
- `variantes.js`: implementaciones alternativas en contextos diferentes.
