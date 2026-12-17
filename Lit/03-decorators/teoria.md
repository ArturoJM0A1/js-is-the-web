# Decorators (@property, @state)

## Teoría

Lit ofrece decoradores para declarar propiedades reactivas en clases. `@property()` declara una propiedad pública y normalmente la sincroniza con un atributo; `@state()` declara estado interno reactivo que no se refleja como atributo público. El soporte depende de la configuración de TypeScript o del compilador de decoradores utilizado.

## Reglas prácticas

- Usa `@property()` para datos configurables desde fuera.
- Usa `@state()` para estado interno del componente.
- Con decoradores estándar modernos de Lit, usa la sintaxis `accessor` cuando corresponda.
- Configura TypeScript según la guía de la versión de Lit instalada.

## Error frecuente

No mezcles sin revisar configuraciones de decoradores legacy y decoradores estándar: la sintaxis y el soporte del compilador pueden diferir.

## Archivos de práctica

- `ejemplo-minimo.ts`: implementación mínima comentada.
- `variantes.ts`: implementaciones alternativas en contextos diferentes.
