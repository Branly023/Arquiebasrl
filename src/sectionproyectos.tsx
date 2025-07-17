"use client"

import { Button, Card, Chip } from "@heroui/react"
import { useEffect, useState, useCallback, useMemo } from "react"
import { useNavigate } from "react-router-dom"
import { proyectosData } from "./data/ProyectosData"

// Interfaz para las características de la villa
interface CaracteristicasVilla {
  nombre: string
  ubicacion: string
  precio: string | number
  habitaciones: number
  banos: number
  garaje: number
  area: string
  amenidades: string[]
  descripcion: string
}

// Interfaz para las props del componente de carrusel
interface ProyectoConCarruselProps {
  imagenPrincipal?: string
  imagenesInteriores?: string[]
  caracteristicas?: CaracteristicasVilla
}

export default function ProyectosSection() {
  const navigate = useNavigate()
  const [isLoaded, setIsLoaded] = useState(false)
  const [visibleCards, setVisibleCards] = useState<boolean[]>([])
  const [hoveredCard, setHoveredCard] = useState<number | null>(null)

  // Memoizar los proyectos a mostrar
  const proyectosAMostrar = useMemo(() => proyectosData.slice(0, 12), [])

  // Inicializar el componente correctamente
  useEffect(() => {
    // Asegurar que el componente se monte correctamente
    const timer = setTimeout(() => {
      setIsLoaded(true)
      setVisibleCards(Array(proyectosAMostrar.length).fill(false))
    }, 100)

    return () => clearTimeout(timer)
  }, [proyectosAMostrar.length])

  // Animación escalonada después de que el componente esté cargado
  useEffect(() => {
    if (!isLoaded || visibleCards.length === 0) return

    const timers: NodeJS.Timeout[] = []

    proyectosAMostrar.forEach((_, index) => {
      const timer = setTimeout(() => {
        setVisibleCards((prev) => {
          const newState = [...prev]
          newState[index] = true
          return newState
        })
      }, index * 50)
      timers.push(timer)
    })

    return () => {
      timers.forEach((timer) => clearTimeout(timer))
    }
  }, [isLoaded, proyectosAMostrar])

  // Función optimizada para manejar la navegación
  const handleProyectoClick = useCallback(
    (proyecto: any, index: number) => {
      navigate(`/proyectos/${proyecto.id}`, {
        state: {
          imagenPrincipal: proyecto.imagenPrincipal,
          imagenesInteriores: proyecto.imagenesInteriores,
          caracteristicas: {
            nombre: proyecto.nombre,
            ubicacion: proyecto.ubicacion,
            precio: proyecto.precio,
            habitaciones: proyecto.habitaciones,
            banos: proyecto.banos,
            garaje: proyecto.garaje,
            area: proyecto.area,
            amenidades: proyecto.amenidades,
            descripcion: proyecto.descripcion,
          },
        },
      })
    },
    [navigate],
  )

  // Funciones optimizadas para hover
  const handleMouseEnter = useCallback((index: number) => {
    setHoveredCard(index)
  }, [])

  const handleMouseLeave = useCallback(() => {
    setHoveredCard(null)
  }, [])

  // Mostrar un estado de carga mínimo si no está listo
  if (!isLoaded) {
    return (
      <section id="proyectos" className="relative px-6 pt-20 pb-20 bg-gradient-to-br from-gray-50 to-blue-50/30">
        <div className="relative max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-[#20317a] to-blue-600 rounded-2xl mb-6 shadow-lg">
              <svg className="w-8 h-8 text-white animate-pulse" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
                />
              </svg>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Nuestros{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#20317a] to-blue-600">
                Proyectos
              </span>
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed">Cargando nuestros proyectos...</p>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section
      id="proyectos"
      className="relative px-6 pt-20 pb-20 bg-gradient-to-br from-gray-50 to-blue-50/30 overflow-hidden"
    >
      {/* Elementos decorativos */}
      <div className="hidden lg:block absolute top-0 left-0 w-64 h-64 bg-[#20317a]/3 rounded-full blur-2xl -translate-x-32 -translate-y-32"></div>
      <div className="hidden lg:block absolute bottom-0 right-0 w-64 h-64 bg-blue-400/3 rounded-full blur-2xl translate-x-32 translate-y-32"></div>

      <div className="relative max-w-7xl mx-auto">
        {/* Encabezado */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-[#20317a] to-blue-600 rounded-2xl mb-6 shadow-lg">
            <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
              />
            </svg>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Nuestros{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#20317a] to-blue-600">Proyectos</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed">
            Descubre las villas y residencias que hemos construido con pasión, dedicación y los más altos estándares de
            calidad.
          </p>
          {/* Línea decorativa */}
          <div className="flex items-center justify-center mt-8">
            <div className="w-12 h-1 bg-gradient-to-r from-transparent to-[#20317a] rounded-full"></div>
            <div className="w-8 h-1 bg-[#20317a] rounded-full mx-2"></div>
            <div className="w-12 h-1 bg-gradient-to-l from-transparent to-[#20317a] rounded-full"></div>
          </div>
        </div>

        {/* Grid de tarjetas */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 min-h-[400px]">
          {proyectosAMostrar.map((proyecto, index) => (
            <div
              key={`proyecto-${proyecto.id}-${index}`}
              className={`group transform transition-all duration-500 ease-out ${
                visibleCards[index] ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
              }`}
              style={{
                transitionDelay: `${index * 40}ms`,
              }}
              onMouseEnter={() => handleMouseEnter(index)}
              onMouseLeave={handleMouseLeave}
            >
              <Card
                isPressable
                className="relative h-[420px] cursor-pointer transition-all duration-300 ease-out hover:scale-[1.02] hover:shadow-xl hover:shadow-[#20317a]/15 bg-white border border-gray-200 flex flex-col overflow-hidden"
                onPress={() => handleProyectoClick(proyecto, index)}
              >
                {/* Imagen con tamaño fijo */}
                <div className="relative h-[240px] overflow-hidden flex-shrink-0">
                  <img
                    alt={proyecto.nombre}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    src={proyecto.imagenPrincipal || "/placeholder.svg?height=240&width=400"}
                    loading="lazy"
                    onError={(e) => {
                      const target = e.target as HTMLImageElement
                      target.src = "/placeholder.svg?height=240&width=400"
                    }}
                  />
                  {/* Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent"></div>

                  {/* Badge de ubicación */}
                  <div className="absolute top-3 left-3 z-10">
                    <Chip
                      size="sm"
                      className="bg-white/95 text-[#20317a] font-semibold shadow-md text-xs backdrop-blur-sm"
                      startContent={
                        <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                          <path
                            fillRule="evenodd"
                            d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z"
                            clipRule="evenodd"
                          />
                        </svg>
                      }
                    >
                      {proyecto.ubicacion}
                    </Chip>
                  </div>

                  {/* Título sobre la imagen */}
                  <div className="absolute bottom-3 left-3 right-3 z-10">
                    <h3 className="text-white font-bold text-lg leading-tight drop-shadow-lg text-center line-clamp-2">
                      {proyecto.nombre}
                    </h3>
                  </div>
                </div>

                {/* Contenido de la card */}
                <div className="flex-1 p-5 flex flex-col justify-between">
                  {/* Características principales */}
                  <div className="flex items-center justify-between text-sm text-gray-600 mb-4">
                    <div className="flex items-center space-x-1">
                      <svg className="w-4 h-4 text-[#20317a]" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M10.707 2.293a1 1 0 00-1.414 0l-7 7a1 1 0 001.414 1.414L4 10.414V17a1 1 0 001 1h2a1 1 0 001-1v-2a1 1 0 011-1h2a1 1 0 011 1v2a1 1 0 001 1h2a1 1 0 001-1v-6.586l.293.293a1 1 0 001.414-1.414l-7-7z" />
                      </svg>
                      <span className="font-medium">{proyecto.habitaciones} hab</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <svg className="w-4 h-4 text-[#20317a]" fill="currentColor" viewBox="0 0 20 20">
                        <path
                          fillRule="evenodd"
                          d="M3 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z"
                          clipRule="evenodd"
                        />
                      </svg>
                      <span className="font-medium">{proyecto.banos} baños</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <svg className="w-4 h-4 text-[#20317a]" fill="currentColor" viewBox="0 0 20 20">
                        <path
                          fillRule="evenodd"
                          d="M4 4a2 2 0 00-2 2v8a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2H4zm3 5a1 1 0 011-1h4a1 1 0 110 2H8a1 1 0 01-1-1z"
                          clipRule="evenodd"
                        />
                      </svg>
                      <span className="font-medium">{proyecto.area}</span>
                    </div>
                  </div>

                  {/* Descripción */}
                  <div className="mb-4 flex-1">
                    <p className="text-sm text-gray-600 line-clamp-2 leading-relaxed">
                      {proyecto.descripcion || "Hermosa propiedad con excelentes acabados y ubicación privilegiada."}
                    </p>
                  </div>

                  {/* Botón de acción */}
                  <div className="mt-auto">
                    <div
                      className={`flex items-center justify-center w-full py-3 px-4 rounded-lg transition-all duration-300 ${
                        hoveredCard === index
                          ? "bg-gradient-to-r from-[#20317a] to-blue-600 text-white shadow-md"
                          : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                      }`}
                    >
                      <span className="font-semibold text-sm">Ver Detalles</span>
                      <svg
                        className={`w-4 h-4 ml-2 transition-transform duration-300 ${
                          hoveredCard === index ? "translate-x-1" : ""
                        }`}
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </div>
                  </div>
                </div>
              </Card>
            </div>
          ))}
        </div>

        {/* Botón "VER TODOS" */}
        <div className="mt-16 text-center">
          <Button
            onPress={() => navigate("/proyectos/all")}
            className="group relative px-12 py-4 text-lg font-bold bg-gradient-to-r from-[#20317a] to-blue-600 text-white rounded-2xl shadow-lg hover:shadow-xl hover:shadow-[#20317a]/20 transition-all duration-300 hover:scale-105"
          >
            <div className="relative flex items-center space-x-3">
              <span>VER TODOS LOS PROYECTOS</span>
              <svg
                className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </div>
          </Button>
        </div>
      </div>
    </section>
  )
}

