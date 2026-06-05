# Actividad 8 - API de un blog con Express y MySQL

API REST de un blog que gestiona **posts** y **autores**, construida con Node.js, Express y MySQL siguiendo la metodologia del profesor Mario Giron Martin (estructura `index.js -> src/app.js -> routes -> controllers -> models`, `mysql2/promise` sin ORM, validacion con `yup`).

## Requisitos

- Node.js
- MySQL 8

## Instalacion

```bash
npm install
```

## Configuracion

1. Copia `.env.example` a `.env` y ajusta tus credenciales de MySQL.
2. Importa la base de datos ejecutando el fichero `schema.sql` (crea la base `blog_db`, las tablas y datos de ejemplo).

```bash
mysql -u root -p < schema.sql
```

## Ejecucion

```bash
npm run dev   # con nodemon
npm start     # node index.js
```

El servidor arranca en `http://localhost:3000`.

## Modelo de datos

- **autores**: `id`, `nombre`, `email` (unico), `imagen`, `creado_en`.
- **posts**: `id`, `titulo`, `descripcion`, `fecha_creacion`, `categoria`, `autor_id` (FK -> autores), `creado_en`.
- Relacion **1:N**: un autor escribe muchos posts; cada post pertenece a un autor.

## Endpoints

Todas las rutas parten del prefijo `/api`.

| Metodo | Ruta | Descripcion |
|---|---|---|
| GET | `/api/posts` | Lista de posts (cada uno con todos los datos de su autor, via JOIN) |
| GET | `/api/posts/:postId` | Detalle de un post con su autor |
| POST | `/api/posts` | Crea un post (validacion con yup) |
| PUT | `/api/posts/:postId` | Actualiza un post |
| DELETE | `/api/posts/:postId` | Elimina un post |
| GET | `/api/autores` | Lista de autores |
| GET | `/api/autores/:autorId` | Detalle de un autor |
| GET | `/api/autores/:autorId/posts` | Posts escritos por ese autor |
| POST | `/api/autores` | Crea un autor (validacion con yup) |
| PUT | `/api/autores/:autorId` | Actualiza un autor |
| DELETE | `/api/autores/:autorId` | Elimina un autor |

Cada post recuperado incluye un objeto `autor` con todos sus datos, no solo el identificador.

## Pruebas

Usa el fichero `peticiones.rest` (extension REST Client de VS Code) para probar todos los endpoints.

## Entrega

- Repositorio GitHub publico (sin `node_modules`, excluido por `.gitignore`).
- Fichero `schema.sql` con la estructura de las tablas y datos de ejemplo.