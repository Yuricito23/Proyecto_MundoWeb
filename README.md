# 🌈 MundoWeb - Sistema de Gestión de Centro de Estimulación

Sistema monolítico full-stack para la gestión administrativa y académica del "Centro de Estimulación Temprana Mundo de Colores". Permite administrar niños, apoderados, matrículas, asistencia, pagos, comunicados y cuenta con un asistente virtual con Inteligencia Artificial (Google Gemini) para los apoderados.

## 🛠️ Tecnologías Utilizadas
*   **Frontend:** React 18, Vite, React Router, CSS3.
*   **Backend:** Node.js, Express, JWT (Autenticación), Bcrypt.
*   **Base de Datos:** PostgreSQL.
*   **Inteligencia Artificial:** Google Gemini (SDK `@google/genai`).
*   **Herramientas:** Nodemon, Concurrently.

## 📋 Requisitos Previos
Asegúrate de tener instalado en tu computadora:
1.  [Node.js](https://nodejs.org/) (v18 o superior).
2.  [PostgreSQL](https://www.postgresql.org/) (v14 o superior).
3.  [Git](https://git-scm.com/).

## 🚀 Guía de Instalación Paso a Paso

### 1. Clonar el repositorio
   ```bash
   git clone https://github.com/tu-usuario/Proyecto_MundoWeb.git
   cd Proyecto_MundoWeb

   ## Base de datos de prueba
   1. Crear la base de datos:
      createdb -U postgres mundoweb_db

   2. Cargar estructura y datos:
      psql -U postgres -d mundoweb_db -f db/mundoweb_db.sql


   3. Configurar las Variables de Entorno (Backend)
      cd server
      New-Item .env  ## Crear un archivo llamado .env (puedes basarte en el archivo .env.example).
      ##  Modifica los datos de tu conexión local y tu clave de Gemini

   3.1 Configuración del Asistente Virtual (Google Gemini)
      ## El asistente virtual (Chat flotante) utiliza la API de Google Gemini para responder preguntas en lenguaje natural sobre la asistencia y pagos de los hijos.
      # ¿Cómo obtener una API Key gratuita?
         # Ve a Google AI Studio.
         # Inicia sesión con tu cuenta de Google.
         # Haz clic en "Create API Key".
         # Copia la clave generada y pégala en tu archivo server/.env en la variable GEMINI_API_KEY.

   4. Instalar Dependencias
      # En la carpeta raíz (Proyecto_MundoWeb)
      npm install

      # En la carpeta backend (server)
      cd server
      npm install
      ## (Asegúrate de que se instalen @google/genai, bcryptjs, jsonwebtoken, pg, cors, dotenv, express).

      # En la carpeta frontend (client)
      cd client
      npm install

   5. Crear el primer usuario Administrador
      # En la carpeta backend (server) ejecutar
      node crearUsuario.js ## Crea el usuario admin

   6. Ejecutar el Proyecto
      # En la carpeta raíz (Proyecto_MundoWeb)
      npm run dev
      ## El frontend correrá en: http://localhost:5173
      ## El backend correrá en: http://localhost:5000
   ```

## 📂 Estructura del Proyecto
```text
Proyecto_MundoWeb/
├── client/                 # Frontend (React + Vite)
│   ├── src/
│   │   ├── components/     # Componentes reutilizables (ChatWidget, ProtectedRoute)
│   │   ├── layouts/        # Layout del Administrador (AdminLayout)
│   │   ├── pages/          # Vistas (Dashboard, Niños, Asistencia, etc.)
│   │   └── ...
│   └── package.json
├── server/                 # Backend (Node.js + Express)
│   ├── .env                # Variables de entorno (NO SUBIR A GIT)
│   ├── index.js            # Archivo principal del servidor y endpoints
│   ├── crearUsuario.js     # Script para crear el primer admin
│   └── package.json
├── package.json            # Dependencias raíz (concurrently)
└── README.md               # Este archivo