# Blog API

API REST para administrar autores y sus publicaciones. Está construida con Node.js, Express y PostgreSQL, y ofrece documentación interactiva con Swagger UI.

## Estructura del proyecto

```text
.
├── src/
│   ├── app.js
│   ├── server.js
│   ├── controllers/
│   │   ├── authorsController.js
│   │   └── postsController.js
│   ├── db/
│   │   ├── config.js
│   │   ├── setup.sql
│   │   ├── seed.sql
│   │   └── test-connection.js
│   ├── docs/
│   │   └── openapi.yaml
│   ├── routes/
│   │   ├── authorsRouter.js
│   │   ├── indexRouter.js
│   │   └── postsRouter.js
│   └── utils/
│       └── validators.js
├── test/
│   ├── authors.test.js
│   ├── posts.test.js
│   └── validators.test.js
├── .env.example
├── package.json
└── vitest.config.js
```

- `src/server.js` carga las variables de entorno e inicia el servidor HTTP.
- `src/app.js` configura Express, el middleware JSON, el manejo de errores y Swagger UI.
- `src/routes/` define las rutas HTTP y las conecta con sus controladores. `indexRouter.js` agrupa las rutas de autores y publicaciones.
- `src/controllers/` implementa la lógica de las operaciones de autores y publicaciones, incluyendo las consultas a PostgreSQL.
- `src/db/` contiene la conexión a la base de datos (`config.js`), el SQL para crear tablas (`setup.sql`) y para cargar datos de ejemplo (`seed.sql`). `test-connection.js` sirve para comprobar la conexión.
- `src/utils/validators.js` contiene funciones de validación reutilizadas por la API.
- `src/docs/openapi.yaml` describe los endpoints y modelos de la API; `app.js` publica Swagger UI en `/api-docs`.
- `test/` contiene pruebas de integración para autores y publicaciones, además de pruebas unitarias de validadores.
- `package.json` declara dependencias y comandos npm; `vitest.config.js` configura Vitest.
- `.env.example` sirve como plantilla para crear el archivo local `.env`.

## Requisitos

- Visual Studio Code.
- Node.js y npm.
- PostgreSQL y el cliente de línea de comandos `psql`.

## Ejecución local desde VS Code

1. Abre la carpeta del proyecto en VS Code y abre una terminal integrada (**Terminal > New Terminal**).

2. Instala las dependencias:

   ```bash
   npm install
   ```

   Este comando instala las dependencias declaradas en `package.json`, incluyendo:

   ```text
   dotenv: ^18.0.10
   express: ^5.3.0
   pg: ^8.23.1
   swagger-ui-express: ^5.0.1
   yamljs: ^0.3.0
   ```

3. Crea una base de datos local llamada `blog_api`. Puedes hacerlo desde pgAdmin o desde la terminal:

   ```powershell
   createdb -U postgres blog_api
   ```

4. Copia el archivo de ejemplo y edita `.env` con los datos de tu PostgreSQL:

   ```powershell
   Copy-Item .env.example .env
   ```

   El contenido debe tener este formato; reemplaza `tu_password` y los demás valores si tu configuración es distinta:

   ```env
   PORT=3000
   DATABASE_URL=postgresql://postgres:tu_password@localhost:5432/blog_api
   ```

   No subas `.env` ni credenciales reales al repositorio.

5. Crea las tablas. `psql` solicitará la contraseña del usuario de PostgreSQL:

   ```powershell
   psql -U postgres -d blog_api -f src/db/setup.sql
   ```

   Opcionalmente, carga los datos de ejemplo:

   ```powershell
   psql -U postgres -d blog_api -f src/db/seed.sql
   ```

6. Inicia la API desde la terminal integrada:

   ```bash
   npm run dev
   ```

   La API estará disponible en `http://localhost:3000`; Swagger UI, en `http://localhost:3000/api-docs/`. Para ejecutarla sin recarga automática, usa `npm start`.

Este modo ejecuta la API en tu computadora; no la publica en Internet. Mantén abierta la terminal de VS Code mientras la estés usando.

## Tests

Los tests de autores y publicaciones son de integración: se conectan a PostgreSQL y limpian las tablas antes de cada caso. Usa una **base de datos de pruebas dedicada**, no una base con datos que quieras conservar. Vitest lee la conexión desde `.env.test` y exige que el nombre de la base termine en `_test`. Copia la plantilla:

```powershell
Copy-Item .env.test.example .env.test
```

En Git Bash:

```bash
cp .env.test.example .env.test
```

Edita `.env.test` con tu contraseña de PostgreSQL y crea la base de pruebas y sus tablas:

```sh
createdb -U postgres blog_api_test
psql -U postgres -d blog_api_test -f src/db/setup.sql
```

Después de configurar `DATABASE_URL` en `.env.test`, ejecuta:

```bash
npm test -- --run
```

No uses `.env` para los tests: puede apuntar a la base de desarrollo. `.env.test` está excluido de Git y no debe subirse al repositorio.

Para ejecutar Vitest en modo interactivo:

```bash
npm test
```

## Documentación OpenAPI

Con el servidor local en ejecución, abre Swagger UI en [http://localhost:3000/api-docs/](http://localhost:3000/api-docs/). La especificación OpenAPI está en [`src/docs/openapi.yaml`](src/docs/openapi.yaml).

## Deployment en Railway

1. En Railway, crea un proyecto con **Deploy from GitHub repo** y selecciona [este repositorio](https://github.com/hamiltonval/ProyectoM2_Hamilton_Valdes). Elige la rama que quieras desplegar.
2. Añade un servicio PostgreSQL al mismo proyecto.
3. En las variables del servicio de la API configura:
   - `DATABASE_URL`: referencia la URL **interna** de PostgreSQL, por ejemplo `${{Postgres.DATABASE_URL}}`. Usa el nombre real de tu servicio de base de datos en la referencia.
   - `PORT`: Railway lo asigna automáticamente; no es necesario definirlo manualmente.
4. Railway inicia la API con `npm start`. Ejecuta `src/db/setup.sql` una vez contra la base de datos de Railway; ejecuta también `src/db/seed.sql` si quieres cargar los datos de ejemplo.
5. En la configuración de Networking del servicio de la API, genera un dominio público.

La URL interna de PostgreSQL es solo para la comunicación entre servicios del mismo proyecto; úsala en `DATABASE_URL` y no la compartas con consumidores de la API. La URL pública es el dominio HTTPS que Railway genera. La especificación OpenAPI usa `https://proyectom2hamiltonvaldes-production.up.railway.app` como servidor de producción, en la raíz del dominio para que **Try it out** construya correctamente las rutas. Confirma que ese dominio siga asignado en Railway y actualiza `src/docs/openapi.yaml` si cambia. Las rutas públicas serán `<URL pública>/authors`, `<URL pública>/posts` y `<URL pública>/api-docs/`. No subas el archivo `.env`: configura las variables directamente en Railway.

