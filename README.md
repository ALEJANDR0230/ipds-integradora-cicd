# U3 Tareas · Práctica integradora IPDS

Adaptación de [U3 Tareas](https://github.com/ALEJANDR0230/u3-infraestructura-tareas) para demostrar integración, entrega continua y monitoreo. El tablero permite registrar, consultar, actualizar y eliminar tareas de prueba. El selector Ordenar permite mostrar las más recientes o las más antiguas. La API acepta `GET /api/tareas?orden=recientes` o `GET /api/tareas?orden=antiguas`.

- Aplicación: https://ipds-integracion-tareas-alejandro.onrender.com/
- Salud de la aplicación y de SQLite: https://ipds-integracion-tareas-alejandro.onrender.com/health
- Resultados e historial del pipeline: https://github.com/ALEJANDR0230/ipds-integradora-cicd/actions

## Requisitos y ejecución local

Usa Node.js 24 y npm. Ejecuta desde la carpeta del repositorio:

    npm ci --ignore-scripts
    npm start

Abre http://localhost:3000/ y http://localhost:3000/health. Para Docker puedes ejecutar `docker compose up --build` y usar la dirección publicada por Compose.

## Revisiones antes de integrar

    npm run lint
    npm test

ESLint aplica reglas de análisis estático. Las pruebas de integración verifican las rutas HTTP, las validaciones y el almacenamiento. Las pruebas usan SQLite temporal y puerto local dinámico.

Usa una rama `feat/*` para el cambio y sube los commits a GitHub. La rama `main` es la fuente del despliegue. GitHub Actions valida el código y Render despliega los cambios de `main` cuando las comprobaciones pasan. La verificación de disponibilidad se ejecuta por horario o de forma manual desde Actions y registra el estado HTTP, el tiempo de respuesta y la revisión publicada.

## Configuración

`render.yaml` define el servicio de Render, el Dockerfile, la ruta `/health` y el despliegue automático. `PORT` indica el puerto, `APP_ENV` etiqueta el entorno y `DATA_DIR` apunta al directorio de SQLite. Render Free utiliza almacenamiento efímero. Los registros de demostración pueden perderse al reiniciar o volver a desplegar. Usa exclusivamente datos ficticios.
