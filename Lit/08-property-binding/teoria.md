# Property Binding (.property)

## Teoría

El binding de propiedades usa un punto antes del nombre (`.propiedad`) para asignar una propiedad JavaScript del elemento, en lugar de serializar el valor como atributo HTML. Es importante para pasar objetos, arrays, funciones y otros valores que no deben convertirse a string.

## Reglas prácticas

- Escribe `.propiedad=${valor}` dentro de la plantilla.
- Usa property binding para datos complejos.
- El nombre debe corresponder a una propiedad real del elemento destino.
- Distingue `.value` de `value` cuando el control necesita sincronización de propiedad.

## Error frecuente

Sin el punto, Lit realiza un binding de atributo y puede convertir un objeto en texto.

## Archivos de práctica

- `ejemplo-minimo.js`: implementación mínima comentada.
- `variantes.js`: implementaciones alternativas en contextos diferentes.
