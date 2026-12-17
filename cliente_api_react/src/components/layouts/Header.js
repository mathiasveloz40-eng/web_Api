import React from "react";
import { Link } from "react-router-dom";
const Header = () => {
    return (
        <header class="barra">
            <div class="contenedor">
                <h1>CRM - Administrador de Clientes</h1>
                <nav className="navegacion" style={{flexDirection: 'row', display: 'flex', gap: 100}}>
                    <Link className="clientes" to={'/crear-usuario'}>Crear</Link>
                    <Link className="productos" to={'/login'}>Iniciar</Link>
                </nav>
            </div>
        </header>
    );
}
export default Header
