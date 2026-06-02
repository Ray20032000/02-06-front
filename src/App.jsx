import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./assets/pages/Home.jsx";
import Login from "./assets/pages/Login.jsx";
import Cadastro from "./assets/pages/Cadastro.jsx";
import Erro404 from "./assets/pages/Erro404.jsx";
import EsqueciSenha from "./assets/pages/EsqueciSenha.jsx";
import Confirmar from "./assets/pages/Confirmar.jsx";
import DashboardAdmin from "./assets/pages/DashboardAdmin.jsx";
import AddStatus from "./assets/pages/AddStatus.jsx";
import VisualizarUsuarios from "./assets/pages/VisualizarUsuarios.jsx";
import Dashboard from "./assets/pages/Dashboard.jsx";

function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/Login" element={<Login />} />
                <Route path="/Cadastro" element={<Cadastro />} />
                <Route path="/*" element={<Erro404/>} />
                <Route path="/EsqueciSenha" element={<EsqueciSenha />} />
                <Route path="/Confirmar" element={<Confirmar />} />
                <Route path="/DashboardAdmin" element={<DashboardAdmin />} />
                <Route path="/AddStatus" element={<AddStatus />} />
                <Route path="/VisualizarUsuarios" element={<VisualizarUsuarios />} />
                <Route path="/Dashboard" element={<Dashboard />} />
            </Routes>
        </BrowserRouter>
    );
}

export default App;