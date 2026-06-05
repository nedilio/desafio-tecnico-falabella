# Task Manager Backend

Backend de gestión de tareas construido con `NestJS`, `TypeScript`, `PostgreSQL` y `TypeORM`.

## Stack

- `NestJS` para la API
- `TypeScript` con DTOs y validación
- `PostgreSQL` como base de datos
- `TypeORM` para persistencia y migraciones
- `Docker Compose` para levantar frontend + backend + base de datos

## Funcionalidad

- Crear una tarea
- Listar tareas
- Marcar una tarea como completada
- Filtrar tareas por estado
- Filtrar tareas por texto en el título

## Modelo de datos

La entidad `Task` contiene:

- `id` UUID
- `title` string requerido
- `description` string opcional
- `isCompleted` boolean con default `false`
- `createdAt`
- `updatedAt`

## Endpoints

### Crear tarea

```http
POST /tasks
Content-Type: application/json
```

```json
{
  "title": "Comprar pan",
  "description": "Integral"
}
```

### Listar tareas

```http
GET /tasks
```

### Filtrar por estado

```http
GET /tasks?isCompleted=true
```

### Filtrar por título

```http
GET /tasks?search=compra
```

### Marcar como completada

```http
PATCH /tasks/:id
Content-Type: application/json
```

```json
{
  "isCompleted": true
}
```

### Eliminar tarea

```http
DELETE /tasks/:id
```

## Variables de entorno

Archivo de ejemplo: [.env.example](/Users/nedilio/Dev/falabella/backend/.env.example:1)

```env
PORT=3000
CORS_ORIGIN=http://localhost:5173
DB_HOST=localhost
DB_PORT=5432
DB_USERNAME=dev_user
DB_PASSWORD=dev_password
DB_NAME=task_db
```

## Levantar el proyecto con Docker

Desde la raíz del repositorio (`/Users/nedilio/Dev/falabella`):

```bash
docker compose up --build
```

Esto levanta:

- `db` con PostgreSQL
- `backend` con NestJS
- `frontend` con la app React estática

El contenedor del backend:

1. espera a que PostgreSQL esté disponible
2. ejecuta `npm run migration:run`
3. inicia la app en `http://localhost:3000`

El frontend queda disponible en `http://localhost:5173`.

## Flujo oficial de evaluación

El flujo principal de revisión está documentado en el README de la raíz y usa:

```bash
docker compose up --build
```

Este README deja el detalle técnico del backend, pero el punto de entrada oficial del proyecto es la raíz del repositorio.

## Desarrollo local sin Docker

Para ejecutar el backend fuera de Docker se debe usar `Node.js 22`.

### 1. Levantar la base

Desde la raíz del repo:

```bash
docker compose up db -d
```

### 2. Instalar dependencias

Desde `backend/`:

```bash
npm install
```

### 3. Ejecutar migraciones

```bash
npm run migration:run
```

### 4. Levantar la app

```bash
npm run start:dev
```

## Scripts útiles

```bash
npm run build
npm run lint
npm run test:e2e
npm run migration:run
npm run migration:revert
```

## Testing

La suite e2e cubre el flujo básico del módulo `tasks`:

- crear tarea
- listar tareas
- marcar tarea como completada
- filtrar por `isCompleted`
- filtrar por `search`
- validar errores `400`

Ejecutar:

```bash
npm run build
npm run lint
npm run test:e2e
```

La base de datos debe estar levantada para estos tests.

## Migraciones

El backend usa migraciones TypeORM:

```bash
npm run migration:run
npm run migration:revert
```

Con Docker, esas migraciones se ejecutan automáticamente al iniciar el contenedor.

## Notas de implementación

- La validación de requests usa `ValidationPipe` global con `class-validator`.
- El schema se controla mediante migraciones TypeORM.
- El filtro de búsqueda usa `ILIKE` en PostgreSQL para búsqueda case-insensitive.
