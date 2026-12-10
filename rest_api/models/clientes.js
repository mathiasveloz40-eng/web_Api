const mongoose = require("mongoose")
const Schema = mongoose.Schema
const clienteSchema = new Schema({
    nombre: {
        type: String,
        trim: true //si hay caracteres vacies, los elimina

    },
    apellido: {
        type: String,
        trim: true
    },
    correo: {
        type: String,
        trim: true,
        unique: true,
        lowercase: true

    },
    telefono: {
        type: String,
        trim: true,
        unique: true,
        sparce: true
    },
    empresa: {
        type: String,
        trim: true
    },
    imagen: {
        type: String,
        trim: true
    }
})

module.exports = mongoose.model("Clientes", clienteSchema)