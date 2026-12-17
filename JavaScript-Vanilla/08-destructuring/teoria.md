# Destructuring

## Teoría

La desestructuración extrae valores de arrays u objetos y los asigna a variables mediante una sintaxis declarativa. En objetos se usan los nombres de las propiedades (con posibilidad de renombrar); en arrays importa la posición. También permite valores por defecto y desestructuración anidada.

## Reglas prácticas

- En objetos, `const { nombre: alias } = objeto` renombra la variable.
- En arrays, las posiciones vacías permiten saltar elementos.
- Los valores por defecto se usan ante `undefined`, no ante `null`.
- Puedes desestructurar parámetros de función.

## Error frecuente

El nombre a la izquierda debe coincidir con la propiedad, salvo que uses la sintaxis de renombrado.

## Archivos de práctica

- `ejemplo-minimo.js`: implementación mínima comentada.
- `variantes.js`: implementaciones alternativas en contextos diferentes.
