import React from "react";

export default function Pedido({ pedido }) {
    const { _id, cliente, pedido: articulos, total } = pedido;

    return (
        <li className="cliente">
            <div className="info-cliente">
                <p className="nombre">
                    Cliente: {cliente?.nombre ? `${cliente.nombre} ${cliente.apellido || ""}` : cliente}
                </p>

                <p className="empresa">Artículos del pedido:</p>

                <ul>
                    {articulos.map(item => (
                        <li key={item._id}>
                            <p>{item.producto?.nombre || item.producto}</p>
                            <p>Precio: ${item.producto?.precio}</p>
                            <p>Cantidad: {item.cantidad}</p>

                            {/* Muestra la imagen igual que en tu componente Producto */}
                            {item.producto?.imagen && (
                                <img
                                    src={item.producto.imagen.startsWith("http")
                                        ? item.producto.imagen
                                        : `http://localhost:5000/${item.producto.imagen}`}
                                    alt={item.producto.nombre}
                                    style={{ width: "120px", borderRadius: "8px", marginTop: "5px" }}
                                />
                            )}
                        </li>
                    ))}
                </ul>

                <p className="total">Total: ${total}</p>
            </div>
        </li>
    );
}
