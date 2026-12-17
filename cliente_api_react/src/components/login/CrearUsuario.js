
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const CrearUsuario = () => {
    const navigate = useNavigate();
    const [usuario, guardarUsuario] = useState({
        nombre: '',
        password: '',
        email: '',
    })

    const agregarUsuario = async (e) => {
        e.preventDefault()
        try {
            const res = await fetch('http://localhost:5000/crear-usuario', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(usuario)
            })
            const data = await res.json()
            if (res.ok) {
                alert(data.mensaje)
                navigate('/login')
            } else {
                alert(data.mensaje || 'No se pudo crear el usuario')
            }
        } catch (error) {
            console.log(error);
            alert('No se pudo conectar con el servidor')
        }
    }

    const leerDatos = (e) => {
        guardarUsuario({
            ...usuario,
            [e.target.name]: e.target.value
        })
    }


    return (
        <div>
            <h2>Nuevo Usuario</h2>
            <form onSubmit={agregarUsuario}>
                <legend>Llena todos los campos</legend>

                <div className="campo">
                    <label>Nombre:</label>
                    <input type="text" placeholder="nombre" name="nombre" onChange={leerDatos} required />
                </div>

                <div className="campo">
                    <label>Password:</label>
                    <input type="password" name="password" placeholder="Password" onChange={leerDatos} required />
                </div>

                <div className="campo">
                    <label>Correo:</label>
                    <input type="email" name="email" placeholder="Correo" onChange={leerDatos} required />
                </div>

                <div className="enviar">
                    <input type="submit" className="btn btn-azul" value="crear Usuario" />
                </div>
            </form>
        </div>
    )
}

export default CrearUsuario