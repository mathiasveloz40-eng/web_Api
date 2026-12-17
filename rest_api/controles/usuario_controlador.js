const Usuarios = require('../models/Usuarios')
const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken')

exports.registrar_usuario = async (req, res) => {
    try {
        const usuario = new Usuarios(req.body)
        usuario.password = await bcrypt.hash(req.body.password, 12)
        await usuario.save()
        return res.status(201).json({
            mensaje: 'usuario fue creado exitosamente'
        })
    } catch (error) {
        console.log(error);
        if (error.code === 11000) {
            return res.status(409).json({
                mensaje: 'Ya existe un usuario con ese correo'
            })
        }
        return res.status(400).json({
            mensaje: error.message || 'error usuario no creado'
        })
    }
}

exports.autentificarUsuario = async (req, res, next) => {
    try {
        const { email, password } = req.body
        const usuario = await Usuarios.findOne({ email })
        if (!usuario) {
            return res.status(401).json({ mensaje: 'El usuario no existe' })
        }

        if (!bcrypt.compareSync(password, usuario.password)) {
            return res.status(401).json({ mensaje: 'No coincide la contraseña' })
        }

        const token = jwt.sign({
            email: usuario.email,
            nombre: usuario.nombre,
            id: usuario._id
        }, "psg", { expiresIn: "1h" })

        return res.json({ token, nombre: usuario.nombre })
    } catch (error) {
        console.log(error)
        return res.status(500).json({ mensaje: 'Error al autenticar el usuario' })
    }
}