import Layout from "./Layout.jsx";

import Home from "./Home.jsx";

import Demandas from "./Demandas.jsx";

import PerfilAluno from "./PerfilAluno.jsx";

import DetalheDemanda from "./DetalheDemanda.jsx";

import Cadastro from "./Cadastro.jsx";

import Login from "./Login.jsx";

import EditarPerfilAluno from "./EditarPerfilAluno.jsx";
import EditarPerfilEmpresa from "./EditarPerfilEmpresa.jsx";

import GerenciarProjeto from "./GerenciarProjeto.jsx";

import MeusProjetos from "./MeusProjetos.jsx";

import VerPropostas from "./VerPropostas.jsx";
import MinhasPropostas from "./MinhasPropostas.jsx";

import { BrowserRouter as Router, Route, Routes, useLocation } from 'react-router-dom';

import ProtectedRoute from "@/components/ProtectedRoute.jsx";

const PAGES = {

    Home: Home,

    Demandas: Demandas,

    PerfilAluno: PerfilAluno,

    DetalheDemanda: DetalheDemanda,

    Cadastro: Cadastro,

    Login: Login,

    EditarPerfilAluno: EditarPerfilAluno,
    EditarPerfilEmpresa: EditarPerfilEmpresa,

    GerenciarProjeto: GerenciarProjeto,

    MeusProjetos: MeusProjetos,

    VerPropostas: VerPropostas,
    MinhasPropostas: MinhasPropostas,

}

function _getCurrentPage(url) {
    if (url.endsWith('/')) {
        url = url.slice(0, -1);
    }
    let urlLastPart = url.split('/').pop();
    if (urlLastPart.includes('?')) {
        urlLastPart = urlLastPart.split('?')[0];
    }

    const pageName = Object.keys(PAGES).find(page => page.toLowerCase() === urlLastPart.toLowerCase());
    return pageName || Object.keys(PAGES)[0];
}

function PagesContent() {
    const location = useLocation();
    const currentPage = _getCurrentPage(location.pathname);

    return (
        <Layout currentPageName={currentPage}>
            <Routes>

                <Route path="/" element={<Home />} />


                <Route path="/Home" element={<Home />} />

                <Route path="/Demandas" element={<Demandas />} />

                <Route path="/PerfilAluno" element={<PerfilAluno />} />

                <Route path="/DetalheDemanda" element={<DetalheDemanda />} />

                <Route path="/Cadastro" element={<Cadastro />} />

                <Route path="/Login" element={<Login />} />

                <Route path="/EditarPerfilAluno" element={
                    <ProtectedRoute>
                        <EditarPerfilAluno />
                    </ProtectedRoute>
                } />

                <Route path="/EditarPerfilEmpresa" element={
                    <ProtectedRoute>
                        <EditarPerfilEmpresa />
                    </ProtectedRoute>
                } />

                <Route path="/GerenciarProjeto" element={
                    <ProtectedRoute>
                        <GerenciarProjeto />
                    </ProtectedRoute>
                } />

                <Route path="/MeusProjetos" element={
                    <ProtectedRoute>
                        <MeusProjetos />
                    </ProtectedRoute>
                } />

                <Route path="/VerPropostas" element={
                    <ProtectedRoute>
                        <VerPropostas />
                    </ProtectedRoute>
                } />

                <Route path="/MinhasPropostas" element={
                    <ProtectedRoute>
                        <MinhasPropostas />
                    </ProtectedRoute>
                } />

            </Routes>
        </Layout>
    );
}

export default function Pages() {
    return (
        <Router>
            <PagesContent />
        </Router>
    );
}