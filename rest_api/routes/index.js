const Clientes =require('../models/clientes');
const Productos = require('../models/productos');
const Pedidos = require('../models/pedidos')
const express = require('express');
const router = express.Router();
const cliente_controlador = require('../controles/cliente_controlador')
const cliente_nuevo = require ('../controles/cliente_controlador')
const actualizar_cliente = require('../controles/cliente_controlador')
const pedidos_controlador = require('../controles/pedidos_controlador')
const producto_controlador = require('../controles/producto_controlador')
const usuario_controlador = require('../controles/usuario_controlador')
module.exports=function(){
    router.get("/clientes", cliente_controlador.mostrar_clientes);


    router.get("/productos", async(request, response) =>{
        try{
            const productos = await Productos.find()
            response.json(productos)
        }catch(error){
            throw new Error(error.message)
        }
    });

    router.get("/pedidos" , pedidos_controlador.mostrar_pedidos);
    
    router.get("/clientes/:idCliente", cliente_controlador.cliente_especifico)
    
    router.put("/clientes/:idCliente" , cliente_controlador.subirArchivo , cliente_controlador.actualizar_cliente)

    router.post("/clientes", cliente_controlador.subirArchivo,cliente_nuevo.cliente_nuevo);

    router.delete("/clientes/:idCliente", cliente_controlador.eliminar_cliente)

    router.get("/productos", producto_controlador.mostrar_productos)

    router.post("/productos", producto_controlador.subirArchivo , producto_controlador.nuevo_producto)

    router.put("/productos/:idProducto" , producto_controlador.subirArchivo, producto_controlador.actualizar_producto)

    // creacion de usuarios
    router.post('/crear-usuario', usuario_controlador.registrar_usuario)

    router.post('/autentificar-usuario', usuario_controlador.autentificarUsuario)

    return router;
};

