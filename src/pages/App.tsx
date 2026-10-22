// src/App.tsx
import { Routes, Route, useLocation } from "react-router-dom"
import React, { Suspense, useLayoutEffect } from "react"
import FloatingWhatsAppButton from "../FloatingWhatsAppButton"

/* Every new page opens at the top. Links with a #section (e.g. /#proyectos) are left to the navbar,
   which scrolls to that section. */
function ScrollToTop() {
  const { pathname, hash } = useLocation()
  useLayoutEffect(() => {
    if (!hash) window.scrollTo({ top: 0, left: 0, behavior: "instant" })
  }, [pathname, hash])
  return null
}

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
      <ScrollToTop />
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
