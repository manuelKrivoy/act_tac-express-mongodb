# Sistema de Gestión de Comida Rápida - Versión Simplificada

Este proyecto implementa una API REST básica para un sistema de gestión de comida rápida utilizando Node.js, Express, MongoDB Atlas y Mongoose como ODM.

## Estructura del Proyecto

```
proyecto/
├── index.js              # Servidor principal con endpoints básicos
├── package.json          # Dependencias del proyecto
├── .env                  # Variables de entorno (MongoDB URI)
├── seedData.js           # Script para poblar la base de datos
├── README.md             # Este archivo
└── modelos/
    ├── Menu.js           # Modelo simplificado para Menú
    ├── Hamburguesa.js    # Modelo simplificado para Hamburguesa
    └── PapasFritas.js    # Modelo simplificado para Papas Fritas
```

## Modelos de Datos Simplificados

### Hamburguesa

- **nombre**: String (requerido)
- **descripcion**: String (requerido)
- **precio**: Number (requerido)
- **disponible**: Boolean (default: true)
- **timestamps**: createdAt, updatedAt automáticos

### PapasFritas

- **nombre**: String (requerido)
- **descripcion**: String (requerido)
- **precio**: Number (requerido)
- **tamaño**: String (enum: 'Pequeña', 'Mediana', 'Grande')
- **disponible**: Boolean (default: true)
- **timestamps**: createdAt, updatedAt automáticos

### Menu

- **nombre**: String (requerido)
- **descripcion**: String (requerido)
- **precio**: Number (requerido)
- **hamburguesa**: ObjectId referencia a Hamburguesa
- **papasFritas**: ObjectId referencia a PapasFritas
- **bebida**: String (default: 'Coca Cola')
- **disponible**: Boolean (default: true)
- **timestamps**: createdAt, updatedAt automáticos

## Instalación y Configuración

### 1. Instalar Dependencias

```bash
npm install
```

### 2. Configurar Variables de Entorno

Verificar que el archivo `.env` contenga la URI de MongoDB Atlas:

```
URI=mongodb+srv://usuario:contraseña@cluster.mongodb.net/basedatos?retryWrites=true&w=majority
```

### 3. Poblar la Base de Datos (Opcional)

Para agregar datos de ejemplo:

```bash
node seedData.js
```

### 4. Iniciar el Servidor

```bash
node index.js
```

El servidor se ejecutará en `http://localhost:5000`

## Endpoints de la API

### 1. Crear un nuevo menú

```http
POST /menu
Content-Type: application/json

{
  "nombre": "Menú Especial",
  "descripcion": "Descripción del menú",
  "precio": 1200,
  "hamburguesaId": "ObjectId_de_hamburguesa",
  "papasFritasId": "ObjectId_de_papas",
  "bebida": "Coca Cola"
}
```

**Respuesta exitosa:**

```json
{
  "success": true,
  "menu": { ... }
}
```

### 2. Obtener hamburguesas con paginación

```http
GET /burgers?offset=0&limit=5
```

**Ejemplo**: `GET /burgers?offset=0&limit=5`

**Respuesta:**

```json
{
  "burgers": [
    {
      "_id": "...",
      "nombre": "Hamburguesa Clásica",
      "descripcion": "Hamburguesa tradicional con carne, lechuga y tomate",
      "precio": 890,
      "disponible": true,
      "createdAt": "...",
      "updatedAt": "..."
    }
  ]
}
```

## Uso Básico

### Ejemplo: Crear un menú completo

1. **Obtener IDs de hamburguesa y papas**:

```bash
curl http://localhost:5000/burgers?offset=0&limit=10
```

2. **Crear el menú con los IDs obtenidos**:

```bash
curl -X POST http://localhost:5000/menu \
  -H "Content-Type: application/json" \
  -d '{
    "nombre": "Mi Menú Especial",
    "descripcion": "Menú con hamburguesa clásica y papas medianas",
    "precio": 1350,
    "hamburguesaId": "ID_HAMBURGUESA_AQUI",
    "papasFritasId": "ID_PAPAS_AQUI",
    "bebida": "Coca Cola"
  }'
```

## Datos de Ejemplo

El archivo `seedData.js` incluye:

- **3 hamburguesas**: Clásica, Pollo, Vegetariana
- **3 papas fritas**: Pequeñas, Medianas, Grandes
- **3 menús**: Combinaciones de los items anteriores

## Tecnologías Utilizadas

- **Node.js**: Runtime de JavaScript
- **Express.js**: Framework web minimalista
- **MongoDB Atlas**: Base de datos en la nube
- **Mongoose**: ODM para MongoDB
- **dotenv**: Manejo de variables de entorno

## Notas

- Conexión básica con MongoDB Atlas
- Uso de Mongoose como ODM
- Creación de modelos con referencias
- Implementación de endpoints REST básicos
- Validaciones automáticas de Mongoose
