
<div align="center">
  
![favicon](https://github.com/user-attachments/assets/ba86af86-a98e-4842-9cc4-5871c5ef234b)

</div>

# edukatic - Sistema de Gestión de Aprendizaje (LMS) 🎓


`edukatic` es un proyecto LMS (Sistema de Gestión de Aprendizaje) de pila completa que ofrece a educadores y estudiantes una experiencia de e-learning fluida. Construido con tecnologías web modernas, incluye autenticación de usuarios, gestión de cursos, streaming de video y seguimiento de progreso.

## 🚀 Tech Stack

### Frontend:
- **React** (con Vite) ⚡
- **React Router DOM** para la navegación
- **React Toastify** para notificaciones
- **Framer Motion** para animaciones
- **Quill** para edición de texto enriquecido
- **Axios** para peticiones a la API
- **RC Progress** para seguimiento de progreso
- **React YouTube** para incrustar videos
- **Clerk Authentication** para gestión de usuarios

### Backend:
- **Node.js** y **Express.js** 🚀
- **MongoDB** y **Mongoose** para la base de datos
- **Cloudinary** para almacenamiento de medios
- **Multer** para subida de archivos
- **Stripe** para procesamiento de pagos
- **Cors** para peticiones cross-origin
- **Dotenv** para variables de entorno
- **Nodemon** para desarrollo

---

## 📂 Project Structure

### **Frontend (`client/`)**
```
📦 client
 ├── 📂 src
 │   ├── 📂 assets
 │   ├── 📂 components
 │   │   ├── 📂 educator
 │   │   │   ├── Footer.jsx
 │   │   │   ├── Navbar.jsx
 │   │   │   ├── Sidebar.jsx
 │   │   ├── 📂 student
 │   │   │   ├── Logger.jsx
 │   ├── 📂 context
 │   │   ├── AppContext.jsx
 │   ├── 📂 pages
 │   │   ├── 📂 educator
 │   │   │   ├── AddCourse.jsx
 │   │   │   ├── Dashboard.jsx
 │   │   │   ├── Educator.jsx
 │   │   │   ├── MyCourses.jsx
 │   │   │   ├── StudentsEnrolled.jsx
 │   │   ├── 📂 student
 │   │   │   ├── CourseDetails.jsx
 │   │   │   ├── CoursesList.jsx
 │   │   │   ├── Home.jsx
 │   │   │   ├── MyEnrollMents.jsx
 │   │   │   ├── Player.jsx
 │   │   ├── App.jsx
 │   │   ├── index.css
 │   │   ├── main.jsx
 ├── 📜 .env
 ├── 📜 .gitignore
 ├── 📜 package.json
 ├── 📜 tailwind.config.js
 ├── 📜 vite.config.js

```

### **Backend (`server/`)**
```
📦 server
 ├── 📂 configs
 │   ├── cloudinary.js
 │   ├── mongodb.js
 │   ├── multer.js
 ├── 📂 controllers
 │   ├── courseController.js
 │   ├── educatorController.js
 │   ├── userController.js
 │   ├── webhooks.js
 ├── 📂 middlewares
 │   ├── authMiddleware.js
 ├── 📂 models
 │   ├── Course.js
 │   ├── CourseProgress.js
 │   ├── Purchase.js
 │   ├── User.js
 ├── 📂 routes
 │   ├── courseRoute.js
 │   ├── educatorRoutes.js
 │   ├── userRoutes.js
 ├── 📜 .env
 ├── 📜 .gitignore
 ├── 📜 package.json
 ├── 📜 server.js
 ├── 📜 vercel.json
```

---

## 🌟 Funcionalidades

✅ **Autenticación de usuarios** (Registro, Inicio de sesión, integración con Clerk)  
✅ **Gestión de cursos** (Agregar, Editar, Eliminar, Inscripciones)  
✅ **Reproducción de video** (Reproductor YouTube incrustado)  
✅ **Seguimiento de progreso** (Finalización de cursos)  
✅ **Panel de educador** (Monitoreo de estudiantes)  
✅ **Pagos seguros** (Integración con Stripe)  
✅ **Diseño responsive** (Interfaz móvil amigable)  

---

## 📸 Screenshots

| Page | Screenshot |
|------|-----------|
| **Home Page** | ![Home](https://github.com/user-attachments/assets/03cf6bd7-8c30-4817-ad49-4a8fe8000541) |
| **Course Page** | ![Course](https://github.com/user-attachments/assets/e42c2660-8271-42ae-b7e3-c5278b6a9cf1) |
| **My Enrollments** | ![Enrollments](https://github.com/user-attachments/assets/a88cf7c1-cab1-4106-a64d-d7cfd5d9d4b7) |
| **Player Page** | ![Player](https://github.com/user-attachments/assets/cdc8fb2a-6f44-416f-b4bd-2f35b7acfbbd) |
| **Educator Dashboard** | ![Dashboard](https://github.com/user-attachments/assets/6c3bec05-805e-4652-ac51-113fd870b267) |
| **Add Course** | ![Add Course](https://github.com/user-attachments/assets/ee846dba-7b14-4006-ae95-8ff76402ed8d) |
| **My Courses** | ![My Courses](https://github.com/user-attachments/assets/e9f1b602-fc46-4dd7-8833-f1d8b15f43a1) |
| **Enrolled Students** | ![Enrolled Students](https://github.com/user-attachments/assets/6d118429-4aa0-487e-ad6c-1f37af3f9968) |

![image](https://github.com/user-attachments/assets/6eb66c29-6a73-4f98-9c15-7625a903a109)







## ⚡ Instalación y configuración

### 1️⃣ Clona el repositorio
```powershell
git clone https://github.com/Gyanthakur/Edemy-LMS.git
cd edemy-lms
```

### 2️⃣ Instala dependencias

#### Frontend:
```powershell
cd client
npm install
npm run dev
```

#### Backend:
```powershell
cd server
npm install
npm start
```

### 3️⃣ Configura las variables de entorno
Crea un archivo `.env` en los directorios `client/` y `server/` y añade las credenciales necesarias (MongoDB, Cloudinary, Clerk, Stripe, etc.).

---

## 🔥 Deployment

This project is set up for deployment on **Vercel**.

### Deploy Backend
```bash
cd server
vercel --prod
```

### Deploy Frontend
```bash
cd client
vercel --prod
```

---

## 🔐 Licencia
Este proyecto está licenciado bajo la [MIT License](LICENSE).

---

## 🎯 Contribuidores

👤 **Gyan Pratap Singh** – *Desarrollador & Mantenedor*  
📧 Contacto: [gps.96169@gmail.com](mailto:gps.96169@gmail.com)  
🔗 GitHub: [@gyanthakur](https://github.com/Gyanthakur)  


## 🌐 Contáctanos

Contáctanos:  📲<a href="https://wa.me/918957818597?text=Hey%20%F0%9F%91%8B%2C%20how%20can%20I%20help%20you%3F">
    <img src="https://img.shields.io/badge/WhatsApp-Click%20Me-25D366?style=for-the-badge&logo=whatsapp" alt="WhatsApp" />
  </a>

- **Nombre**: Gyan Pratap Singh
- **Email**: [gps.96169@gmail.com](mailto:gps.96169@gmail.com)
- **GitHub**: [Gyanthakur](https://github.com/Gyanthakur)
- **Portfolio**: [Gyan's Portfolio](https://gyan-pratap-singh.vercel.app/)

---



## Gracias

Gracias por revisar el proyecto **edukatic**. ¡Feliz programación! 😊

---
## ⭐ Apoyo

Si te gusta este proyecto, deja una ⭐ en GitHub.

---
Hecho con ❤️ por Gyan Pratap Singh

### ⭐ ¡Muestra algo de amor!

Si te gusta este proyecto, no olvides dejar una **⭐ Star** en GitHub. 🚀
