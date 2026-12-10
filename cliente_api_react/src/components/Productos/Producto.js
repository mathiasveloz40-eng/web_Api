import React from "react"
const Producto = ({producto}) => {
    const {_id, nombre , precio , imagen} = producto
    return (
        <li class="cliente">
            <div class="info-cliente">
                <p class="nombre">{nombre}</p>
                <p class="empresa">Precio: {precio}</p>
                {imagen && <img src={imagen.startsWith("http") 
                    ? imagen : `http://localhost:5000/${imagen}`} 
                    alt={nombre} width={200} />}
                    
                {/* {imagen ?
                (<img src= {`http://localhost:5000/${imagen}`} width={200}></img>)
                :null
                } */}
                {/* <img src={imagen}></img> */}
            </div>
            {/* <div class="acciones">
                <a href="#" class="btn btn-azul">
                    <i class="fas fa-pen-alt"></i>
                    Editar Cliente
                </a>
                <button type="button" class="btn btn-rojo btn-eliminar">
                    <i class="fas fa-times"></i>
                    Eliminar Cliente
                </button>
            </div> */}
        </li>
    )
}

export default Producto