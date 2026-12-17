import React, { useEffect, useState , useContext} from "react";
import Cliente from "./Cliente";
import { Link, useNavigate } from "react-router-dom";
import { CRMContext } from "../../context/crmContext";

const Clientes = () => {
    const [clientes, guardarClientes] = useState([])
    const [auth, guardarAuth] = useContext(CRMContext)
    const navigate = useNavigate()
    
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
        if (auth.token != '') {
            consultarApi()
        } else {
            navigate('/login')
        }
    }, [])

    if(!auth.auth){
        navigate('/login')
    }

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