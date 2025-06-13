// src/App.tsx
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import ProyectoConCarrusel from "../DetallesProyectos/DetalleProyecto";
import LandingPage from "../LandingPage";
import ProyectosConFiltros from "../TodosLosProyectos/VerTodos";
import ConocenosMas from "../ConocenosMas";
// si tienes uno para listar todos

export default function App() {
  return (
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/proyectos/:id" element={<ProyectoConCarrusel />} />
        <Route path="/proyectos/all" element={<ProyectosConFiltros />} />
        <Route path="/conocenos" element={<ConocenosMas />} />
      </Routes>
  );
}
