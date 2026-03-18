# Panel de Administración de Productos

Este proyecto es la solución a la prueba técnica para el desarrollo de un panel de gestión de catálogo de producto.

## Stack Tecnológico 🛠️

- **Backend:** Laravel 11 (PHP 8.2)
- **Frontend:** React.js
- **Estilos:** Tailwind CSS
- **Base de Datos:** SQLite
- **Alertas y UI:** SweetAlert2

## Requisitos Previos 📋

Tener instalados los siguientes programas en tu entorno local:
- PHP >= 8.2
- Composer
- Node.js (v18 o superior) y npm
- Git

## Guía de Instalación 🚀

Sigue estos pasos cuidadosamente para levantar el proyecto en tu máquina local.

**1. Clonar el repositorio y entrar al directorio:**
```bash
git clone https://github.com/emmanuelmenpe/panel-productos.git
cd panel-productos
```

**2. Instalar dependencias para backend y frontend**
```bash
composer install
npm install
```

**3. Generar archivo de configuración y clave**
```bash
cp .env.example .env
php artisan key:generate
```

**4. Generar base de datos**
```bash
php artisan migrate --seed
```

**5. Ejecutar proyecto**
_Ejecutar cada comando en una consola diferente_
```bash
php artisan serve
npm run dev
```

**6. Abrir navegador**
[Localhost](http://localhost:8000/products)

**7. Ejecutar prueba**
_Ejecutar comando en una consola diferente_
```bash
php artisan test
```

## Vistas del Proyecto 📸

Aquí tienes una vista previa de la interfaz de usuario:

### Listado de Productos (con búsqueda y paginación)
![Listado de Productos](screenshots/listado.png)

### Formulario de Creación / Edición
![Formulario de Producto](screenshots/formulario.png)

### Confirmación de Eliminación
![Alerta de Eliminación](screenshots/alerta.png)