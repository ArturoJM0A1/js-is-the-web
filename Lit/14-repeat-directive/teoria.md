# Repeat Directive

## Teoría

La directiva `repeat` de Lit renderiza una colección y permite proporcionar una clave estable para cada elemento. La clave ayuda a Lit a conservar la identidad de los nodos cuando la lista cambia de orden o se insertan y eliminan elementos. Es especialmente útil para listas con estado interno por fila.

## Reglas prácticas

- Importa `repeat` desde `lit/directives/repeat.js`.
- Proporciona la colección, una función de clave y una función de plantilla.
- Usa IDs estables y únicos como clave.
- No uses índices como clave cuando el orden de la lista pueda cambiar.

## Error frecuente

Claves repetidas o inestables pueden asociar nodos con elementos incorrectos al actualizar una lista.

## Archivos de práctica

- `ejemplo-minimo.js`: implementación mínima comentada.
- `variantes.js`: implementaciones alternativas en contextos diferentes.
