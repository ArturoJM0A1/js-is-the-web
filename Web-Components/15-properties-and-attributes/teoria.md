# Properties and Attributes

## Teoría

Los atributos pertenecen al marcado HTML y sus valores se representan como texto. Las propiedades pertenecen a la instancia JavaScript y pueden contener cualquier tipo de dato. En un componente, ambos suelen sincronizarse: el atributo sirve para configuración declarativa y la propiedad para interacción desde JavaScript.

## Reglas prácticas

- Declara qué atributos se observan.
- Convierte tipos explícitamente al leer atributos.
- Las propiedades pueden ser objetos, arrays o funciones; los atributos son strings.
- Define getters/setters cuando necesites controlar la actualización de una propiedad.

## Error frecuente

No esperes que asignar una propiedad actualice automáticamente el atributo, salvo que implementes esa sincronización.

## Archivos de práctica

- `ejemplo-minimo.js`: implementación mínima comentada.
- `variantes.js`: implementaciones alternativas en contextos diferentes.
