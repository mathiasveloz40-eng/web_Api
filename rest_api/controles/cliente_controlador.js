const Clientes = require('../models/clientes')
const shortid = require('shortid');
const productos = require("../models/productos");
const multer = require('multer')

const configurationMulter = {
    storage: fileStorage = multer.diskStorage({
        destination: function (req, file, cb) {
            cb(null, __dirname + '../../uploads/')
        },
        filename: function (req, file, cb) {
            const extension = file.mimetype.split('/')[1]
            cb(null, `${shortid.generate()}.${extension}`)
        }
    }),
    fileFilter(req, file, cb) {
        if (file.mimetype == "image/jpeg" || file.mimetype == "image/png") {
            cb(null, true)
        } else {
            cb(new Error('Formato no válido'))
        }
    }
}

const upload = multer(configurationMulter).single('imagen')

//sube un archivo
exports.subirArchivo = (req, res, next) => {
    upload(req, res, function (error) {
        if (error) {
            res.json({ mensaje: error })
        }
        return next()
    })
}

exports.mostrar_clientes = async (req, res, next) => {
    try {
        const clientes1 = await Clientes.find({})
        res.json(clientes1)

    } catch (error) {
        console.log("Error" + error)
        next()
    }
}

exports.cliente_nuevo = async (req, res, next) => {
    const cliente_nuevo = new Clientes(req.body)

    try {
        if (req.file.filename) {
            cliente_nuevo.imagen = req.file.filename
        }
        await cliente_nuevo.save()
        res.json("Se ha registrado correctamente")
    } catch (error) {
        console.log("Error" + error)
        next()
    }

}

exports.actualizar_cliente = async (req, res, next) => {
    try {
        const cliente_anterior = await Clientes.findById(req.params.idCliente)
        let nuevo_cliente = req.body
        if (req.file) {
            nuevo_cliente.imagen = req.file.filename
        } else {
            nuevo_cliente.imagen = cliente_anterior.imagen
        }
        let cliente = await Clientes.findOneAndUpdate({ _id: req.params.idCliente },
            req.body, { new: true }
        )
        res.json(cliente)
    } catch (err) {
        res.send(err)
        next(err)
    }
}

exports.cliente_especifico = async (req, res, next) => {
    try {
        const cliente = await Clientes.findById(req.params.idCliente)
        if (!cliente) {
            
            res.json({
                mensaje: 'Este cliente no existe'
            })
        }

        res.json(cliente)

    } catch (error) {

    }
}

exports.eliminar_cliente = async (req , res ,next) => {
    try {
        await Clientes.findOneAndDelete({
            _id: req.params.idCliente
        })
        res.json({
            mensaje: 'cliente a sido eliminado'
        })
    } catch (error) {
        console.log(error);
        
    }
}