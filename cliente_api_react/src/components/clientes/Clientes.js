import React, { useEffect, useState } from "react";
import Cliente from "./Cliente";
import { Link } from "react-router-dom";
const Clientes = () => {
    const [clientes, guardarClientes] = useState([])
    const consultarApi = async () => {
        try {
            const response = await fetch('http://localhost:5000/clientes')
            const data = await response.json()
            console.log(data);
            guardarClientes(data)
        } catch (error) {
            console.log(error);

        }
    }

    useEffect(() => {
        consultarApi()
    }, [])
    return (
        <>
            <h1>Clientes</h1>
            <Link to={'/clientes/nuevo'} className="btn btn-verde nvo-cliente">
            <i className="fas fa-plus-circle"></i>
            Nuevo cliente</Link>
            <ul>
                {clientes.map(cliente => (
                    <Cliente cliente={cliente} />
                ))}
            </ul>
        </>
    )
}

export default Clientes