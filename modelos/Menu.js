const mongoose = require("mongoose");

const menuSchema = new mongoose.Schema(
  {
    nombre: {
      type: String,
      required: true,
      trim: true,
    },
    descripcion: {
      type: String,
      required: true,
      trim: true,
    },
    precio: {
      type: Number,
      required: true,
      min: 0,
    },
    hamburguesa: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Hamburguesa",
      required: true,
    },
    papasFritas: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "PapasFritas",
      required: true,
    },
    bebida: {
      type: String,
      required: true,
      default: "Coca Cola",
    },
    disponible: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  }
);

// Middleware para popular automáticamente las referencias
menuSchema.pre(/^find/, function (next) {
  this.populate("hamburguesa").populate("papasFritas");
  next();
});

module.exports = mongoose.model("Menu", menuSchema);
