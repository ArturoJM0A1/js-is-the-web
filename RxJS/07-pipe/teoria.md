# Pipe

## Teoría

`pipe()` encadena operadores de RxJS en el orden en que se declaran. Cada operador recibe un Observable y devuelve otro Observable, de modo que las transformaciones forman una secuencia legible y componible. `pipe()` puede usarse para preparar un flujo reutilizable antes de suscribirse.

## Reglas prácticas

- Aplica operadores de izquierda a derecha.
- Importa cada operador desde su módulo, según la versión y configuración del proyecto.
- Mantén las transformaciones relacionadas dentro de un pipe.
- Extrae cadenas reutilizables a funciones cuando ayuden a expresar intención.

## Error frecuente

`pipe()` no ejecuta por sí mismo la mayoría de flujos fríos; la suscripción sigue siendo necesaria.

## Archivos de práctica

- `ejemplo-minimo.js`: implementación mínima comentada.
- `variantes.js`: implementaciones alternativas en contextos diferentes.
