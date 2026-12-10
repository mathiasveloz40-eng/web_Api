
import React, { useState } from "react";
import Producto from "./Producto";

const NuevoProducto = () => {
    const [producto, guardarProducto] = useState({
        nombre: '',
        precio: '',
        imagen: ''
    })

    const [archivo, guardarArchivo] = useState('')

    const agregarProductos = async (e) => {
        e.preventDefault()
        const formData = new FormData()
        formData.append('nombre', producto.nombre)
        formData.append('precio', producto.precio)
        formData.append('imagen', archivo)
        try {
            const res = await fetch('http://localhost:5000/productos', {
                method: 'POST',
                body: formData
            })
            const data = await res.json()
            alert('se agrego un producto')
        } catch (error) {
            console.log(error);
        }
    }

    const leerDatos = (e) => {
        guardarProducto({
            ...producto,
            [e.target.name]: e.target.value
        })
    }

    const leerArchivos = (e) => {
        guardarArchivo(e.target.files[0])
    }

    return (
        <div>
            <h2>Nuevo Producto</h2>
            <form onSubmit={agregarProductos}>
                <legend>Llena todos los campos</legend>

                <div class="campo">
                    <label>Nombre:</label>
                    <input type="text" placeholder="Nombre Producto" name="nombre" onChange={leerDatos} />
                </div>

                <div class="campo">
                    <label>Precio:</label>
                    <input type="number" name="precio" min="0.00" step="0.01" placeholder="Precio" onChange={leerDatos} />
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

export default NuevoProducto