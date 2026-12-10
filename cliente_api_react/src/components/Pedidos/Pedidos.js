import React, { useEffect, useState } from "react";
import Pedido from "./Pedido";
export default function Pedidos() {
    const [pedidos, guardarPedidos] = useState([])
    const consultarApi = async () => {
        try {
            const response = await fetch('http://localhost:5000/pedidos')
            const data = await response.json()
            console.log(data)
            guardarPedidos(data)
        } catch (error) {
            console.log(error);

        }
    }
    useEffect(() => {
        consultarApi()
    }, [])
    return (
        <>

            <h1>Pedidos</h1>
            <ul>
                {pedidos.map(pedido => (<Pedido pedido={pedido} />))}
            </ul>
        </>
    )
}
