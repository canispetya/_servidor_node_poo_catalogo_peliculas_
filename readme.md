# Netflix Style Catalog - Node.js App

Este proyecto es una aplicación web académica para la gestión de un catálogo de películas y series, inspirada en la estética de **Netflix**. El servidor está construido con **Node.js** y utiliza un sistema de persistencia en archivos de texto locales.

## 🚀 Características Principales

- **🎨 Diseño Premium:** Interfaz oscura, moderna y responsiva con el estilo característico de Netflix (Rojo/Negro/Gris).
- **📋 Catálogo Expandido:** Incluye una base de datos inicial con más de 15 películas y 14 series populares.
- **✨ Interactividad Dinámica:**
  - Visualización en cuadrícula (Grid) con efectos de hover.
  - Gestión completa (Agregar/Eliminar) sin recargar la página.
  - Reordenamiento en tiempo real por Nombre, Año, Director o Temporadas.
- **📡 API RESTful:** Implementación limpia de métodos GET, POST y DELETE mediante Express.
- **📁 Persistencia Local:** Uso eficiente de archivos `.txt` para el almacenamiento de datos.

## 🛠️ Tecnologías Utilizadas

- **Backend:** Node.js, Express.
- **Frontend:** HTML5, CSS3 (Modern Grid & Flexbox), JavaScript (Fetch API).
- **Fuentes:** Google Fonts (Roboto).

## 📂 Estructura de Datos

Los datos se almacenan en archivos con formato CSV simplificado:
- **Películas (`peliculas.txt`):** `Nombre, Director, Año`
- **Series (`series.txt`):** `Nombre, Año, Temporadas`

## ⚙️ Instalación y Uso

1. **Instalar dependencias:**
   ```bash
   npm install
   ```

2. **Iniciar el servidor:**
   ```bash
   node server.js
   ```

3. **Acceder a la aplicación:**
   Abre [http://localhost:3000](http://localhost:3000) en tu navegador preferido.

---
*Nota: Este proyecto fue desarrollado con fines académicos para demostrar el manejo de rutas, API REST y persistencia simple en Node.js.*