const Pedidos = require("../models/pedidos");

exports.mostrar_pedidos = async (req, res, next) => {
    try {
        const pedidos1 = await Pedidos.find({})
            .populate('cliente')
            .populate({
                path: 'pedido.producto',
                model: 'Productos'
            });

        res.json(pedidos1);
    } catch (error) {
        console.log(`Error ${error}`);
        next();
    }
};


