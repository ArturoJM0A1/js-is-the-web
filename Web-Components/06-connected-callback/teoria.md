# connectedCallback()

## Teoría

`connectedCallback()` se ejecuta cuando un Custom Element se conecta al documento. Es el lugar habitual para iniciar renderizado, registrar listeners o conectar recursos. Puede ejecutarse más de una vez si el elemento se elimina y vuelve a insertarse.

## Reglas prácticas

- Comprueba o controla si la inicialización ya ocurrió.
- Registra listeners en elementos propios o externos según su ciclo de vida.
- Usa `this.isConnected` cuando necesites consultar el estado de conexión.
- Prepara los atributos antes de conectar cuando sean necesarios para el render inicial.

## Error frecuente

No crees intervalos o listeners externos repetidos sin una limpieza o mecanismo de protección.

## Archivos de práctica

- `ejemplo-minimo.js`: implementación mínima comentada.
- `variantes.js`: implementaciones alternativas en contextos diferentes.
