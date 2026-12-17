# Source Order (Cascada)

## Teoría

El orden de aparición es uno de los criterios de desempate de la cascada. Cuando varias declaraciones tienen el mismo origen, importancia, capa y especificidad, prevalece la que aparece después. La cascada también considera origen, importancia, capas, contexto de encapsulación y otras reglas antes de llegar al orden fuente.

## Reglas prácticas

- En un empate real, la última declaración gana.
- El orden del HTML y el orden de carga de hojas externas pueden afectar qué regla aparece después.
- Las capas (`@layer`) permiten establecer prioridades explícitas entre grupos de estilos.
- Evita depender accidentalmente del orden de importación.

## Error frecuente

La última regla no siempre gana: primero se resuelven importancia, origen, capas y especificidad.

## Archivos de práctica

- `ejemplo-minimo.css`: implementación mínima comentada.
- `variantes.css`: implementaciones alternativas en contextos diferentes.
