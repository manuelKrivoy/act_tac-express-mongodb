// Script para poblar la base de datos con datos de ejemplo
// Ejecutar con: node seedData.js

const mongoose = require("mongoose");
require("dotenv").config();

// Importar modelos
const Menu = require("./modelos/Menu");
const Hamburguesa = require("./modelos/Hamburguesa");
const PapasFritas = require("./modelos/PapasFritas");

const hamburguesasData = [
  {
    nombre: "Hamburguesa Clásica",
    descripcion: "Hamburguesa tradicional con carne, lechuga y tomate",
    precio: 890,
  },
  {
    nombre: "Hamburguesa de Pollo",
    descripcion: "Hamburguesa de pollo crujiente con mayonesa",
    precio: 850,
  },
  {
    nombre: "Hamburguesa Vegetariana",
    descripcion: "Hamburguesa vegetariana con medallón de quinoa",
    precio: 790,
  },
];

const papasFritasData = [
  {
    nombre: "Papas Medianas",
    descripcion: "Papas fritas tradicionales tamaño mediano",
    precio: 450,
    tamaño: "Mediana",
  },
  {
    nombre: "Papas Grandes",
    descripcion: "Papas fritas tamaño grande",
    precio: 590,
    tamaño: "Grande",
  },
  {
    nombre: "Papas Pequeñas",
    descripcion: "Papas fritas tamaño pequeño",
    precio: 320,
    tamaño: "Pequeña",
  },
];

async function seedDatabase() {
  try {
    // Conectar a la base de datos
    const uri = process.env.URI || process.env.MONGO_URI;
    await mongoose.connect(uri);
    console.log("Conectado a MongoDB Atlas");

    // Limpiar colecciones existentes
    await Hamburguesa.deleteMany({});
    await PapasFritas.deleteMany({});
    await Menu.deleteMany({});
    console.log("Colecciones limpiadas");

    // Insertar hamburguesas
    const hamburguesasGuardadas = await Hamburguesa.insertMany(hamburguesasData);
    console.log(`${hamburguesasGuardadas.length} hamburguesas insertadas`);

    // Insertar papas fritas
    const papasFritasGuardadas = await PapasFritas.insertMany(papasFritasData);
    console.log(`${papasFritasGuardadas.length} papas fritas insertadas`);

    // Crear menús de ejemplo usando los IDs de los items creados
    const menusData = [
      {
        nombre: "Menú Clásico",
        descripcion: "Hamburguesa clásica con papas medianas y bebida",
        precio: 1290,
        hamburguesa: hamburguesasGuardadas[0]._id,
        papasFritas: papasFritasGuardadas[0]._id,
        bebida: "Coca Cola",
      },
      {
        nombre: "Menú Pollo",
        descripcion: "Hamburguesa de pollo con papas grandes y bebida",
        precio: 1390,
        hamburguesa: hamburguesasGuardadas[1]._id,
        papasFritas: papasFritasGuardadas[1]._id,
        bebida: "Pepsi",
      },
      {
        nombre: "Menú Vegetariano",
        descripcion: "Hamburguesa vegetariana con papas pequeñas y bebida",
        precio: 1050,
        hamburguesa: hamburguesasGuardadas[2]._id,
        papasFritas: papasFritasGuardadas[2]._id,
        bebida: "Agua",
      },
    ];

    const menusGuardados = await Menu.insertMany(menusData);
    console.log(`${menusGuardados.length} menús insertados`);

    console.log("Base de datos poblada exitosamente!");
  } catch (error) {
    console.error("Error al poblar la base de datos:", error);
  } finally {
    await mongoose.connection.close();
    console.log("Conexión cerrada");
  }
}

// Ejecutar el script solo si se llama directamente
if (require.main === module) {
  seedDatabase();
}

module.exports = seedDatabase;
