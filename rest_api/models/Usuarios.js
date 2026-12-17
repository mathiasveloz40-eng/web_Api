const moongose = require('mongoose')
const Schema = moongose.Schema
const usuarioSchema = new Schema({
    nombre: {
        type: String,
        trim: true
    },
    password: {
        type: String,
        trim: true,
        required: true
    },
    email: {
        type: String,
        trim: true,
        unique: true,
        lowercase: true,
        required: true
    }
})

module.exports = moongose.model("Usuarios" , usuarioSchema)