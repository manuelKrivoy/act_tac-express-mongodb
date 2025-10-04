const express = require("express");
const app = express();
const http = require("http").createServer(app);
const PORT = 5000;

// Importar Mongoose y los modelos
const mongoose = require("mongoose");
const Menu = require("./modelos/Menu");
const Hamburguesa = require("./modelos/Hamburguesa");
const PapasFritas = require("./modelos/PapasFritas");

require("dotenv").config();

// Configurar la conexión a MongoDB con Mongoose
const uri = process.env.URI || process.env.MONGO_URI;

mongoose
  .connect(uri, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => {
    console.log("Conectado exitosamente a MongoDB Atlas con Mongoose");
  })
  .catch((error) => {
    console.error("Error al conectar con MongoDB:", error);
    process.exit(1);
  });

app.use(express.json());

// Endpoint POST para crear un nuevo menú
app.post("/menu", async (req, res) => {
  try {
    const { nombre, descripcion, precio, hamburguesaId, papasFritasId, bebida } = req.body;

    // Validar que existen la hamburguesa y papas fritas referenciadas
    const hamburguesa = await Hamburguesa.findById(hamburguesaId);
    const papasFritas = await PapasFritas.findById(papasFritasId);

    if (!hamburguesa || !papasFritas) {
      return res.status(404).json({
        error: "Hamburguesa o papas fritas no encontradas",
      });
    }

    // Crear el nuevo menú
    const nuevoMenu = new Menu({
      nombre,
      descripcion,
      precio,
      hamburguesa: hamburguesaId,
      papasFritas: papasFritasId,
      bebida,
    });

    const menuGuardado = await nuevoMenu.save();

    res.status(201).json({
      success: true,
      menu: menuGuardado,
    });
  } catch (error) {
    console.error("Error al crear menú:", error);
    res.status(500).json({
      error: "No se pudo crear el menú",
    });
  }
});

// Endpoint GET para obtener hamburguesas (con paginación opcional usando query parameters)
app.get("/burgers", async (req, res) => {
  try {
    // Obtener parámetros de query (opcionales)
    const { offset = 0, limit } = req.query;

    // Convertir a números
    const offsetNum = parseInt(offset) || 0;

    let query = Hamburguesa.find({ disponible: true }).skip(offsetNum);

    // Si no se especifica limit, no aplicar límite (devolver todas)
    if (limit) {
      const limitNum = parseInt(limit) || 5;
      query = query.limit(limitNum);
    }

    const result = await query;

    res.json({ burgers: result });
  } catch (error) {
    console.error("Error al obtener hamburguesas:", error);
    res.status(500).json({
      error: "No se pudieron obtener las hamburguesas",
      burgers: [],
    });
  }
});

http.listen(PORT, () => {
  console.log(`Servidor corriendo en puerto ${PORT}`);
});
