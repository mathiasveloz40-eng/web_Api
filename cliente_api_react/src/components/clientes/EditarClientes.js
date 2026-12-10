
import React, { useState, useEffect } from "react"
import { useNavigate, useParams } from "react-router-dom"

const EditarCliente = () => {
    const { id } = useParams()
    const navigate = useNavigate()
    const [cliente, guardarClientes] = useState({
        nombre: "",
        apellido: "",
        correo: "",
        telefono: "",
        empresa: "",
        imagen: "",
    })

    const [archivo, guardarArchivo] = useState('')

    const consultarApi = async () => {
        try {
            const response = await fetch('http://localhost:5000/clientes/' + id)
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

    const editarClientes = async (e) => {
        e.preventDefault()
        const formData = new FormData()
        formData.append('nombre', cliente.nombre)
        formData.append('apellido', cliente.apellido)
        formData.append('correo', cliente.correo)
        formData.append('telefono', cliente.telefono)
        formData.append('empresa', cliente.empresa)
        formData.append('imagen', archivo)

        try {
            const res = await fetch('http://localhost:5000/clientes/' + id,
                {
                    method: 'PUT',
                    body: formData
                }
            )
            const data = await res.json()
            if (res.ok) {
                alert('cliente editado correctamente ' + data.mensaje)
                navigate('/clientes')
            } else {
                alert('No se pudo editar cliente')
            }
        } catch (error) {
            console.log(error);
        }
    }

    const leerDatos = (e) => {
        guardarClientes({
            ...cliente,
            [e.target.name]: e.target.value
        })
    }

    const leerArchivos = (e) => {
        guardarArchivo(e.target.files[0])
    }

    return (
        <div>
            <h2>Editar Cliente</h2>
            <form onSubmit={editarClientes}>
                <legend>Llena todos los campos</legend>

                <div class="campo">
                    <label>Nombre:</label>
                    <input type="text"
                        placeholder="nombre"
                        name="nombre"
                        onChange={leerDatos}
                        value={cliente.nombre}
                    />
                </div>

                <div class="campo">
                    <label>Apellido:</label>
                    <input type="text" name="apellido" placeholder="Apellido" onChange={leerDatos}
                        value={cliente.apellido}
                    />
                </div>

                <div class="campo">
                    <label>Correo:</label>
                    <input type="text" name="correo" placeholder="Correo" onChange={leerDatos}
                        value={cliente.correo}
                    />
                </div>

                <div class="campo">
                    <label>Telefono:</label>
                    <input type="tel" name="telefono" placeholder="Telefono" onChange={leerDatos}
                        value={cliente.telefono}
                    />
                </div>

                <div class="campo">
                    <label>Empresa:</label>
                    <input type="text" name="empresa" placeholder="Empresa" onChange={leerDatos}
                        value={cliente.empresa}
                    />
                </div>

                <div class="campo">
                    <label>Imagen:</label>
                    <input type="file" name="imagen" onChange={leerArchivos} />
                </div>
                {cliente.imagen ?
                    (<img src={`http://localhost:5000/${cliente.imagen}`} width={200}></img>)
                    : null
                }

                <div class="enviar">
                    <input type="submit" class="btn btn-azul" value="Agregar Producto" />
                </div>
            </form>
        </div>
    )
}

export default EditarCliente