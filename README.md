# Backend - Posts API

API REST para gestión de publicaciones construida con NestJS y MongoDB (Atlas).

## Inicio rápido

```bash
npm install
npm run start:dev
```

El servidor se levanta en `http://localhost:3000`. Requiere conexión a MongoDB Atlas (configurado vía `.env`).

## Endpoints

| Método | Ruta           | Descripción                            |
| ------ | -------------- | -------------------------------------- |
| `POST` | `/posts`       | Crear una publicación                  |
| `GET`  | `/posts`       | Listar publicaciones activas           |
| `GET`  | `/posts/:id`   | Obtener una publicación por ID         |
| `PUT`  | `/posts/:id`   | Actualizar una publicación             |
| `DELETE` | `/posts/:id` | Soft delete (marca `isDeleted: true`) |

## Operaciones de delete

El `DELETE` implementa un **soft delete**: no elimina el documento de la base de datos, sino que establece `isDeleted: true`. Las publicaciones eliminadas se excluyen de `GET /posts` y `GET /posts/:id`.

## Tests

```bash
npm run test        # tests unitarios
npm run test:e2e    # tests e2e
```

## Contribuir

Hacer fork del repositorio, crear una rama con la feature o fix, y abrir un pull request. Mantener el estilo de código existente (Prettier + ESLint).
