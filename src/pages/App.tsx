// src/App.tsx
import { Routes, Route } from "react-router-dom"
import React, { Suspense } from "react"
import FloatingWhatsAppButton from "../FloatingWhatsAppButton"

// Lazy-loaded components
const LandingPage = React.lazy(() => import("../LandingPage"))
const VerTodos = React.lazy(() => import("../TodosLosProyectos/VerTodos"))
const ProyectoConCarrusel = React.lazy(() => import("../DetallesProyectos/DetalleProyecto"))
const SeccionNosotros = React.lazy(() => import("../seccionnosotros"))

// Un componente de fallback simple para el Suspense
const PageLoader = () => (
  <div className="w-full h-screen flex items-center justify-center">
    <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-[#20317a]"></div>
  </div>
)

function App() {
  return (
    <React.Fragment>
      <Suspense fallback={<PageLoader />}>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/proyectos/all" element={<VerTodos />} />
          <Route path="/proyectos/:id" element={<ProyectoConCarrusel />} />
          <Route path="/nosotros" element={<SeccionNosotros />} />
        </Routes>
      </Suspense>
      <FloatingWhatsAppButton />
    </React.Fragment>
  )
}

export default App
