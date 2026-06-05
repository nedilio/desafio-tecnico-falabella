# Task Manager

Proyecto de gestión de tareas con backend en `NestJS` + `TypeScript` y base de datos `PostgreSQL`.

## Estructura

- `backend/`: API REST construida con NestJS
- `frontend/`: aplicación React + Vite
- `docker-compose.yml`: levanta frontend + backend + base de datos

## Stack

- `NestJS`
- `TypeScript`
- `PostgreSQL`
- `TypeORM`
- `React`
- `Vite`
- `Docker Compose`

## Cómo levantar el proyecto

Desde la raíz del repositorio:

```bash
docker compose up --build
```

Esto levanta:

- `db`: PostgreSQL
- `backend`: API NestJS
- `frontend`: aplicación web estática

Durante el arranque del backend:

1. espera a que la base de datos esté disponible
2. corre las migraciones TypeORM
3. inicia la API en `http://localhost:3000`

El frontend queda disponible en `http://localhost:5173` y consume la API publicada por el backend en `http://localhost:3000`.

## Flujo oficial de evaluación

El flujo esperado para revisar el challenge es:

```bash
docker compose up --build
```

Con ese comando se construye el frontend y el backend, se levanta PostgreSQL y se aplican las migraciones automáticamente antes de iniciar la API.

## Variables de entorno del backend

El backend usa estas variables:

```env
PORT=3000
CORS_ORIGIN=http://localhost:5173
DB_HOST=db
DB_PORT=5432
DB_USERNAME=dev_user
DB_PASSWORD=dev_password
DB_NAME=task_db
```

Referencia: [backend/.env.example](/Users/nedilio/Dev/falabella/backend/.env.example:1)

## Funcionalidad del backend

- Crear una tarea
- Listar tareas
- Marcar una tarea como completada
- Filtrar tareas por estado
- Filtrar tareas por texto en el título

## Endpoints principales

- `POST /tasks`
- `GET /tasks`
- `PATCH /tasks/:id`
- `DELETE /tasks/:id`
- `GET /tasks?isCompleted=true`
- `GET /tasks?search=texto`

## Frontend

- UI en `http://localhost:5173`
- API consumida desde `http://localhost:3000`
- El build del contenedor usa `VITE_API_URL=http://localhost:3000`

## Desarrollo local del backend

Si quieres correr el backend fuera de Docker pero reutilizando la base del `docker compose`:

```bash
docker compose up db -d
cd backend
npm install
npm run migration:run
npm run start:dev
```

## Tests

Desde `backend/`:

```bash
npm run build
npm run lint
npm run test:e2e
```

La suite e2e prueba el flujo básico del módulo `tasks` contra PostgreSQL.

## Migraciones

Desde `backend/`:

```bash
npm run migration:run
npm run migration:revert
```

En el flujo con Docker no hace falta ejecutarlas manualmente porque el contenedor del backend las corre al iniciar.

## Documentación adicional

La documentación técnica específica del backend está en:

- [backend/README.md](/Users/nedilio/Dev/falabella/backend/README.md:1)

La documentación del frontend está en:

- [frontend/README.md](/Users/nedilio/Dev/falabella/frontend/README.md:1)
