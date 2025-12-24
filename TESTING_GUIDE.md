# Guía de Pruebas con Thunder Client - API AFA SENA

Esta guía te ayudará a probar la API REST utilizando la extensión **Thunder Client** en VS Code.

## 1. Preparación

Asegúrate de que la API esté ejecutándose. Abre una terminal y ejecuta:

```bash
npm start
```

Deberías ver un mensaje indicando que el servidor está corriendo en `http://localhost:3000` y conectado a la base de datos MySQL.

## 2. Configuración de Thunder Client

1.  Abre la extensión **Thunder Client** en la barra lateral de VS Code.
2.  Haz clic en el botón **"New Request"** para hacer pruebas rápidas o crea una **"New Collection"** llamada `API AFA` para organizar tus peticiones.

## 3. Pruebas de Endpoints

### 3.1. Verificar Estado de la API (Health Check)

*   **Método:** `GET`
*   **URL:** `http://localhost:3000/`
*   **Descripción:** Verifica que la API esté en línea.
*   **Respuesta Esperada (200 OK):**
    ```json
    {
      "afa_mensaje": "API REST SENA - Andre Felipe Agredo",
      "afa_version": "1.0.0",
      ...
    }
    ```

### 3.2. Registrar un Usuario (Auth)

*   **Método:** `POST`
*   **URL:** `http://localhost:3000/afa/auth/registro`
*   **Body:** Selecciona la pestaña **Body** -> **JSON** y pega lo siguiente:
    ```json
    {
      "afa_login": "usuario_prueba",
      "afa_password": "password123",
      "afa_persona": "Juan Perez",
      "afa_rol": 1,
      "afa_aplicativo": 1
    }
    ```
*   **Nota:** Asegúrate de que los IDs de rol y aplicativo existan en tu base de datos, o usa valores que sepas que son válidos (por defecto 1 suele funcionar si hay datos semilla).

### 3.3. Iniciar Sesión (Login)

*   **Método:** `POST`
*   **URL:** `http://localhost:3000/afa/auth/login`
*   **Body (JSON):**
    ```json
    {
      "afa_login": "usuario_prueba",
      "afa_password": "password123"
    }
    ```
*   **Respuesta Esperada (200 OK):** Recibirás un token JWT.
    ```json
    {
      "afa_status": "success",
      "afa_datos": {
        "afa_token": "eyJhbGciOiJIUzI1NiIsInR...",
        "afa_tipo": "Bearer"
      }
    }
    ```
*   **IMPORTANTE:** Copia el valor de `afa_token` para el siguiente paso.

### 3.4. Obtener Usuarios (Ruta Protegida)

*   **Método:** `GET`
*   **URL:** `http://localhost:3000/afa/usuarios`
*   **Auth:**
    1.  Ve a la pestaña **Auth**.
    2.  Selecciona **Bearer Token**.
    3.  Pega el token que copiaste en el paso anterior en el campo **Token**.
*   **Respuesta Esperada (200 OK):** Una lista de usuarios.
    ```json
    [
      {
        "id_usuario_autonumerico": 1,
        "persona": "Juan Perez",
        ...
      }
    ]
    ```

## 4. Solución de Problemas

*   **Error de Conexión:** Verifica que MySQL esté corriendo y que las credenciales en el archivo `.env` sean correctas.
*   **401 Unauthorized:** Asegúrate de haber copiado correctamente el token y de haberlo puesto en la sección Auth > Bearer Token.
*   **404 Not Found:** Verifica la URL y el método (GET, POST, etc.).
