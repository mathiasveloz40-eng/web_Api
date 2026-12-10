import React, { useEffect, useState } from "react";
import Producto from "./Producto";
import { Link } from "react-router-dom";

export default function Productos() {
    const [productos, guardarProductos] = useState([])
    const consultarApi = async () => {
        try {
            const response = await fetch('http://localhost:5000/productos')
            const data = await response.json()
            console.log(data)
            guardarProductos(data)
        } catch (error) {
            console.log(error);

        }
    }
    useEffect(() => {
        consultarApi()
    }, [])
    return (
        <>

            <h1>Productos</h1>
            <Link to={'/productos/nuevo'} className="btn btn-verde nvo-cliente">
            <i className="fas fa-plus-circle"></i>
            Nuevo Producto</Link>
            <ul>
                {productos.map(producto => (<Producto producto={producto} />))}
            </ul>
        </>
    )
}
