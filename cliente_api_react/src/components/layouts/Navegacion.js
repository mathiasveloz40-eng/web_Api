import React from "react";
import { Link } from "react-router-dom";

const Navegacion = () => {

    return (
        <aside className="sidebar col-3">
            <h2>Administracion</h2>
            <nav className="navegacion">
                <Link className="clientes" to={'/clientes'}>Clientes</Link>
                <Link className="productos" to={'/productos'}>Productos</Link>
                <Link className="pedidos" to={'/pedidos'}>Pedidos</Link>
            </nav>
        </aside>

    )
}

export default Navegacion