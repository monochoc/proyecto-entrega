# Backend - ExponT

REST API en Node.js/Express para gestión de usuarios, exposiciones e inscripciones. Base de datos: MongoDB Atlas.

## Requisitos

- Node.js 20 o superior (recomendado: Node 22 via nvm)
- Cuenta en [MongoDB Atlas](https://www.mongodb.com/atlas)

## Instalación

```bash
git clone <url-del-repo>
cd backend-proyecto-web
npm install
cp .env.example .env
```

Editar `.env` con los valores correspondientes:

```
MONGO_URI=mongodb+srv://<usuario>:<password>@cluster0.xxxx.mongodb.net/expont_db?appName=Cluster0
JWT_SECRET=una_cadena_secreta_larga
```

## Uso

```bash
npm run dev
```

El servidor corre en `http://localhost:4000`.

El frontend debe correr en `http://localhost:3000` para que CORS funcione correctamente.

## Variables de entorno

| Variable | Descripción |
|----------|-------------|
| `MONGO_URI` | URI de conexión a MongoDB Atlas |
| `JWT_SECRET` | Clave secreta para firma de tokens |

## Endpoints

| Método | Ruta | Descripción |
|--------|------|-------------|
| POST | /api/auth/registro | Registro de usuario |
| POST | /api/auth/login | Inicio de sesión |
| GET | /api/exposiciones | Listar exposiciones activas |
| GET | /api/inscripciones/mia | Inscripción del usuario autenticado |
| POST | /api/inscripciones | Crear inscripción |
| DELETE | /api/inscripciones | Eliminar inscripción |

## Estructura

```
src/
├── config/       configuración de entorno y conexión a BD
├── controllers/  lógica de entrada/salida HTTP
├── middlewares/  manejo de errores
├── models/       esquemas Mongoose
├── routes/       definición de rutas y validadores
├── services/     lógica de negocio
└── utils/        bcrypt, respuestas HTTP
```
