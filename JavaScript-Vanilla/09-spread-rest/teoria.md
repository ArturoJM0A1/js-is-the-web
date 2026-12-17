# Spread y Rest Operators

## Teoría

Los tres puntos (`...`) representan spread o rest según el contexto. Spread expande los elementos de un iterable o las propiedades enumerables de un objeto. Rest agrupa los argumentos restantes de una función o las propiedades que no se extrajeron. Son útiles para copiar, combinar y parametrizar datos.

## Reglas prácticas

- Spread en arrays y objetos crea copias superficiales.
- Las propiedades posteriores sobrescriben las anteriores al combinar objetos.
- Rest debe aparecer al final de la lista de parámetros o patrón.
- Un objeto anidado sigue compartiendo referencia tras una copia superficial.

## Error frecuente

`const copia = {...original}` no clona profundamente los objetos internos.

## Archivos de práctica

- `ejemplo-minimo.js`: implementación mínima comentada.
- `variantes.js`: implementaciones alternativas en contextos diferentes.
