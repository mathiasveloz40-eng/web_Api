import logo from './logo.svg';
import './App.css';
import Header from './components/layouts/Header.js';
import Cliente from './components/clientes/Cliente.js';
import Navegacion from './components/layouts/Navegacion.js'
import { Route, BrowserRouter as Router, Routes } from 'react-router-dom';
import Clientes from './components/clientes/Clientes.js';
import Pedidos from './components/Pedidos/Pedidos.js';
import Productos from './components/Productos/Productos.js';
import NuevoProducto from './components/Productos/NuevoProducto.js';
import NuevoCliente from './components/clientes/NuevoCliente.js';
import EditarCliente from './components/clientes/EditarClientes.js';
import Login from './components/login/Login.jsx';
import CrearUsuario from './components/login/CrearUsuario.js';
import { CRMContext, CRMProvider } from './context/crmContext.js';
import { useContext } from 'react';


function App() {
  const [auth, guardarAuth] = useContext(CRMContext)
  return (
    <Router>
      <div>
        <CRMProvider value={[auth, guardarAuth]}>
          <Header />
          <div className='grid contenedor contenido-principal'>
            <Navegacion />
            <main className='caja-contenido col-9'>
              <Routes>
                <Route exact path='/' element={<Clientes />}></Route>
                <Route exact path='/pedidos' element={<Pedidos />}></Route>
                <Route exact path='/productos' element={<Productos />}></Route>
                <Route exact path='/productos/nuevo' element={<NuevoProducto />}></Route>
                <Route exact path='/clientes/nuevo' element={<NuevoCliente />}></Route>
                <Route exact path='/clientes/editar/:id' element={<EditarCliente />}></Route>
                <Route exact path='/login' element={<Login />}></Route>
                <Route exact path='/crear-usuario' element={<CrearUsuario />}></Route>
              </Routes>
            </main>
          </div>
        </CRMProvider>
      </div>
    </Router>
  );
}

export default App;
