# Chat en Tiempo Real (Estilo Slack)

Aplicación de chat en tiempo real inspirada en Slack, con salas, usuarios conectados e indicador de escritura.

## Funcionalidades:
- **Autenticación simple:** ingresa un nombre de usuario al iniciar.
- **Salas de chat:** únete a salas predefinidas (general, soporte, random).
- **Mensajería en tiempo real:** envía y recibe mensajes instantáneamente.
- **Presencia de usuarios:** visualiza quiénes están conectados en cada sala.
- **Indicador "escribiendo…":** muestra cuándo otro usuario está redactando un mensaje.

## Tecnologías usadas:
### Backend
- Node.js
- Express
- Socket.IO

### Frontend
- Next.js
- Material UI (MUI v5)
- socket.io-client



## Cómo usar el proyecto:
### Requisitos:
- Node.js v18+
- npm (incluido con Node.js)

### Pasos:

1. Clona el repositorio:
   ```bash
   git clone https://github.com/nani-28/realtime_chat_slack.git
   cd realtime_chat_slack
    ```

2. Instala dependencias del backend:
   ```bash
   cd backend
   npm install
   cp .env.example .env  # Opcional: ya tiene valores por defecto
    ```
3. Instala dependencias del frontend:
   ```bash
    cd ../frontend
    npm install
    ```
4. Ejecucutar aplicación
En una terminal, inicia el backend:
    ```bash
    cd backend
    npm run dev
    ```
    En otra terminal, inicia el frontend:
    ```bash
    cd frontend
    npm run dev
    ```
5. Abrir el navegador
    Visita http://localhost:3000 para usar la aplicación.

    El backend corre por defecto en el puerto 5001, y el frontend en el 3000. 


