"use client"

import { useEffect, useState, useCallback, type ReactNode } from "react"

import { Button, Card } from "@heroui/react"
import { Image } from "@heroui/image"
import { Building2, PenTool, ArrowRight, Sparkles, CheckCircle, Award, Zap, Home } from "lucide-react"

interface Servicio {
  title: string
  subtitle: string
  description: string
  img: string
  icon: ReactNode
  features: string[]
  color: string
  whatsappMessage: string
}

function ServiciosSection() {
  const [particles, setParticles] = useState<number[]>([])
  const [hoveredCard, setHoveredCard] = useState<number | null>(null)

  // Generar las partículas una sola vez
  useEffect(() => {
    setParticles(Array.from({ length: 12 }, (_, i) => i))
  }, [])

  const servicios: Servicio[] = [
    {
      title: "Construcciones",
      subtitle: "",
      description: "",
      img: "/Disenio.jpeg",
      icon: <Building2 className="w-6 h-6" />,
      features: ["Proyectos llave en mano", "Materiales premium"],
      color: "from-blue-600 to-indigo-700",
      whatsappMessage:
        "Hola, estoy interesado en sus servicios de construcción llave en mano. ¿Podrían brindarme más información?",
    },
    {
      title: "Diseño Arquitectónico",
      subtitle: "",
      description: "Diseños únicos y funcionales que reflejan tu estilo de vida y maximizan cada espacio.",
      img: "/constr.jpeg",
      icon: <PenTool className="w-6 h-6" />,
      features: ["Diseño personalizado", "Planos 3D"],
      color: "from-purple-600 to-pink-700",
      whatsappMessage:
        "Hola, me interesa conocer más sobre sus servicios de diseño arquitectónico. ¿Podrían contactarme?",
    },
    {
      title: "Interiorismo",
      subtitle: "",
      description: "",
      img: "/Interiorismo.jpeg",
      icon: <Home className="w-6 h-6" />,
      features: [],
      color: "from-emerald-600 to-teal-700",
      whatsappMessage:
        "Hola, me interesa conocer más sobre sus servicios de interiorismo. ¿Podrían contactarme?",
    },
  ]

  const handleMouseEnter = useCallback((index: number) => {
    setHoveredCard(index)
  }, [])

  const handleMouseLeave = useCallback(() => {
    setHoveredCard(null)
  }, [])

  const handleWhatsAppClick = useCallback((message: string) => {
    const phoneNumber = "1234567890" // Reemplaza con tu número de WhatsApp
    const encodedMessage = encodeURIComponent(message)
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodedMessage}`
    window.open(whatsappUrl, "_blank")
  }, [])

  const handleCotizacionClick = useCallback(() => {
    const phoneNumber = "1234567890" // Reemplaza con tu número de WhatsApp
    const message =
      "Hola, me gustaría solicitar una cotización para mi proyecto de construcción o diseño. ¿Podrían contactarme?"
    const encodedMessage = encodeURIComponent(message)
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodedMessage}`
    window.open(whatsappUrl, "_blank")
  }, [])

  return (
    <section
      id="servicios"
      className="py-20 px-4 bg-gradient-to-br from-slate-50 via-blue-50/30 to-indigo-50/40 relative overflow-hidden"
    >
      {/* ---------------- Círculos decorativos ---------------- */}
      <div className="hidden lg:block absolute top-0 left-0 w-96 h-96 bg-gradient-to-br from-[#20317a]/8 to-transparent rounded-full blur-3xl -translate-x-48 -translate-y-48" />
      <div className="hidden lg:block absolute bottom-0 right-0 w-80 h-80 bg-gradient-to-tl from-blue-400/8 to-transparent rounded-full blur-3xl translate-x-40 translate-y-40" />

      {/* ---------------- Partículas animadas ---------------- */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        {particles.map((i) => (
          <div
            key={i}
            className="absolute w-2 h-2 bg-gradient-to-r from-blue-400/30 to-indigo-400/30 rounded-full animate-pulse"
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`,
              animationDuration: `${3 + Math.random() * 2}s`,
            }}
          />
        ))}
      </div>

      {/* ---------------- Contenido principal ---------------- */}
      <div className="max-w-7xl mx-auto relative z-10">
        {/* ---------- Encabezado Premium ---------- */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-white/80 backdrop-blur-sm border border-white/50 rounded-full px-6 py-3 mb-8 shadow-lg">
            <Sparkles className="w-5 h-5 text-[#20317a]" />
            <span className="text-[#20317a] font-semibold">Servicios Profesionales</span>
          </div>

          <h2 className="text-5xl md:text-6xl font-black mb-6 tracking-tight">
            <span className="text-gray-900">Nuestros </span>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#20317a] via-blue-600 to-indigo-600">
              Servicios
            </span>
          </h2>

          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed font-medium">
            Ofrecemos soluciones integrales para hacer realidad tus proyectos inmobiliarios con la más alta calidad y
            profesionalismo.
          </p>
        </div>

        {/* ---------- Grid de servicios ---------- */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {servicios.map((servicio, idx) => (
            <div key={idx} onMouseEnter={() => handleMouseEnter(idx)} onMouseLeave={handleMouseLeave} className="group">
              <Card className="h-[500px] relative overflow-hidden bg-white/95 backdrop-blur-xl border border-white/50 hover:shadow-2xl hover:shadow-black/10 transition-all duration-500 hover:scale-[1.02] rounded-3xl">
                {/* Imagen de fondo con opacidad */}
                <div className="absolute inset-0 z-0">
                  <img
                    alt={servicio.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    src={servicio.img || "/placeholder.svg"}
                    loading="lazy"
                  />
                  {/* Overlay azul oscuro para opacar la imagen y resaltar el texto */}
                  <div className="absolute inset-0 bg-[#20317a]/60" />
                </div>

                {/* Contenido centrado sobre la imagen */}
                <div className="absolute inset-0 z-10 flex flex-col items-center justify-center p-6">
                  <div className="flex flex-col items-center">
                    <div className={`p-3 bg-gradient-to-r ${servicio.color} rounded-2xl shadow-lg mb-4`}>
                      <div className="text-white">{servicio.icon}</div>
                    </div>
                    <h3 className="text-3xl font-bold leading-tight text-white text-center drop-shadow-lg mb-4 transition-colors duration-300 group-hover:text-blue-300">
                      {servicio.title}
                    </h3>
                  </div>
                  <div className="space-y-4 w-full">
                    <div className="space-y-2">
                      {servicio.features.map((feature, featureIdx) => (
                        <div key={featureIdx} className="flex items-center gap-2 justify-center">
                          <CheckCircle className="w-4 h-4 text-green-400 flex-shrink-0" />
                          <span className="text-white text-lg font-medium drop-shadow-lg transition-colors duration-300 group-hover:text-blue-300">{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div
                    onClick={() => handleWhatsAppClick(servicio.whatsappMessage)}
                    style={{ position: 'absolute', inset: 0, cursor: 'pointer' }}
                  />
                </div>

                {/* Efecto de brillo */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none z-20">
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
                </div>
              </Card>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default ServiciosSection





// Agrega esto a tu CSS global o Tailwind config si usas `animate-gradient`
/* En styles/globals.css o tailwind.config.js */

