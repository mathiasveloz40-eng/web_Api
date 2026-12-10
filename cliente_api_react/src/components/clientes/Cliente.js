import React from "react";
import { Link, useNavigate } from "react-router-dom";
import Swal from 'sweetalert2'

const Cliente = ({ cliente }) => {
    const { _id, nombre, apellido, correo, empresa, telefono, imagen } = cliente
    const navigate = useNavigate()
    const eliminarCliente = async (idCliente) => {
        const result = await Swal.fire({
            title: "<strong>HTML <u>¿Estás seguro?</u></strong>",
            icon: "info",
            html: "Un cliente eliminado no se puede recuperar. ",
            showCloseButton: true,
            showCancelButton: true,
            focusConfirm: false,
            confirmButtonText: "Sí, eliminar",
            confirmButtonAriaLabel: "Thumbs up, great!",
            cancelButtonText: "Cancelar",
            cancelButtonAriaLabel: "Thumbs down",
        })

        if (result.isConfirmed) {
            try {
                const res = await fetch('http://localhost:5000/clientes/' + idCliente, {
                    method: 'DELETE',
                })
                if (res.ok) {
                    alert('cliente eliminado con exito')
                    navigate('/clientes')
                }
                else {
                    alert('no se pudo eliminar')
                }
            } catch (error) {
                console.log(error);
            }
        }
    }
    return (
        <li class="cliente">
            <div class="info-cliente">
                <p class="nombre">{nombre} {apellido}</p>
                <p class="empresa">Empresa: {empresa}</p>
                <p>correo: {correo}</p>
                <p>Tel: {telefono}</p>
                {imagen ?
                    (<img src={`http://localhost:5000/${imagen}`} width={100} height={175}></img>)
                    : null
                }
            </div>
            <div class="acciones">
                <Link to={`/clientes/editar/${_id}`} class="btn btn-azul">
                    <i class="fas fa-pen-alt"></i>
                    Editar Cliente
                </Link>

                <button type="button" class="btn btn-rojo btn-eliminar" onClick={() => { eliminarCliente(_id) }}>
                    <i class="fas fa-times"></i>
                    Eliminar Cliente
                </button>
            </div>
        </li>
    )
}

export default Cliente