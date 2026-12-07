# Proyecto-Node-js
API desplegada en: https://proyecto-node-qhul6loiy-aed-0ef9.vercel.app

Permite consultar, crear, actualizar y eliminar productos almacenados en Firestore, con una capa de autenticación mediante JWT que protege las operaciones de escritura.

## Tecnologías

- Node.js + Express
- Firebase / Firestore (base de datos en la nube)
- Firebase Authentication (validación de credenciales)
- JSON Web Tokens (jsonwebtoken)
- dotenv, cors

## Arquitectura

El proyecto separa responsabilidades en capas:

```
src/
├── config/        → conexión a Firebase
├── models/        → interacción directa con Firestore
├── services/      → lógica de negocio y validaciones
├── controllers/   → manejo de peticiones y respuestas HTTP
├── routes/        → definición de endpoints
└── middlewares/   → autenticación y verificación de roles
```

## Instalación

```bash
git clone https://github.com/AlbertoDonnet/Proyecto-Node-js.git
cd Proyecto-Node-js
pnpm install
```


## Variables de entorno

El archivo `.env` está excluido del repositorio mediante `.gitignore` para proteger las claves de Firebase y la firma de los tokens JWT.

### Variables requeridas
* `PORT`: puerto del servidor local (por defecto `3000`)
* `FIREBASE_API_KEY`: API Key del proyecto de Firebase
* `FIREBASE_AUTH_DOMAIN`: dominio de autenticación de Firebase
* `FIREBASE_PROJECT_ID`: ID del proyecto en Firebase
* `FIREBASE_STORAGE_BUCKET`: bucket de almacenamiento de Firebase
* `FIREBASE_MESSAGING_SENDER_ID`: ID del remitente de mensajería
* `FIREBASE_APP_ID`: ID de la aplicación web de Firebase
* `JWT_SECRET`: clave secreta utilizada para firmar y verificar los tokens JWT
* `DEMO_EMAIL`: correo electrónico del usuario de prueba con rol `admin`
* `DEMO_PASSWORD`: contraseña del usuario de prueba

### Configuración en local y en Vercel
* **En local:** creá un archivo `.env` en la raíz del proyecto con las variables listadas arriba antes de ejecutar el servidor.
* **En Vercel:** cargá estas mismas variables en **Settings → Environment Variables** (marcando **Production** y los entornos que correspondan) y realizá un **Redeploy** para aplicar los cambios.



## Endpoints

### Autenticación

| Método | Ruta | Descripción |
|--------|------|-------------|
| POST | `/auth/login` | Valida las credenciales y devuelve un Bearer Token |

**Utilizar:**

```json
{
  "email": "admin@ejemplo.com",
  "password": "clave123"
}
```


El token tiene una validez de 1 hora.

### Productos

| Método | Ruta | Acceso | Descripción |
|--------|------|--------|-------------|
| GET | `/api/products` | Público | Devuelve todos los productos |
| GET | `/api/products/:id` | Público | Devuelve un producto por ID |
| POST | `/api/products/create` | Admin | Crea un nuevo producto |
| PUT | `/api/products/:id` | Admin | Actualiza un producto existente |
| DELETE | `/api/products/:id` | Admin | Elimina un producto |

**Body para crear un producto:**

```json
{
  "name": "Nombre del producto",
  "price": 15000,
  "category": "terror"
}

```
**Body para actualizar un producto:**

Acepta actualizaciones parciales: solo se modifican los campos enviados.

```json
{
  "price": 32000
}
```

### Rutas protegidas

Las operaciones de creación, actualización y eliminación requieren un token válido de un usuario con rol `admin`, enviado en el header:

```
Authorization: Bearer <token>
```

## Códigos de estado

| Código | Situación |
|--------|-----------|
| 200 | Petición exitosa |
| 201 | Producto creado |
| 400 | Faltan campos obligatorios o son inválidos |
| 401 | Token ausente, inválido o expirado |
| 403 | El usuario no tiene permisos de administrador |
| 404 | Producto o ruta inexistente |
| 500 | Error interno o del servicio de datos |

