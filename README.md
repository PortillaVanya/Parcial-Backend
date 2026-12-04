# Parcial 3 - API RESTful con NestJS, TypeORM (MySQL), JWT y Swagger

Proyecto base para el **Parcial 3 de Programación Backend**, desarrollado con **NestJS**, **TypeORM** conectado a **MySQL** mediante `ConfigService`, validación de DTOs con `class-validator`, autenticación y autorización con **JWT** (`Passport`), y documentación interactiva con **Swagger**.

---

## Descripción del Proyecto

La API implementa un sistema de **Gestión de Productos y Categorías** con control de acceso basado en usuarios y roles (`ADMIN` y `USER`):

- **Autenticación (`/api/auth`)**: Registro de usuarios, inicio de sesión con emisión de token JWT y consulta del perfil autenticado.
- **Usuarios (`/api/usuarios`)**: Gestión administrativa de usuarios (protegida para rol `ADMIN`, con contraseñas cifradas usando `bcrypt`).
- **Categorías (`/api/categorias`)**: Consulta pública de categorías y gestión administrativa (`POST`, `PATCH`, `DELETE` solo `ADMIN`).
- **Productos (`/api/productos`)**: Consulta pública de productos y creación/edición/eliminación autenticada (validando propiedad del usuario o rol `ADMIN`).

---

## Modelo Entidad-Relación (ER)

El modelo cuenta con **3 entidades principales** implementadas con TypeORM:

```mermaid
erDiagram
    USUARIO ||--o{ PRODUCTO : "crea"
    CATEGORIA ||--o{ PRODUCTO : "clasifica"

    USUARIO {
        int id PK
        string nombre
        string email UK
        string password
        enum rol
        boolean activo
        datetime created_at
        datetime updated_at
    }

    CATEGORIA {
        int id PK
        string nombre UK
        text descripcion
        boolean activo
        datetime created_at
        datetime updated_at
    }

    PRODUCTO {
        int id PK
        string nombre
        text descripcion
        decimal precio
        int stock
        boolean activo
        int categoria_id FK
        int usuario_id FK
        datetime created_at
        datetime updated_at
    }
```

---

## Variables de Entorno

Crea un archivo `.env` en la raíz del proyecto (puedes guiarte con `.env.example`) con las siguientes variables:

```env
PORT=3000

# Base de datos MySQL
DB_HOST=localhost
DB_PORT=3306
DB_USERNAME=root
DB_PASSWORD=
DB_NAME=parcial_db
DB_SYNC=false
DB_LOGGING=false

# Autenticación JWT
JWT_SECRET=cambia_esta_clave_secreta_en_produccion
JWT_EXPIRES_IN=1h

# Semilla de administrador inicial
ADMIN_NOMBRE=
ADMIN_EMAIL=admin@parcial.com
ADMIN_PASSWORD=
```

> Al iniciar la aplicación, si no existe ningún usuario con rol `ADMIN`, se creará automáticamente el administrador inicial usando `ADMIN_NOMBRE`, `ADMIN_EMAIL` y `ADMIN_PASSWORD` para que puedas iniciar sesión en `POST /api/auth/login`.

---

## Instalación y Ejecución Local

1. Instalar dependencias:

```bash
npm install
```

2. Asegurarse de tener una base de datos MySQL creada (por ejemplo, `parcial_db`) y configurada en `.env`.

3. Ejecutar el servidor en modo desarrollo:

```bash
npm run start:dev
```

4. Acceder a la documentación de **Swagger**:

```text
http://localhost:3000/api/docs
```

---

## Endpoints Principales

| Módulo | Método | Ruta | Descripción | Acceso |
| :--- | :--- | :--- | :--- | :--- |
| **Auth** | `POST` | `/api/auth/register` | Registrar un nuevo usuario (`USER`) | Público |
| **Auth** | `POST` | `/api/auth/login` | Iniciar sesión y obtener `access_token` | Público |
| **Auth** | `GET` | `/api/auth/profile` | Obtener perfil del usuario autenticado | JWT |
| **Usuarios** | `GET` | `/api/usuarios` | Listar todos los usuarios | JWT + `ADMIN` |
| **Usuarios** | `POST` | `/api/usuarios` | Crear usuario (con rol) | JWT + `ADMIN` |
| **Usuarios** | `GET` | `/api/usuarios/:id` | Obtener usuario por ID | JWT + `ADMIN` |
| **Usuarios** | `PATCH` | `/api/usuarios/:id` | Actualizar usuario | JWT + `ADMIN` |
| **Usuarios** | `DELETE` | `/api/usuarios/:id` | Eliminar usuario | JWT + `ADMIN` |
| **Categorías** | `GET` | `/api/categorias` | Listar todas las categorías | Público |
| **Categorías** | `GET` | `/api/categorias/:id` | Obtener categoría y sus productos | Público |
| **Categorías** | `POST` | `/api/categorias` | Crear categoría | JWT + `ADMIN` |
| **Categorías** | `PATCH` | `/api/categorias/:id` | Actualizar categoría | JWT + `ADMIN` |
| **Categorías** | `DELETE` | `/api/categorias/:id` | Eliminar categoría | JWT + `ADMIN` |
| **Productos** | `GET` | `/api/productos` | Listar todos los productos | Público |
| **Productos** | `GET` | `/api/productos/:id` | Obtener producto por ID | Público |
| **Productos** | `GET` | `/api/productos/mis-productos` | Listar los productos del usuario autenticado | JWT + `USER`/`ADMIN` |
| **Productos** | `POST` | `/api/productos` | Crear producto | JWT |
| **Productos** | `PATCH` | `/api/productos/:id` | Actualizar producto | JWT (Propietario o `ADMIN`) |
| **Productos** | `DELETE` | `/api/productos/:id` | Eliminar producto | JWT (Propietario o `ADMIN`) |

---

## Caso Práctico del Parcial

Para completar este parcial debes realizar los siguientes dos puntos:

1. **Despliegue de la API**:
   - Seguir paso a paso el video visto en la práctica de clase para realizar el despliegue de esta API junto con su base de datos MySQL y sus respectivas variables de entorno.

2. **Implementación de un Endpoint Adicional (Protegido por Autenticación y Autorización)**:
   - Es necesario que implementes **al menos un endpoint adicional** a los que ya tiene la API, el cual **debe estar protegido obligatoriamente por autenticación (`JwtAuthGuard`) y autorización (`RolesGuard` con `@Roles(...)` o validación de propietario/rol)**.
   - Debe seguir las buenas prácticas del proyecto: DTO con `class-validator` (si recibe cuerpo o query), lógica en el `Service`, ruta en el `Controller` y documentación completa con **Swagger** (`@ApiBearerAuth()`, `@ApiOperation()`, `@ApiResponse()`).
   - **Ejemplos sugeridos** (puedes elegir uno o proponer otro equivalente):
     - `PATCH /api/productos/:id/stock`: Actualizar únicamente el stock de un producto validando con un DTO específico (protegido con JWT y autorizado solo para el propietario del producto o rol `ADMIN`).
     - `GET /api/productos/mis-productos`: Listar los productos creados por el usuario autenticado usando `@CurrentUser()` (protegido con JWT y `@Roles(Rol.USER, Rol.ADMIN)`).
     - `PATCH /api/categorias/:id/estado`: Activar o desactivar una categoría (protegido con JWT y autorizado únicamente para rol `ADMIN`).
     - `GET /api/usuarios/estadisticas`: Obtener estadísticas generales de usuarios y productos registrados (protegido con JWT y autorizado únicamente para rol `ADMIN`).
