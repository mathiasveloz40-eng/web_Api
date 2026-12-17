
import React, { useState , useContext} from "react";
import { useNavigate } from "react-router-dom"
import { CRMContext } from "../../context/crmContext";

export default function Login() {
    const navigate = useNavigate();
    const [credenciales, guardarCredenciales] = useState({ email: "", password: "" });
    const [auth, guardarAuth] = useContext(CRMContext)
    
    const leerDatos = (e) => {
        guardarCredenciales({ ...credenciales, [e.target.name]: e.target.value });
    };

    const iniciarSesion = async (e) => {
        e.preventDefault();
        try {
            const res = await fetch("http://localhost:5000/autentificar-usuario", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(credenciales)
            });
            const data = await res.json();
            if (res.ok) {
                console.log("Token:", data.token);
                localStorage.setItem("token", data.token);
                localStorage.setItem("nombre", data.nombre);
                guardarAuth({
                    token: data.token,
                    auth: true
                })
                console.log("justo antes de navegar")
                navigate("/");
            } else {
                alert(data.mensaje || "No se pudo iniciar sesión");
            }
        } catch (error) {
            console.log(error);
            alert("No se pudo conectar con el servidor");
        }
    };

    return (
        <div>
            <h2>Login</h2>
            <form onSubmit={iniciarSesion}>
                <legend>Llena todos los campos</legend>

                <div className="campo">
                    <label>Password:</label>
                    <input type="password" name="password" placeholder="password" onChange={leerDatos} required />
                </div>

                <div className="campo">
                    <label>Correo:</label>
                    <input type="email" name="email" placeholder="Correo" onChange={leerDatos} required />
                </div>


                <div className="enviar">
                    <input type="submit" className="btn btn-azul" value="Login" />
                </div>
            </form>
        </div>
    )
}
