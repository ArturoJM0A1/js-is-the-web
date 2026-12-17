# Funciones

## Teoría

Una función agrupa instrucciones y puede recibir parámetros y devolver un resultado. Las declaraciones de función se elevan (hoisting) y pueden invocarse antes de su definición textual; las expresiones de función dependen de la inicialización de la variable que las contiene. Los parámetros pueden tener valores por defecto y una función puede devolver cualquier tipo de valor.

## Reglas prácticas

- Mantén una responsabilidad clara por función.
- Distingue parámetros (definición) de argumentos (llamada).
- `return` termina la ejecución de la función.
- Si no hay `return`, el resultado es `undefined`.

## Error frecuente

No confundas `console.log()` con `return`: imprimir un valor no lo devuelve al código que llamó la función.

## Archivos de práctica

- `ejemplo-minimo.js`: implementación mínima comentada.
- `variantes.js`: implementaciones alternativas en contextos diferentes.
