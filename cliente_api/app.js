const clientesList = document.getElementById("clientes");
const estado = document.getElementById("estado");
const API_URL = "http://localhost:5000/clientes";

async function cargarClientes() {
    try {
        const respuesta = await fetch(API_URL);

        if (!respuesta.ok) {
            throw new Error(`Error ${respuesta.status}`);
        }

        const clientes = await respuesta.json();
        estado.textContent = `${clientes.length} cliente(s) encontrado(s)`;
        clientes.forEach((cliente) => mostrarCliente(cliente));
    } catch (error) {
        estado.textContent = `No se pudieron cargar los clientes: ${error.message}`;
    }
}

function mostrarCliente(cliente) {
    const item = document.createElement("li");
    item.textContent = `${cliente.nombre} ${cliente.apellido} - ${cliente.correo}`;
    clientesList.appendChild(item);
}

cargarClientes();