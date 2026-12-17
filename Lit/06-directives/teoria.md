# Directives

## Teoría

Las directivas de Lit son funciones especializadas que controlan cómo se procesa o actualiza una parte de una plantilla. La biblioteca incluye directivas como `repeat`, `when`, `choose`, `classMap`, `styleMap`, `ifDefined`, `live` y otras en módulos específicos. Cada directiva resuelve un caso de renderizado concreto.

## Reglas prácticas

- Importa cada directiva desde su paquete correspondiente, normalmente `lit/directives/...`.
- Utiliza `repeat` cuando la identidad estable de cada elemento sea importante.
- Usa `ifDefined` para omitir atributos cuando el valor sea `undefined`.
- Lee la documentación de la directiva concreta para conocer su semántica.

## Error frecuente

No todas las directivas vienen del import principal `lit`; una ruta incorrecta produce error de módulo.

## Archivos de práctica

- `ejemplo-minimo.js`: implementación mínima comentada.
- `variantes.js`: implementaciones alternativas en contextos diferentes.
