
import React, { useState } from "react";

const NuevoCliente = () => {
    const [cliente, guardarCliente] = useState({
        nombre: '',
        apellido: '',
        correo: '',
        telefono: '',
        empresa: '',
        imagen: ''
    })

    const [archivo, guardarArchivo] = useState('')

    const agregarClientes = async (e) => {
        e.preventDefault()
        const formData = new FormData()
        formData.append('nombre', cliente.nombre)
        formData.append('apellido', cliente.apellido)
        formData.append('correo', cliente.correo)
        formData.append('telefono', cliente.telefono)
        formData.append('empresa', cliente.empresa)
        formData.append('imagen', archivo)
        try {
            const res = await fetch('http://localhost:5000/clientes', {
                method: 'POST',
                body: formData
            })
            const data = await res.json()
            alert('se agrego un cliente')
        } catch (error) {
            console.log(error);
        }
    }

    const leerDatos = (e) => {
        guardarCliente({
            ...cliente,
            [e.target.name]: e.target.value
        })
    }

    const leerArchivos = (e) => {
        guardarArchivo(e.target.files[0])
    }

    return (
        <div>
            <h2>Nuevo Cliente</h2>
            <form onSubmit={agregarClientes}>
                <legend>Llena todos los campos</legend>

                <div class="campo">
                    <label>Nombre:</label>
                    <input type="text" placeholder="nombre" name="nombre" onChange={leerDatos} />
                </div>

                <div class="campo">
                    <label>Apellido:</label>
                    <input type="text" name="apellido"  placeholder="Apellido" onChange={leerDatos} />
                </div>

                <div class="campo">
                    <label>Correo:</label>
                    <input type="text" name="correo"  placeholder="Correo" onChange={leerDatos} />
                </div>

                <div class="campo">
                    <label>Telefono:</label>
                    <input type="tel" name="telefono" placeholder="Telefono" onChange={leerDatos} />
                </div>

                <div class="campo">
                    <label>Empresa:</label>
                    <input type="text" name="empresa"  placeholder="Empresa" onChange={leerDatos} />
                </div>

                <div class="campo">
                    <label>Imagen:</label>
                    <input type="file" name="imagen" onChange={leerArchivos} />
                </div>

                <div class="enviar">
                    <input type="submit" class="btn btn-azul" value="Agregar Producto" />
                </div>
            </form>
        </div>
    )
}

export default NuevoCliente