# Observers

## Teoría

Un Observer es el consumidor de un Observable. Define cómo reaccionar a los valores (`next`), errores (`error`) y finalización (`complete`). Puede pasarse como objeto con callbacks a `subscribe()`. El Observer no controla directamente cómo se producen los valores: describe qué hacer cuando llegan.

## Reglas prácticas

- Define los callbacks que necesites.
- `error` representa una terminación por fallo.
- `complete` representa una terminación exitosa.
- Después de `error` o `complete`, el flujo ya no emite más notificaciones.
- Maneja errores en el nivel donde puedas tomar una acción adecuada.

## Error frecuente

No esperes que `complete` se ejecute en un Observable infinito, como uno basado en intervalos, salvo que lo limites o canceles mediante otro operador.

## Archivos de práctica

- `ejemplo-minimo.js`: implementación mínima comentada.
- `variantes.js`: implementaciones alternativas en contextos diferentes.
