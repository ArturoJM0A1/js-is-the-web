# Attribute Binding (?attribute)

## Teoría

El binding de atributos asigna un valor al atributo HTML del elemento destino. Para atributos booleanos se usa el prefijo `?`, por ejemplo `?disabled=${condicion}`. Lit agrega el atributo cuando la expresión es verdadera y lo elimina cuando es falsa.

## Reglas prácticas

- Usa `?atributo=${booleano}` para atributos booleanos.
- Usa `atributo=${valor}` para atributos de texto.
- Usa `.propiedad=${valor}` cuando necesites asignar una propiedad JavaScript.
- Ten presente que los atributos booleanos se representan por presencia o ausencia, no por el texto `true` o `false`.

## Error frecuente

No uses `disabled="false"`: la mera presencia del atributo HTML deshabilita el control.

## Archivos de práctica

- `ejemplo-minimo.js`: implementación mínima comentada.
- `variantes.js`: implementaciones alternativas en contextos diferentes.
