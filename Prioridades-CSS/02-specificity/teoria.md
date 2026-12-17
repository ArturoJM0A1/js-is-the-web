# Specificity

## Teoría

La especificidad es el peso de un selector utilizado para resolver conflictos entre declaraciones que ya compiten dentro del mismo origen, importancia y capa. Se suele representar con cuatro componentes: inline, IDs, clases/atributos/pseudo-clases y tipos/pseudo-elementos. Los selectores `:where()` aportan especificidad cero; `:is()`, `:not()` y `:has()` toman la especificidad de sus argumentos más específicos.

## Reglas prácticas

- Los IDs pesan más que clases y atributos.
- Clases, atributos y pseudo-clases pesan más que selectores de tipo.
- La especificidad se compara por columnas, no sumando como un número decimal.
- El orden de aparición resuelve empates de especificidad dentro del mismo contexto.

## Error frecuente

Un selector largo no necesariamente supera a otro: compara los componentes de especificidad desde la columna de mayor peso.

## Archivos de práctica

- `ejemplo-minimo.css`: implementación mínima comentada.
- `variantes.css`: implementaciones alternativas en contextos diferentes.
