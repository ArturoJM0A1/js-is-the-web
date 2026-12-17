# Variables (let, const, var)

## Teoría

JavaScript permite declarar identificadores con `const`, `let` y `var`. La elección afecta la posibilidad de reasignar el vínculo, el alcance y el comportamiento antes de la declaración. En código moderno se prefiere `const` por defecto y `let` cuando el valor debe cambiar. `var` se conserva principalmente al mantener código antiguo.

## Reglas prácticas

- `const` impide reasignar la variable, pero no congela objetos o arrays.
- `let` y `const` tienen alcance de bloque.
- `var` tiene alcance de función y permite redeclaración.
- Las declaraciones `let` y `const` existen en una zona temporal muerta hasta su inicialización.

## Error frecuente

No confundas una constante con un objeto inmutable: puedes modificar sus propiedades aunque no puedas asignarle otro objeto.

## Archivos de práctica

- `ejemplo-minimo.js`: implementación mínima comentada.
- `variantes.js`: implementaciones alternativas en contextos diferentes.
